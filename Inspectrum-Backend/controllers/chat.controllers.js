import supabase from "../services/supabaseClient.js";
import { callLLM } from "../services/openai.js";
import { schema } from "../validation/dimension.schema.js";
import { SYSTEM_PROMPT } from "../utils/prompts.js";

export const chatWithInspectrum = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { message, id: dimensionId } = req.body;


        // Call LLM
        const reply = await callLLM(messages, schema, "Structured response to guide user in creating/updating a dimension");

        await supabase.from("chat_history").insert([{
            user_id: userId,
            dimension_id: dimensionId,
            role: "assistant",
            content: reply.assistant_response,
            parsed_json: reply,
            created_at: new Date().toISOString()
        }]);

        res.json({ success: true, data: reply });
    } catch (err) {
        res.status(500).json({ error: err.message || "Chatbot failed" });
    }
};
