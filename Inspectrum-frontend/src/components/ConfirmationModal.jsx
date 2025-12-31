import { Button } from "./Button";

export function ConfirmationModal({ isOpen, onClose, onConfirm, name, source }) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
        >
            <div className="relative w-full max-w-md mx-4 rounded-xl bg-white p-6 shadow-lg">
                {/* Dialog Header */}
                <div className="border-b border-[#0000001A] pb-4 flex justify-between items-center">
                    <h2 className="text-lg sm:text-xl font-bold">
                        Delete {source === "dimension" ? "Dimension" : "API"}
                    </h2>
                </div>

                {/* Dialog Description */}
                <p id="delete-dimension-description" className="py-4 text-sm sm:text-base text-gray-700">
                    Are you sure you want to delete the <span className="font-semibold">&apos;{name}&apos;</span>
                    {/* {source} */}
                    ?
                </p>

                {/* Dialog Footer */}
                <div className="flex flex-col sm:flex-row sm:justify-center gap-3 pt-4">
                    <Button
                        color="#ef4444"
                        className="text-white w-full sm:w-[120px]"
                        onClick={onConfirm}
                    >
                        Delete
                    </Button>
                    <Button
                        color="#2563eb"
                        className="text-white w-full sm:w-[120px]"
                        onClick={onClose}
                    >
                        Keep
                    </Button>
                </div>
            </div>
        </div>
    )
}
