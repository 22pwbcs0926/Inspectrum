// services/classifyAcrossDimensions.js

import { Pinecone } from "@pinecone-database/pinecone";
import OpenAI from "openai";
import { callLLM } from "./openai.js";
import { queryResponseSchema } from "../validation/queryResponse.schema.js";
import { l2Normalize } from "../utils/vectorUtils.js";

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Create normalized embedding
 */
async function embedAndNormalize(text) {
    const res = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text,
    });
    const embedding = res.data[0].embedding;
    return l2Normalize(embedding);
}

/**
 * Main classification flow with new centroid + example gating
 */
export async function classifyAcrossDimensions(
    query,
    candidateDimensions = [],
    {
        centroidTopK = 3,
        exampleTopK = 100,
        margin = 0.03,
        strictnessShift = 0,
        useLLM = false,
        topN = 10,
        userId,
        specificDimensionId = null, // optional: search only this dimension
    } = {}
) {
    try {
        console.log(`[classifier] Starting classification for query: "${query}"`);
        console.log(`[classifier] UserId: ${userId}, SpecificDimensionId: ${specificDimensionId}`);

        // Step 1: Embed and normalize query
        const queryVec = await embedAndNormalize(query);
        const index = pinecone.index(process.env.PINECONE_INDEX_NAME);

        // Decide which dimensions we are searching
        const targetDimensions = specificDimensionId
            ? candidateDimensions.filter(d => d.id === specificDimensionId)
            : candidateDimensions;

        if (!targetDimensions.length) {
            return { success: false, message: "No candidate dimensions provided" };
        }

        let allPassedExamples = [];
        let dimensionResults = {};

        // Initialize stats counters
        let totalCentroidsFound = 0;
        let totalCentroidsPassed = 0;
        let totalExamplesFound = 0;
        let totalExamplesPassed = 0;

        for (const dim of targetDimensions) {
            console.log(`[classifier] Processing dimension: ${dim.title} (ID: ${dim.id})`);

            const EXAMPLES_NAMESPACE = dim.id + "_examples";
            const CENTROIDS_NAMESPACE = dim.id + "_centroids";

            // CRITICAL FIX: Use consistent filter format
            // Step 2: Search centroids with proper tenant_id (userId from request)

            const centroidFilter = {
                tenant_id: { $eq: userId },
                dimension_id: { $eq: dim.id }
            };

            console.log(`[classifier] Searching centroids in namespace=${CENTROIDS_NAMESPACE} with filter:`, centroidFilter);
            const centroidRes = await index.namespace(CENTROIDS_NAMESPACE).query({
                vector: queryVec,
                topK: centroidTopK,
                includeMetadata: true,
                filter: centroidFilter,
            });

            totalCentroidsFound += centroidRes.matches?.length || 0;
            console.log(`[classifier] Found ${centroidRes.matches?.length || 0} centroids`);

            if (!centroidRes.matches?.length) {
                console.log(`[classifier] No centroids found for dimension ${dim.id}`);
                continue;
            }

            // Step 3: Centroid gating
            const passedCentroids = [];
            const centroidDebug = [];

            for (const centroid of centroidRes.matches) {
                const centroidThreshold = centroid.metadata.centroid_threshold;
                const adjustedThreshold = centroidThreshold + strictnessShift - margin;
                const passed = centroid.score >= adjustedThreshold;

                centroidDebug.push({
                    id: centroid.id,
                    score: centroid.score,
                    threshold: centroidThreshold,
                    adjustedThreshold,
                    passed,
                    cluster_id: centroid.metadata.cluster_id,
                });

                if (passed) passedCentroids.push(centroid);
            }

            totalCentroidsPassed += passedCentroids.length;
            console.log(`[classifier] Passed centroids: ${passedCentroids.length}/${centroidRes.matches.length}`);

            if (!passedCentroids.length) {
                console.log(`[classifier] No centroids passed threshold for dimension ${dim.id}`);
                continue;
            }

            // Step 4: Example search with proper cluster filtering
            const clusterIds = passedCentroids.map(c => c.metadata.cluster_id);
            console.log(`[classifier] Searching for examples in clusters:`, clusterIds);

            // CRITICAL FIX: Use proper filter format for examples
            const exampleFilter = {
                tenant_id: { $eq: userId },
                cluster_id: { $in: clusterIds }
            };

            console.log(`[classifier] Searching examples in namespace=${EXAMPLES_NAMESPACE} with filter:`, exampleFilter);

            const exampleRes = await index.namespace(EXAMPLES_NAMESPACE).query({
                vector: queryVec,
                topK: exampleTopK,
                includeMetadata: true,
                filter: exampleFilter,
            });

            totalExamplesFound += exampleRes.matches?.length || 0;
            console.log(`[classifier] Found ${exampleRes.matches?.length || 0} examples`);

            if (!exampleRes.matches?.length) {
                console.log(`[classifier] No examples found for dimension ${dim.id}`);
                continue;
            }

            // Step 5: Example gating
            const clusterThresholds = {};
            const exampleDebug = [];

            for (const centroid of passedCentroids) {
                clusterThresholds[centroid.metadata.cluster_id] =
                    centroid.metadata.example_threshold;
            }

            const passedExamples = [];
            for (const example of exampleRes.matches) {
                const clusterId = example.metadata.cluster_id;
                const exampleThreshold = clusterThresholds[clusterId];
                const adjustedThreshold = exampleThreshold + strictnessShift - margin;
                const passed = example.score >= adjustedThreshold;

                exampleDebug.push({
                    id: example.id,
                    score: example.score,
                    threshold: exampleThreshold,
                    adjustedThreshold,
                    passed,
                    text: example.metadata.text,
                    scale: example.metadata.scale,
                    cluster_id: clusterId,
                });

                if (passed) {
                    passedExamples.push({
                        text: example.metadata.text,
                        score: example.score,
                        scale: example.metadata.scale,
                        dimension_id: example.metadata.dimension_id,
                        cluster_id: clusterId,
                    });
                }
            }

            totalExamplesPassed += passedExamples.length;
            console.log(`[classifier] Passed examples: ${passedExamples.length}/${exampleRes.matches.length}`);

            if (!passedExamples.length) {
                console.log(`[classifier] No examples passed threshold for dimension ${dim.id}`);
                continue;
            }

            // Keep top N per dimension
            passedExamples.sort((a, b) => b.score - a.score);
            const topExamples = passedExamples.slice(0, topN);

            dimensionResults[dim.id] = {
                dimension: dim.title,
                dimensionId: dim.id,
                centroids: centroidDebug,
                examples: topExamples,
                exampleDebug
            };

            allPassedExamples.push(...topExamples);
        }

        console.log(`[classifier] Total examples passed across all dimensions: ${allPassedExamples.length}`);

        if (!allPassedExamples.length) {
            return {
                success: false,
                message: "No examples passed threshold",
                debug: {
                    totalCentroidsFound,
                    totalCentroidsPassed,
                    totalExamplesFound,
                    totalExamplesPassed,
                    dimensionResults: Object.values(dimensionResults)
                }
            };
        }

        // Step 6: Sort global top N
        allPassedExamples.sort((a, b) => b.score - a.score);
        const topExamples = allPassedExamples.slice(0, topN);

        const bestExample = topExamples[0];
        const bestDimension = candidateDimensions.find(d => d.id === bestExample.dimension_id);

        // Step 7: Optional LLM check
        let decision = {};
        if (useLLM && topExamples.length > 1) {
            const messages = [
                {
                    role: "system",
                    content: `
You are a strict semantic classifier. 
Given a user query and a list of example texts, you must pick the single best example. 
Follow these rules carefully:

1. Consider **all key aspects** of the query, not just one. 
   - If the query has both positive and negative elements, prefer examples that capture both.
2. Choose the example that **minimizes information loss** — it should align with the full meaning, tone, and sentiment of the query.  
3. If multiple examples are partially correct, prefer the one that covers the **most important elements** in the same balance as the query.  
4. Do NOT ignore positive mentions if the query contains them.  
5. Always return the best matching example with its score and explanation.
    `
                },
                {
                    role: "user",
                    content: JSON.stringify({ query, examples: topExamples })
                }
            ];
            decision = await callLLM(messages, queryResponseSchema, "Pick best match");
        }

        return {
            success: true,
            query,
            bestDimension: bestDimension?.title || `Dimension ${bestExample.dimension_id}`,
            bestScale: decision.bestScale ? decision.bestScale : bestExample.scale,
            decision,
            examples: topExamples,
            dimensionResults: Object.values(dimensionResults),
            stats: {
                centroidTopK,
                centroidsFound: totalCentroidsFound,
                centroidsPassed: totalCentroidsPassed,
                examplesFound: totalExamplesFound,
                examplesPassed: totalExamplesPassed
            }
        };
    } catch (err) {
        console.error("Error in classifyAcrossDimensions:", err);
        throw err;
    }
}