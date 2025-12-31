import { useContext, useState } from "react";
import KeysContext from "../../../context/KeysContext";
import { Button } from "../../../components/Button";
import { StatusBadge } from "../../../components/StatusBadge";
import { Trash2, Pencil, Plus, X, Copy, Check } from "lucide-react";
import { ConfirmationModal } from "../../../components/ConfirmationModal";
import toast from "react-hot-toast";

export default function KeyManagement() {
    const keysCtx = useContext(KeysContext);
    if (!keysCtx) {
        throw new Error("KeyManagement must be used within a KeysContextProvider");
    }

    const { apiKeys, revokeKey, activateKey, generateKey, deleteKey, updateKey } = keysCtx;

    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [isKeyRevealOpen, setIsKeyRevealOpen] = useState(false);

    // Form states
    const [apiName, setApiName] = useState("");
    const [editingKey, setEditingKey] = useState(null);
    const [deletingKey, setDeletingKey] = useState(null);

    // One-time key state
    const [oneTimeKey, setOneTimeKey] = useState(null);

    // Copy state
    const [copied, setCopied] = useState(false);
    const copyToClipboard = () => {
        if (!oneTimeKey) return;
        navigator.clipboard.writeText(oneTimeKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Handle Generate / Update Key
    const handleSubmit = async () => {
        if (!apiName.trim()) return;

        // Show loading toast
        const toastId = toast.loading(editingKey ? "Updating key..." : "Creating key...");

        try {
            if (editingKey) {
                await updateKey(editingKey.id, apiName.trim());
                toast.success("Key updated successfully!", { id: toastId });
            } else {
                const newKey = await generateKey(apiName.trim());
                setOneTimeKey(newKey);
                setIsKeyRevealOpen(true);
                toast.success("Key created successfully!", { id: toastId });
            }

            // Reset form state
            setApiName("");
            setEditingKey(null);
            setIsModalOpen(false);
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong. Please try again.", { id: toastId });
        }
    };

    // Handle Delete Confirm
    const handleDeleteConfirm = async () => {
        if (!deletingKey) return;

        const toastId = toast.loading("Deleting key...");

        try {
            await deleteKey(deletingKey.id);
            toast.success("Key deleted successfully!", { id: toastId });
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete key.", { id: toastId });
        } finally {
            setDeletingKey(null);
            setIsDeleteModalOpen(false);
        }
    };

    return (
        <div className="bg-[#EA335F] text-white rounded-lg shadow-sm p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between mb-4 gap-2">
                <h2 className="text-lg md:text-xl font-semibold">
                    API Key Management
                </h2>
                <Button
                    size="sm"
                    color="white"
                    className="text-[#EA335F] font-semibold hover:bg-white/90 w-full xs:w-auto"
                    onClick={() => {
                        setApiName("");
                        setEditingKey(null);
                        setIsModalOpen(true);
                    }}
                >
                    <Plus className="h-4 w-4 mr-1" /> Generate Key
                </Button>
            </div>

            {/* Keys List */}
            <div className="space-y-3 max-h-[300px] overflow-y-auto scrollbar-hide">
                {apiKeys.length === 0 ? (
                    <p className="text-sm text-white/70">No API keys yet.</p>
                ) : (
                    apiKeys.map((key) => (
                        <div
                            key={key.id}
                            className="flex flex-col xs:flex-row justify-between py-2 border-b border-white/20 last:border-b-0"
                        >
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-white/80">
                                <Button
                                    size="sm"
                                    color="transparent"
                                    className="p-0 hover:bg-white/20 rounded-lg"
                                    onClick={() =>
                                        key.status === "revoked"
                                            ? activateKey(key.id)
                                            : revokeKey(key.id)
                                    }
                                >
                                    <StatusBadge status={key.status} />
                                </Button>
                                <span>
                                    {key.name} - Created on{" "}
                                    {new Date(key.created_at).toLocaleDateString()}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Button
                                    size="icon"
                                    color="transparent"
                                    className="text-white hover:bg-white/20"
                                    onClick={() => {
                                        setDeletingKey(key);
                                        setIsDeleteModalOpen(true);
                                    }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                                <Button
                                    size="icon"
                                    color="transparent"
                                    className="text-white hover:bg-white/20"
                                    onClick={() => {
                                        setEditingKey(key);
                                        setApiName(key.name);
                                        setIsModalOpen(true);
                                    }}
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Input Modal (for Generate + Update) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
                        <Button
                            size="sm"
                            color="white"
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                            onClick={() => {
                                setApiName("");
                                setEditingKey(null);
                                setIsModalOpen(false);
                            }}
                        >
                            <X className="h-5 w-5" />
                        </Button>

                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            {editingKey ? "Update API Key" : "Generate API Key"}
                        </h2>

                        <input
                            type="text"
                            placeholder="Enter API name"
                            value={apiName}
                            onChange={(e) => setApiName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleSubmit();
                                }
                            }}
                            className="w-full px-3 py-2 border rounded-lg text-sm text-gray-800 focus:outline-none focus:ring-1"
                        />


                        <div className="flex justify-end gap-2 mt-4">
                            <Button
                                size="sm"
                                color="#EA335F"
                                className="text-white hover:opacity-90"
                                onClick={handleSubmit}
                                disabled={!apiName.trim()}
                            >
                                <Plus className="h-4 w-4 mr-1" /> {editingKey ? "Update" : "Generate"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Reveal One-Time Key Modal */}
            {isKeyRevealOpen && oneTimeKey && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
                    <div className="bg-white rounded-xl p-6 w-96 space-y-4 shadow-lg relative">
                        {/* Close Button */}
                        <Button
                            size="icon"
                            color="#E5E7EB"
                            onClick={() => {
                                setOneTimeKey(null);
                                setIsKeyRevealOpen(false);
                            }}
                            className="absolute top-3 right-3 flex items-center justify-center"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </Button>

                        <h3 className="text-lg font-semibold text-gray-800">Your One-Time API Key</h3>
                        <p className="text-sm text-gray-600">
                            This is the only time you’ll see this key. Copy and store it safely.
                        </p>

                        {/* Key + Copy Button */}
                        <div className="flex items-center justify-between bg-gray-50 text-black rounded-lg p-3 font-mono text-sm break-all">
                            <span className="mr-2 flex-1">{oneTimeKey}</span>
                            <Button
                                size="icon"
                                color="#E5E7EB"
                                onClick={copyToClipboard}
                                className="flex items-center justify-center"
                            >
                                {copied ? (
                                    <Check className="w-5 h-5 text-green-600" />
                                ) : (
                                    <Copy className="w-5 h-5 text-gray-600" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}


            {/* Confirmation Modal for Delete */}
            <ConfirmationModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setDeletingKey(null);
                    setIsDeleteModalOpen(false);
                }}
                onConfirm={handleDeleteConfirm}
                name={deletingKey?.name}
                source="api"
            />
        </div>
    );
}
