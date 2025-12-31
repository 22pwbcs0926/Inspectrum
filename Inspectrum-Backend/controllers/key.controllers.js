// controllers/api.controllers.js
import crypto from "crypto";
import bcrypt from "bcrypt";
import supabase from "../services/supabaseClient.js";
import { configDotenv } from "dotenv";

configDotenv();

// Helper: generate new API key
function generateRawApiKey() {
    return "sk-" + crypto.randomBytes(32).toString("hex");
}

// Generate new API key
export const generateApiKey = async (req, res) => {
    try {
        const userId = req.user?.id;
        const apiKeyName = req.body?.name;

  )
            .update({ name })
    .eq("id", id)
    .eq("user_id", userId);

if (updateError) {
    console.error("Error updating API key:", updateError);
    return res.status(500).json({ success: false, message: "Failed to update API key" });
}

res.json({ success: true, message: "API key updated successfully" });
    } catch (err) {
    console.error("Update API key error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
}
};
