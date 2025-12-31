import API from "../utils/api";

export const useDimension = (token) => {
    if (!token) {
        console.error("No access token provided to useDimension");
    }

    const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };

    const createDimension = async (formData, dimensionId) => {
        const res = await API.post(
            "/dimensions/create",
            { ...formData, dimensionId },
            { headers }
        );
        return res.data;
    };

    const updateDimension = async (id, formData) => {
        const res = await API.put(
            `/dimensions/${id}`,
            { ...formData },
            { headers }
        );
        return res.data;
    };

    const sendChatMessage = async (message, id) => {
        const res = await API.post(
            "/dimensions/chat",
            { message, id },
            { headers }
        );
        return res.data;
    };

    const getJobStatus = async (jobId) => {
        const res = await API.get(`/jobs/${jobId}`, { headers });
        return res.data;
    };

    return { createDimension, updateDimension, sendChatMessage, getJobStatus };

};
