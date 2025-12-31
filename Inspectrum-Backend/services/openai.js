import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function callLLM(messages, schema, description = "Structured response") {
    try {
        const completion = await client.chat.completions.create({
            model: "gpt-4.1",
            messages,
            tools: [
                {
                    type: "function",
                    function: {
                        name: "inspectrum_reply",
                        description,
                        parameters: schema
                    }
                }
            ],
            tool_choice: { type: "function", function: { name: "inspectrum_reply" } }
        });

        const toolCall = completion.choices[0].message.tool_calls?.[0];
        if (!toolCall) throw new Error("No tool call returned from OpenAI");

        return JSON.parse(toolCall.function.arguments);

    } catch (error) {
        console.error("Error in callLLM:", error);
        throw error; // rethrow so caller can handle if needed
    }
}
