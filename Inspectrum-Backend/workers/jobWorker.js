// workers/jobWorker.js
import { Worker } from "worker_threads";
import supabase from "../services/supabaseClient.js";

const MAX_CONCURRENCY = parseInt(process.env.WORKER_CONCURRENCY || "3", 10);
let active = 0;
let shuttingDown = false;

// helper sleep
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Generate unique thread IDs
let threadIdCounter = 0;

async function claimNextJobs(limit) {
    try {
        console.log(`[jobWorker] claimNextJobs(limit=${limit})`);

        // Get available jobs that are waiting to be processed
        const { data: jobs, error } = await supabase
            .from("jobs")
            . = new Worker(workerUrl, {
                workerData: {
                    ...job,
                    threadId
                }
            });

        active++;
        console.log(`[jobWorker] spawned worker ${threadId} for job ${job.id} (active=${active})`);

        w.on("message", (msg) => {
            console.log(`[jobWorker] worker ${threadId} message for job ${job.id}:`, msg);
            resolve(msg);
        });

        w.on("error", (err) => {
            console.error(`[jobWorker] worker ${threadId} error for job ${job.id}:`, err);
            reject(err);
        });

        w.on("exit", (code) => {
            active--;
            if (code !== 0) {
                console.error(`[jobWorker] worker ${threadId} for job ${job.id} exited with code ${code}`);
            } else {
                console.log(`[jobWorker] worker ${threadId} for job ${job.id} exited normally`);
            }
        });
    });
}

async function runLoop() {
    console.log(`[jobWorker] started (max concurrency: ${MAX_CONCURRENCY})`);

    // Global unhandled handlers
    process.on("unhandledRejection", (r) => console.error("[jobWorker] unhandledRejection:", r));
    process.on("uncaughtException", (e) => console.error("[jobWorker] uncaughtException:", e));

    while (true) {
        if (shuttingDown) {
            if (active === 0) {
                console.log("[jobWorker] shutting down: no active workers");
                process.exit(0);
            }
            await sleep(1000);
            continue;
        }

        try {
            if (active < MAX_CONCURRENCY) {
                const slots = MAX_CONCURRENCY - active;
                const jobs = await claimNextJobs(slots);

                if (!jobs || jobs.length === 0) {
                    // No jobs waiting, check less frequently
                    await sleep(2000);
                    continue;
                }

                // Process claimed jobs
                for (const job of jobs) {
                    spawnSingleJobWorker(job).catch(async (err) => {
                        console.error(`[jobWorker] spawnSingleJobWorker failed for job ${job.id}:`, err);
                        await markJobFailed(job.id, String(err));
                    });
                }
            } else {
                // All slots busy, wait briefly
                await sleep(500);
            }
        } catch (err) {
            console.error("[jobWorker] runLoop error:", err);
            await sleep(2000);
        }
    }
}

function shutdown() {
    console.log("[jobWorker] shutdown requested");
    shuttingDown = true;
}

// Handle graceful shutdown
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

runLoop().catch((err) => {
    console.error("[jobWorker] fatal error:", err);
    process.exit(1);
});