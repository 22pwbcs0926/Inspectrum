import { useState } from "react"
import { Eye, Edit, Trash2 } from "lucide-react"
import { StatusBadge } from "../components/StatusBadge"
import { Button } from "../components/Button"
import { Pagination } from "../components/Pagination"

export function GridView({ data, onView, onEdit, onDelete }) {
    const [currentPage, setCurrentPage] = useState(1)
    const [itemsPerPage, setItemsPerPage] = useState(12)

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage)
    }

    const handleItemsPerPageChange = (newItemsPerPage) => {
        setItemsPerPage(newItemsPerPage)
        setCurrentPage(1)
    }

    // Calculate pagination
    const totalItems = data.length
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginatedData = data.slice(startIndex, endIndex)

    return (
        <div>
            <div className="px-4 bg-[#F5F5F5]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {paginatedData.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                            {/* Card Header */}
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{item.title}</h3>
                                <StatusBadge status={item.status} />
                            </div>

                            {/* Description */}
                            <p className="text-sm text-gray-600 mb-3 line-clamp-3">{item.description}</p>

                            {/* Test Data Example */}
                            <p className="text-xs text-gray-500 mb-4 line-clamp-2">{item.testDataExample}</p>

                            {/* Action Buttons */}
                            <div className="flex items-center justify-end gap-2">
                                <Button
                                    size="icon"
                                    color=""
                                    onClick={() => onView?.(item.id)}
                                    className="hover:!bg-gray-200"
                                    title="View"
                                >
                                    <Eye className="w-4 h-4 text-gray-600" />
                                </Button>

                                <Button
                                    size="icon"
                                    color=""
                                    onClick={() => onEdit?.(item.id)}
                                    className="hover:!bg-gray-200"
                                    title="Edit"
                                >
                                    <Edit className="w-4 h-4 text-gray-600" />
                                </Button>

                                <Button
                                    size="icon"
                                    color=""
                                    onClick={() => onDelete?.(item.id)}
                                    className="hover:!bg-gray-200"
                                    title="Delete"
                                >
                                    <Trash2 className="w-4 h-4 text-gray-600" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {paginatedData.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">No items found</p>
                    </div>
                )}
            </div>

            <Pagination
                currentPage={currentPage}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
            />
        </div>
    )
}
