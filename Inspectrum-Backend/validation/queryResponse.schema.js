export const queryResponseSchema = {
    type: "object",
    properties: {
        bestMatch: { type: "string" },
        score: { type: "number" },
        explanation: { type: "string" },
        bestScale: { type: "string" }
    },
    required: ["bestMatch", "score", "explanation", "bestScale"]
};