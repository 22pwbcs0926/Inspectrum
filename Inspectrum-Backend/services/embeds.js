// services/embed.js
import OpenAI from "openai";
import { l2Normalize } from "../utils/vectorUtils.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function embedText(text) {
    const res = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text,
    });
    return l2Normalize(res.data[0].embedding);
}

export async function embedMany(texts) {
    const res = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: texts,
    });
    return res.data.map(d => l2Normalize(d.embedding));
}
