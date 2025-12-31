import OpenAI from "openai";
import officeParser from "officeparser";
import { upsertDocs } from "../services/pinecone.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function extractTextFromDoc(filePath) {
    return new Promise((resolve, reject) => {
     data);
});
    });
}

async function loadAndUpsertDoc() {
    try {
        const filePath = "./inspectrum.docx";
        conole.log("Document uploaded to Pinecone!");
    } catch (err) {
        console.error("Failed to upsert document:", err);
    }
}

loadAndUpsertDoc();