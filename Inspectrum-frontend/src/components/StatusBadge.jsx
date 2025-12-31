export function StatusBadge({ status }) {
    const getStatusStyles = (status) => {
        switch (status?.toLowerCase()) {
            case "active":
                return "bg-[#8BFC4D] text-green-800 border-green-200"
            case "processing":
                return "bg-[#FCD34D] text-yellow-800 border-yellow-200"
            case "failed":
                return "bg-[#FCA5A5] text-red-800 border-red-200"
            default:
                return "bg-gray-100 text-gray-800 border-gray-200"
        }
    }

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusStyles(
                status
            )}`}
        >
            {status}
        </span>
    )
}
