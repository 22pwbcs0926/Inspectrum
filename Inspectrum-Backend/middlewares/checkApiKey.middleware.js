import supabase from "../services/supabaseClient.js";
import bcrypt from "bcrypt";

export async function checkApiKey(req, res, next) {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "API key required" });
        }

        const apiKey = authHeader.split(" ")[1];
        const prefix = apiKey.slice(0, 12);

        // Find by prefix
        const { data: keyRecords, error } = await supabase
            .from("api_keys")
            .select("*")
            .eq("api_key_prefix", prefix);

        if (error || !keyRecords || keyRecords.length === 0) {
            return res.status(401).json({ error: "Invalid API key" });
        }

        const keyRecord = keyRecords.find((record) =>
            bcrypt.compareSync(apiKey, record.api_key_hash)
        );

        if (!keyRecord) {
            return res.status(401).json({ error: "Invalid API key" });
        }

        if (keyRecord.status !== "active") {
            return res.status(403).json({ error: "API key is not active" });
        }

        // Update last_used_at
        await supabase
            .from("api_keys")
            .update({ last_used_at: new Date().toISOString() })
            .eq("id", keyRecord.id);

        // Attach user + key info
        req.apiUser = {
            id: keyRecord.user_id,
            apiKeyId: keyRecord.id,
            prefix: keyRecord.api_key_prefix,
        };

        next();
    } catch (err) {
        console.error("API Key Auth Error:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};
