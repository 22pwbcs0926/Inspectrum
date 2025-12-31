import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import { useState } from "react"
import { Button } from "./Button"

export function Pagination({
    currentPage = 1,
    totalItems = 0,
    itemsPerPage = 12,
    onPageChange,
    onItemsPerPageChange,
}) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const totalPages = Math.ceil(totalItems / itemsPerPage)
    const startItem = (currentPage - 1) * itemsPerPage + 1
    const endItem = Math.min(currentPage * itemsPerPage, totalItems)

    const rowsPerPageOptions = [5, 10, 12, 25, 50, 100]

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange?.(currentPage - 1)
        }
    }

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange?.(currentPage + 1)
        }
    }

    const handleRowsPerPageChange = (newItemsPerPage) => {
        setIsDropdownOpen(false)
        onItemsPerPageChange?.(newItemsPerPage)
    }

    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 bg-[#F5F5F5]">
            {/* Rows per page selector (hidden on very small screens) */}
            <div className="flex items-center gap-2 sm:flex">
                <span className="text-sm text-gray-700 hidden sm:inline">
                    Rows per page
                </span>
                <div className="relative">
                    <Button
                        size="sm"
                        color="white"
                        className="flex text-gray-700 items-center justify-between gap-1 border border-gray-300 hover:bg-gray-50"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                        {itemsPerPage}
                        <ChevronDown className="w-4 h-4 text-gray-700" />
                    </Button>

                    {isDropdownOpen && (
                        <div className="absolute bottom-full left-0 mb-1 bg-white rounded-md shadow-lg z-10">
                            {rowsPerPageOptions.map((option) => (
                                <Button
                                    key={option}
                                    size="sm"
                                    color="white"
                                    className={`w-full text-left hover:bg-gray-50 ${option === itemsPerPage
                                            ? "bg-blue-50 text-gray-900"
                                            : "text-gray-400"
                                        }`}
                                    onClick={() => handleRowsPerPageChange(option)}
                                >
                                    {option}
                                </Button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Page info + navigation */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs sm:text-sm text-gray-700">
                    {startItem}-{endItem} of {totalItems}
                </span>

                <div className="flex items-center gap-1">
                    <Button
                        size="icon"
                        color="white"
                        disabled={currentPage <= 1}
                        onClick={handlePrevious}
                        title="Previous page"
                    >
                        <ChevronLeft className="w-4 h-4 text-gray-500 hover:text-gray-900" />
                    </Button>

                    <Button
                        size="icon"
                        color="white"
                        disabled={currentPage >= totalPages}
                        onClick={handleNext}
                        title="Next page"
                    >
                        <ChevronRight className="w-4 h-4 text-gray-500 hover:text-gray-900" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
