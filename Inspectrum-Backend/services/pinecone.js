import { Pinecone } from "@pinecone-database/pinecone";
import dotenv from 'dotenv';
dotenv.config();
const pineconeClient = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

export async function upsertDocs(indexName, docs, embeddingModel) {
    try {
        const index = pineconeClient.index(indexName); // Use the provided indexName

        const vectors = docs.map((doc, i) => ({
            id: `doc-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`, // More unique ID
            values: doc.embedding,
            metadata: {
                title: doc.title,
                content: doc.content,
                // Consider adding more metadata for better filtering
                source: doc.source || 'unknown',
                timestamp: new Date().toISOString()
            },
        }));

        const upsertResponse = await index.upsert(vectors); // Correct syntax for newer Pinecone versions

        console.log(`Upserted ${vectors.length} documents to index: ${indexName}`);
        return upsertResponse;

    } catch (error) {
        console.error("Error upserting documents to Pinecone:", error);
        throw new Error(`Failed to upsert documents: ${error.message}`);
    }
}

export async function queryDocs(indexName, queryEmbedding, topK = 3, filter = {}) {
    try {
        const index = pineconeClient.index(indexName);

        const queryResponse = await index.query({
            vector: queryEmbedding,
            topK,
            includeMetadata: true,
            includeValues: false, // Usually not needed for response
            // You can add filtering here if needed
            // filter: filter
        });

        return queryResponse.matches.map(match => ({
            ...match.metadata,
            score: match.score, // Include the similarity score
            id: match.id // Include the document ID
        }));

    } catch (error) {
        console.error("Error querying documents from Pinecone:", error);
        throw new Error(`Failed to query documents: ${error.message}`);
    }
}

// Optional: Utility function to check index status
export async function checkIndexStatus(indexName) {
    try {
        const index = pineconeClient.index(indexName);
        const stats = await index.describeIndexStats();
        return stats;
    } catch (error) {
        console.error("Error checking index status:", error);
        throw error;
    }
}