export default function LoadingSpinner() {
    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-50">
            {/* Spinner */}
            <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-gray-200"></div>
                <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 border-transparent border-t-[#1F4EF5] animate-spin"></div>
            </div>

            {/* Loading text with pulse */}
            <p className="mt-6 text-lg font-semibold text-gray-700 animate-pulse">
                Loading<span className="animate-bounce">...</span>
            </p>
        </div>
    );
}
