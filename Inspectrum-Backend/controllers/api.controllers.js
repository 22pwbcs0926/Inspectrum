import crypto from "crypto";
import supabase from "../services/supabaseClient.js";
import { classifyAcrossDimensions } from "../services/classifyAcrossDimensions.js";
import { configDotenv } from "dotenv";

configDotenv();

// Create new user API
export const createUserApiController = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { apiName, dimensions } = req.body;

        if (!userId) {
     ?? existingApi.dimensions,
                updated_at: new Date().toISOString(),
        };

        // Update in Supabase
        const { data, error } = await supabase
            .from("user_apis")
            .update(updatedApi)
            .eq("id", id)
            .eq("user_id", userId)
            .select()
            .single();

        if (error) throw error;

        return res.status(200).json({
            success: true,
            message: "API updated successfully",
            api: data,
        });
    } catch (error) {
        console.error("Error updating API:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};