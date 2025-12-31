import { classifyAcrossDimensions } from '../services/classifyAcrossDimensions.js';
import supabase from '../services/supabaseClient.js';

// Test endpoint for the classifier - accessible via /api/playground/query-classifier
export const playground = async (req, res) => {
    try {
        const userId = req.user?.id;

        const {
        ,
            strictnessShift,
            topN,
            specificDimensionId
    }
            }
        };

res.json(response);

    } catch (error) {
    console.error("[test] Classifier test error:", error);
    res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
    });
}
};