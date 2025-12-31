// scripts/migrate_to_centroids.js
/**
 * Usage:
 *   NODE_ENV=production node scripts/migrate_to_centroids.js
 *
 * WARNING: this script re-embeds texts using OpenAI.
 * Run on one tenant/dimension first (use .limit(1)) for verification.
 */

import supabase from "../services/supabaseClient.js";
import { Pinecone } from "@pinecone-database/pinecone";
import { l2Normalize, dot, mean, stddev, percentile } from "../utils/vectorUtils.js";
import { embedMany } from "../services/embeds.js";

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const INDEX = pinecone.index(process.env.PINECONE_INDEX_NAME);

const EX_NS = "examples";    // namespace for example vectors
const CENT_NS = "centroids"; // namespace for centroid vectors

// Tune for OpenAI + Pinecone limits
const BATCH_EMBED = 64;
const UPSERT_CHUNK = 100;
const DRY_RUN = process.env.DRY_RUN === "1";

async function safeUpsert(ns, vectors) {
    if (DRY_RUN) {
        console.log(`[DRY RUN] Would upsert ${vectors.length} vectors to ${ns}`);
        return;
    }
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            await INDEX.namespace(ns).upsert(vectors);
            return;
        } catch (e) {
            console.warn(`Upsert to ${ns} failed (attempt ${attempt})`, e.message);
            if (attempt === 3) throw e;
            await new Promise(r => setTimeout(r, 1000 * attempt));
        }
    }
}

async function migrateAllDimensions() {
    console.log("Fetching dimensions from Supabase...");
    const { data: dims, error } = await supabase
        .from("dimensions")
        .select("*")
        .neq("status", "Deleted"); // skip deleted

    if (error) throw error;

    console.log(`Found ${dims.length} dimensions`);

    let dimCount = 0;
    for (const dim of dims) {
        dimCount++;
        console.log(`\n[${dimCount}/${dims.length}] Migrating dimension ${dim.id} — ${dim.title}`);
        const tenant_id = dim.user_id;
        const dimension_id = dim.id;

        // Flatten examples
        const flat = [];
        for (const scaleObj of dim.scales || []) {
            const scaleLabel = String(scaleObj.label);
            const examples = scaleObj.examples || [];
            for (let i = 0; i < examples.length; i++) {
                flat.push({
                    scale: scaleLabel,
                    text: examples[i],
                    seq: i,
                });
            }
        }

        if (flat.length === 0) {
            console.log("  No examples found — skipping.");
            continue;
        }

        // A: embed examples
        const embeddings = [];
        for (let i = 0; i < flat.length; i += BATCH_EMBED) {
            const batch = flat.slice(i, i + BATCH_EMBED).map(x => x.text);
            console.log(`  Embedding batch ${i}..${i + batch.length - 1}`);
            const embs = await embedMany(batch); // already normalized
            embeddings.push(...embs);
        }

        // B: upsert example vectors
        console.log("  Upserting normalized example vectors...");
        const upserts = [];
        for (let i = 0; i < flat.length; i++) {
            const item = flat[i];
            const vec = embeddings[i];
            const cluster_id = `${tenant_id}|${dimension_id}|${item.scale}`;
            const example_id = `${tenant_id}:${dimension_id}:${item.scale}:${item.seq}`;
            upserts.push({
                id: example_id,
                values: vec,
                metadata: {
                    tenant_id,
                    dimension_id,
                    cluster_id,
                    scale: item.scale,
                    text: item.text,
                },
            });

            if (upserts.length >= UPSERT_CHUNK) {
                await safeUpsert(EX_NS, upserts);
                upserts.length = 0;
            }
        }
        if (upserts.length) await safeUpsert(EX_NS, upserts);

        // C: compute centroids + thresholds
        console.log("  Computing centroids + thresholds...");
        const byScale = {};
        for (let i = 0; i < flat.length; i++) {
            const s = flat[i].scale;
            byScale[s] = byScale[s] || [];
            byScale[s].push(embeddings[i]);
        }

        const centroidVectors = [];
        for (const scale of Object.keys(byScale)) {
            const clusterEmbeddings = byScale[scale];
            const D = clusterEmbeddings[0].length;

            // mean vector
            const meanVec = new Array(D).fill(0);
            for (const v of clusterEmbeddings) {
                for (let k = 0; k < D; k++) meanVec[k] += v[k];
            }
            for (let k = 0; k < D; k++) meanVec[k] /= clusterEmbeddings.length;

            const centroid = l2Normalize(meanVec);

            // sims
            const sims = clusterEmbeddings.map(e => dot(e, centroid)).sort((a, b) => a - b);
            const mean_sim = mean(sims);
            const std_sim = stddev(sims);
            const p5 = sims.length >= 20 ? percentile(sims, 5) : sims[0];
            const p10 = sims.length >= 20 ? percentile(sims, 10) : sims[0];

            let centroid_threshold, example_threshold;
            if (clusterEmbeddings.length < 20) {
                centroid_threshold = 0.75;
                example_threshold = 0.80;
            } else {
                centroid_threshold = p5;
                example_threshold = p10;
            }

            const cluster_id = `${tenant_id}|${dimension_id}|${scale}`;
            centroidVectors.push({
                id: cluster_id,
                values: centroid,
                metadata: {
                    tenant_id,
                    dimension_id,
                    cluster_id,
                    cluster_name: `${dim.title}:${scale}`,
                    scale,
                    centroid_threshold,
                    example_threshold,
                    mean_sim,
                    std_sim,
                    p5,
                    p10,
                    count_examples: clusterEmbeddings.length,
                    version: 1,
                },
            });
        }

        for (let i = 0; i < centroidVectors.length; i += UPSERT_CHUNK) {
            const chunk = centroidVectors.slice(i, i + UPSERT_CHUNK);
            await safeUpsert(CENT_NS, chunk);
        }

        console.log(`  Done migrating dimension ${dimension_id}`);
    }

    console.log("Migration finished.");
}

migrateAllDimensions().catch(err => {
    console.error("Migration error:", err);
    process.exit(1);
});
