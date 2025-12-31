import { useContext, useEffect, useState } from "react";
import { Button } from "../../../components/Button";
import { useNavigate, useParams } from "react-router-dom";
import { Sidebar } from "../../../components/Sidebar";
import { Topbar } from "../../../components/Topbar";
import { FallbackMessage } from "../../../components/FallbackMessage";
import { ChatBot } from "../../../components/ChatBot";
import UserContext from "../../../context/UserContext";
import API from "../../../utils/api";
import { useDimension } from "../../../hooks/useDimension";
import toast from "react-hot-toast";
import DimensionsContext from "../../../context/DimensionsContext";

const initialMessages = [
    { id: 1, content: "Create a new dimension for detecting customer frustration" },
    { id: 2, content: "Suggest me some categories that aligns with my dimensions theme" },
    { id: 3, content: "Generate example phrases that align with my dimensions theme" },
];

let activeEdits = 0;

export default function EditDimension() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useContext(UserContext);
    const { refreshDimensions } = useContext(DimensionsContext);
    const [formData, setFormData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { updateDimension, sendChatMessage, getJobStatus } = useDimension(token);

    // Fetch dimension by ID
    useEffect(() => {
        const fetchDimension = async () => {
            if (!token) return;

            try {
                const res = await API.get(`/dimensions/fetchUserDimensionById/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (res.data.success) {
                    setFormData({
                        title_of_dimension: res.data.data.title,
                        scales: res.data.data.scales,
                    });
                } else {
                    setFormData(null);
                }
            } catch (err) {
                console.error("Error fetching dimension:", err);
                setFormData(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDimension();
    }, [id, token]);

    const handleFormChange = (field, value) => {
        if (value !== null && value !== undefined && value.toString().trim() !== "") {
            setFormData((prev) => ({
                ...prev,
                [field]: value,
            }));
        }
    };

    // const handleScaleChange = (index, field, value) => {
    //     const newScales = [...formData.scales];
    //     newScales[index] = { ...newScales[index], [field]: value };
    //     setFormData((prev) => ({
    //         ...prev,
    //         scales: newScales,
    //     }));
    // };

    const handleSendMessage = async (message, callback) => {
        if (!token) {
            callback("Error: Authentication required. Please log in again.");
            return;
        }

        try {
            const payload = { message, id };
            const res = await API.post("/dimensions/chat", payload, {
                headers: { Authorization: `Bearer ${token}` },
            });

            const data = res.data.data;
            callback(data.assistant_response);

            setFormData((prev) => ({
                ...prev,
                assistant_response: data.assistant_response ?? prev.assistant_response,
                ready_to_begin: data.ready_to_begin ?? prev.ready_to_begin,
                title_of_dimension:
                    data.title_of_dimension?.trim() ? data.title_of_dimension : prev.title_of_dimension,
                scales: Array.isArray(data.scales) && data.scales.length > 0 ? data.scales : prev.scales,
                description: data.description?.trim() ? data.description : prev.description,
            }));
        } catch (error) {
            console.error("Error sending message:", error);
            callback("An error occurred while sending your message.");
        }
    };

    const handleButtonClick = async (content, callback) => {
        await handleSendMessage(content, callback);
    };

    const progressEditToastId = "edit-dim-progress";
    const handleSave = async () => {
        activeEdits += 1;

        // Show or update the shared progress toast
        if (activeEdits === 1) {
            toast.loading(`${activeEdits} dimension update in progress...`, { id: progressEditToastId });
        } else {
            toast.loading(`${activeEdits} dimension updates in progress...`, { id: progressEditToastId });
        }

        try {
            const res = await updateDimension(id, formData);

            if (res.success) {
                refreshDimensions();
                navigate("/dimensions");
                const jobId = res.jobId;

                let interval = setInterval(async () => {
                    try {
                        const statusRes = await getJobStatus(jobId);

                        if (statusRes.job.status === "Active") {
                            await sendChatMessage("Dimension updated with final response data", id);
                            clearInterval(interval);

                            // Success toast for this specific update
                            toast.success("Dimension updated successfully");

                            // Decrement & update shared progress toast
                            activeEdits -= 1;
                            if (activeEdits > 0) {
                                toast.loading(
                                    `${activeEdits} dimension update${activeEdits > 1 ? "s" : ""} in progress...`,
                                    { id: progressEditToastId }
                                );
                            } else {
                                toast.dismiss(progressEditToastId);
                            }

                            refreshDimensions();
                        } else if (statusRes.job.status === "failed") {
                            clearInterval(interval);

                            toast.error(`Something went wrong while updating the dimension, please try again.`);

                            activeEdits -= 1;
                            if (activeEdits > 0) {
                                toast.loading(
                                    `${activeEdits} dimension update${activeEdits > 1 ? "s" : ""} in progress...`,
                                    { id: progressEditToastId }
                                );
                            } else {
                                toast.dismiss(progressEditToastId);
                            }
                        }
                    } catch {
                        clearInterval(interval);

                        toast.error("Error checking update job status");

                        activeEdits -= 1;
                        if (activeEdits > 0) {
                            toast.loading(
                                `${activeEdits} dimension update${activeEdits > 1 ? "s" : ""} in progress...`,
                                { id: progressEditToastId }
                            );
                        } else {
                            toast.dismiss(progressEditToastId);
                        }
                    }
                }, 10000);
            } else {
                toast.error("Error updating dimension");

                activeEdits -= 1;
                if (activeEdits === 0) {
                    toast.dismiss(progressEditToastId);
                }
            }
        } catch (error) {
            console.error("Error updating dimension:", error);
            toast.error("Unexpected error");

            activeEdits -= 1;
            if (activeEdits === 0) {
                toast.dismiss(progressEditToastId);
            }
        }
    };

    if (loading) {
        return <div className="p-6">Loading dimension...</div>;
    }

    if (!formData) {
        return (
            <FallbackMessage
                title="Dimension Not Found"
                subtitle="The dimension you're trying to edit doesn't exist or may have been removed."
                buttonText="Return to Dimensions"
                icon="warning"
                showSidebar={true}
                pageTitle="Dimensions Management"
            />
        );
    }

    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col md:ml-20 ml-16">
                <Topbar title="Edit Dimension" subtitle="" showBackButton={true} />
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
                                            <div key={index} className="flex flex-col gap-1 text-sm sm:text-base text-gray-600">
                                                <span className="font-medium">
                                                    {scale.label || ""}: {scale.scale_value || ""}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="border-b border-[#0000001A] pb-3">
                                    <h3 className="text-lg sm:text-2xl font-medium text-[#969696] mb-2">Test Data Examples</h3>
                                    {formData.scales?.length > 0 && (
                                        <h6 className="text-sm sm:text-base font-medium text-gray-600 mb-2">
                                            from {formData.scales[0]?.label} to {formData.scales[formData.scales.length - 1]?.label}:
                                        </h6>
                                    )}
                                    {formData.scales
                                        ?.flatMap((scale) => scale.examples || [])
                                        .map((example, index) => (
                                            <p key={index} className="text-sm sm:text-base text-gray-600 border-b pb-1">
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
