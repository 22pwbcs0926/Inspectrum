import { parentPort, workerData } from "worker_threads";
import supabase from "../services/supabaseClient.js";
import { sendToTricore } from "../services/tricore.js";

async function runJob() {
    const job = workerData;
    console.log(`[singleJob] starting job ${job.id}`);

    // Mark InProgress
    try {
        await supabase
            .from("jobs")
            .update({
                status: "InProgress",
                started_at: new Date().toISOString(),
            })

        const errMsg = JSON.stringify(res);
        await supabase
            .from("jobs")
            .update({ status: "Failed", error: errMsg })
            .eq("id", job.id);

        await supabase
            .from('dimensions')
            .update({ status: 'Failed' })
            .eq('id', job.dimension_id)
        console.error(`[singleJob] job ${job.id} failed:`, errMsg);
        parentPort.postMessage({
            success: false,
            jobId: job.id,
            error: errMsg,
        });
    }
    } catch (err) {
    console.error(`[singleJob] job ${job.id} error:`, err.message || err);
    try {
        await supabase
            .from("jobs")
            .update({ status: "Failed", error: String(err) })
            .eq("id", job.id);

        await supabase
            .from('dimensions')
            .update({ status: 'Failed' })
            .eq('id', job.dimension_id)
    } catch (e) {
        console.error("[singleJob] failed to mark job Failed:", e);
    }
    parentPort.postMessage({
        success: false,
        jobId: job.id,
        error: String(err),
    });
}
}

runJob();