import OpenAI from "openai";
import { queryDocs } from "../services/pinecone.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const assistantChat = async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ success: false, error: "Query is required" });

    try {
        // Create query embedding
        const embeddingRes = await openai.embeddings.create({
            model: "text-embedding-3-large",
            input: query,
        });
        const queryEmbedding = embeddingRes.data[0].embedding;
user",
        content: `Docs:\n${contextText}\n\nQuestion: ${query}`
    }
            ],
        });

const answer = completion.choices[0].message.content;
res.json({ success: true, answer });

    } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
}
}