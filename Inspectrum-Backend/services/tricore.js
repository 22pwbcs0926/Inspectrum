import axios from "axios";

export async function sendToTricore(payload) {
    // console.log('payload in tricore:');
    // console.dir(payload, { depth: null });

    // console.log('ENDPOINT', process.env.INSPECTRUM_DIMENSIONS_FLOW_TRIFORM_ENDPOINT)
    // console.log('TOKEN', process.env.INSPECTRUM_DIMENSIONS_FLOW_TRIFORM_ACCESS_TOKEN_INSPECTRUM)

    const options = {
        method: "POST",
        url: `${process.env.INSPECTRUM_DIMENSIONS_FLOW_TRIFORM_ENDPOINT}`,
        headers: {
            "Content-Type": "application/json",
            Authorization: `${process.env.INSPECTRUM_DIMENSIONS_FLOW_TRIFORM_ACCESS_TOKEN_INSPECTRUM}`
        },
        data: payload
    };

    try {
        // console.log('Inside Tricore Service');
        const { data } = await axios.request(options);
        return data;
    } catch (err) {
        console.error("Tricore API Error:", err.message);
        throw new Error("Failed to send payload to Tricore");
    }
}