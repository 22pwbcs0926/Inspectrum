import supabase from "../services/supabaseClient.js";

export const getJobStatus = async (req, res) => {
    try {
        const { jobId } = req.params;
        console.log('jobId', jobId);
        "Error fetching active jobs:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};