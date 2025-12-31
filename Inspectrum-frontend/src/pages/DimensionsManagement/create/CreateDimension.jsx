import { useContext, useState } from "react";
import { Button } from "../../../components/Button";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "../../../components/Sidebar";
import { Topbar } from "../../../components/Topbar";
import { ChatBot } from "../../../components/ChatBot";
import API from "../../../utils/api";
import { v4 as uuidv4 } from "uuid";
import UserContext from "../../../context/UserContext";
import DimensionsContext from "../../../context/DimensionsContext";
import { useDimension } from "../../../hooks/useDimension";
import toast from "react-hot-toast";

const initialMessages = [
    { id: 1, content: "Create a new dimension for detecting customer frustration" },
    { id: 2, content: "Suggest me some categories that aligns with my dimension's theme" },
    { id: 3, content: "Generate example phrases that align with my dimension's theme" },
];

const initialFormData = {
    assistant_response: "",
    ready_to_begin: false,
    title_of_dimension: "",
    description: "",
    scales: [],
    testDataExample: "",
};

let activeSaves = 0;

export default function CreateDimension() {
    const [dimensionId] = useState(() => uuidv4());
    const [formData, setFormData] = useState(initialFormData);
    const [isDimensionCreated, setIsDimensionCreated] = useState(false);
    const { token } = useContext(UserContext);
    const { refreshDimensions } = useContext(DimensionsContext);
    const navigate = useNavigate();
    const { createDimension, getJobStatus, sendChatMessage } = useDimension(token);

    const handleFormChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSendMessage = async (message, callback) => {
        try {
            if (!token) {
                callback("Error: Authentication required. Please log in again.");
                return;
            }

            if (!isDimensionCreated) {
                const res = await API.post(
                    "/dimensions/createDimensionEntryInSupabase",
                    { id: dimensionId },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (res.data.success) {
                    refreshDimensions();
                    setIsDimensionCreated(true);
                }
            }

            const payload = { message, id: dimensionId };
            const res = await API.post("/dimensions/chat", payload, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = res.data.data;
            callback(data.assistant_response);

            setFormData((prev) => ({
                ...prev,
                assistant_response: data.assistant_response,
                ready_to_begin: data.ready_to_begin,
                title_of_dimension: data.title_of_dimension,
                description: data.description || "",
                scales: data.scales || [],
            }));
        } catch (err) {
            let errorMessage = "An error occurred while processing your request.";
            if (err.response?.status === 401) {
                errorMessage = "Session expired. Please log in again.";
            } else if (err.response?.data?.message) {
                errorMessage = err.response.data.message;
            }
            callback(errorMessage);
        }
    };

    const handleButtonClick = async (content, callback) => {
        await handleSendMessage(content, callback);
    };

    const progressToastId = "save-dim-progress";

    const handleSave = async () => {
        activeSaves += 1;

        // Show or update the shared progress toast
        if (activeSaves === 1) {
            toast.loading(`${activeSaves} dimension in progress...`, { id: progressToastId });
        } else {
            toast.loading(`${activeSaves} dimensions in progress...`, { id: progressToastId });
        }

        try {
            const res = await createDimension(formData, dimensionId);

            if (res.success) {
                refreshDimensions();
                navigate("/dimensions");

                const jobId = res.jobId;

                let interval = setInterval(async () => {
                    try {
                        const statusRes = await getJobStatus(jobId);
                        console.log('Job status response:', statusRes);

                        if (statusRes.job.status === "Completed") {
                            await sendChatMessage("Dimension created with final response data", res.dimensionId);
                            clearInterval(interval);

                            // Success toast for this dimension
                            toast.success("Dimension saved successfully");

                            // Decrement and update progress toast
                            activeSaves -= 1;
                            if (activeSaves > 0) {
                                toast.loading(
                                    `${activeSaves} dimension${activeSaves > 1 ? "s" : ""} in progress...`,
                                    { id: progressToastId }
                                );
                            } else {
                                toast.dismiss(progressToastId);
                            }

                            refreshDimensions();
                        } else if (statusRes.job.status === "Failed") {
                            clearInterval(interval);

                            toast.error(`Something went wrong while saving the dimension, please try again.`);

                            // Decrement and update progress toast
                            activeSaves -= 1;
                            refreshDimensions();
                            if (activeSaves > 0) {
                                toast.loading(
                                    `${activeSaves} dimension${activeSaves > 1 ? "s" : ""} in progress...`,
                                    { id: progressToastId }
                                );
                            } else {
                                toast.dismiss(progressToastId);
                            }
                        }
                    } catch {
                        clearInterval(interval);

                        toast.error("Error checking job status");

                        activeSaves -= 1;
                        if (activeSaves > 0) {
                            toast.loading(
                                `${activeSaves} dimension${activeSaves > 1 ? "s" : ""} in progress...`,
                                { id: progressToastId }
                            );
                        } else {
                            toast.dismiss(progressToastId);
                        }
                    }
                }, 10000);
            } else {
                toast.error("Error saving dimension");
                activeSaves -= 1;
            }
        } catch (error) {
            toast.error("Unexpected error");
            activeSaves -= 1;
        }
    };


    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col md:ml-20 ml-16">
                <Topbar title="Create Dimension" subtitle="" showBackButton={true} />
                <main className="flex-1 overflow-y-auto p-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 h-[calc(100vh-48px)] sm:h-[calc(100vh-100px)]">
                            <ChatBot
                                initialMessages={initialMessages}
                                onSendMessage={handleSendMessage}
                                onButtonClick={handleButtonClick}
                                className="h-full"
                            />
                        </div>
                        <div className="lg:col-span-1 bg-[#EAEAEA] rounded-lg p-4 sm:p-6 flex flex-col h-full max-h-[calc(100vh-100px)]">
                            <div className="overflow-y-auto flex-1 space-y-6 pr-1 scrollbar-hide">
                                <div className="border-b border-[#0000001A] pb-3">
                                    <h3 className="text-lg sm:text-2xl font-medium text-[#969696] mb-2">Title</h3>
                                    <input
                                        type="text"
                                        value={formData.title_of_dimension || ""}
                                        onChange={(e) => handleFormChange("title_of_dimension", e.target.value)}
                                        className="w-full py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-900 text-sm sm:text-base text-gray-600 font-medium"
                                        disabled
                                    />
                                </div>
                                <div className="border-b border-[#0000001A] pb-3">
                                    <h3 className="text-lg sm:text-2xl font-medium text-[#969696] mb-3">Scale</h3>
                                    <div className="space-y-3">
                                        {formData.scales?.map((scale, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col gap-1 text-sm sm:text-base text-gray-600"
                                            >
                                                <span className="font-medium">
                                                    {scale.label || ""}: {scale.scale_value || ""}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="border-b border-[#0000001A] pb-3">
                                    <h3 className="text-lg sm:text-2xl font-medium text-[#969696] mb-2">
                                        Test Data Examples
                                    </h3>
                                    {formData.scales?.length > 0 && (
                                        <h6 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
                                            from {formData.scales[0]?.label} to{" "}
                                            {formData.scales[formData.scales.length - 1]?.label}:
                                        </h6>
                                    )}
                                    {formData.scales
                                        ?.flatMap((scale) => scale.examples || [])
                                        .map((example, index) => (
                                            <p
                                                key={index}
                                                className="text-sm sm:text-base text-gray-600 border-b pb-1"
                                            >
                                                {example}
                                            </p>
                                        ))}
                                </div>
                            </div>
                            <div className="sticky bottom-0 left-0 bg-[#EAEAEA] pt-4 pb-2 mt-4">
                                <Button
                                    color="#1F4EF5"
                                    onClick={handleSave}
                                    className="text-white w-full hover:!bg-blue-600 !py-3 text-sm sm:text-base"
                                    disabled={!formData.ready_to_begin}
                                >
                                    Save Dimension
                                </Button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
