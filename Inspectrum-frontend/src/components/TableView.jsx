import { useContext, useState } from "react"
import { StatusBadge } from "../components/StatusBadge"
import { Button } from "../components/Button"
import { SortableHeader } from "../components/SortableHeader"
import { Pagination } from "../components/Pagination"
import { Eye, Edit, Trash2 } from "lucide-react"
import ApisContext from "../context/ApisContext"

export function TableView({ data, onView, onEdit, onDelete, source }) {
    const { formatDimensionName } = useContext(ApisContext)

    const [sortConfig, setSortConfig] = useState({
        key: "",
        direction: "asc",
    })
    const [currentPage, setCurrentPage] = useState(1)
    const [itemsPerPage, setItemsPerPage] = useState(12)

    const handleSort = (key) => {
        let direction = "asc"
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc"
        }
        setSortConfig({ key, direction })
    }

    const getSortValue = (row, key) => {
        if (source === "dimension") {
            switch (key) {
                case "title":
                    return row.title || ""
                case "description":
                    return row.description || row.scales?.[0]?.label || ""
                case "testDataExample":
                    return row.test_examples || row.scales?.[0]?.examples?.[0] || ""
                case "status":
                    return "Active"
                default:
                    return ""
            }
        }

        if (source === "api") {
            switch (key) {
                case "title":
                    return row.name || ""
                case "description":
                    return row.dimensions?.join(", ") || ""
                case "api_url":
                    return row.api_url || ""
                case "status":
                    return "Active"
                default:
                    return ""
            }
        }
    }

    const sortedData = [...data].sort((a, b) => {
        if (!sortConfig.key) return 0

        const aValue = getSortValue(a, sortConfig.key)
        const bValue = getSortValue(b, sortConfig.key)

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1
        return 0
    })

    // Pagination logic
    const totalItems = sortedData.length
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginatedData = sortedData.slice(startIndex, endIndex)

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage)
    }

    const handleItemsPerPageChange = (newItemsPerPage) => {
        setItemsPerPage(newItemsPerPage)
        setCurrentPage(1)
    }

    return (
        <div className="w-full px-4 bg-[#F5F5F5]">
            {/* Desktop / Tablet Table */}
            <div className="hidden sm:block">
                <table className="w-full bg-[#F5F5F5] text-base">
                    <thead>
                        <tr className="bg-gray-900">
                            <th className="px-6 py-4 text-left rounded-tl-xl rounded-bl-xl">
                                <SortableHeader
                                    title="TITLE"
                                    sortKey="title"
                                    currentSort={sortConfig}
                                    onSort={handleSort}
                                />
                            </th>

                            <th className="px-6 py-4 text-left">
                                <SortableHeader
                                    title={source === "api" ? "Associated Dimensions" : "Description"}
                                    sortKey="description"
                                    currentSort={sortConfig}
                                    onSort={handleSort}
                                />
                            </th>

                            {source === "dimension" ? null : (
                                <th className="px-6 py-4 text-left">
                                    <SortableHeader
                                        title="API URL"
                                        sortKey="api_url"
                                        currentSort={sortConfig}
                                        onSort={handleSort}
                                    />
                                </th>
                            )}

                            {source === "api" ? null : (
                                <th className="px-6 py-4 text-center">
                                    <SortableHeader
                                        title="STATUS"
                                        sortKey="status"
                                        currentSort={sortConfig}
                                        onSort={handleSort}
                                    />
                                </th>
                            )}

                            <th className="px-6 py-4 text-left rounded-tr-xl rounded-br-xl">
                                <span className="font-medium text-gray-900">ACTIONS</span>
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {paginatedData.map((row, index) => (
                            <tr
                                key={row.id}
                                className={`transition-colors ${index % 2 === 0 ? "bg-[#F5F5F5]" : "bg-white"
                                    }`}
                            >
                                {/* Title */}
                                <td className="px-3 py-4 md:px-6 md:py-8">
                                    <div className="font-medium text-gray-900">
                                        {source === "api" ? row.name || "—" : row.title || "—"}
                                    </div>
                                </td>

                                {/* Description / Associated Dimensions */}
                                <td className="px-6 py-4">
                                    <div className="text-sm md:text-base text-gray-600 max-w-xs">
                                        {source === "api"
                                            ? row.dimensions?.length > 0
                                                ? row.dimensions.map(formatDimensionName).join(", ")
                                                : "—"
                                            : row.description || "—"}
                                    </div>
                                </td>

                                {/* API URL */}
                                {source === "dimension" ? null : (
                                    <td className="px-6 py-4">
                                        <div className="text-sm md:text-base text-gray-600 max-w-xs truncate">
                                            {row.api_url || "—"}
                                        </div>
                                    </td>
                                )}

                                {/* Status */}
                                {source === "api" ? null : (
                                    <td className="px-6 py-4 text-center">
                                        <StatusBadge
                                            status={
                                                row.status === "Active"
                                                    ? "Active"
                                                    : row.status === "Failed"
                                                        ? "Failed"
                                                        : row.status === "Processing"
                                                            ? "Processing"
                                                            : "Incomplete"
                                            }
                                        />
                                    </td>
                                )}

                                {/* Actions */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <Button size="icon" onClick={() => onView?.(row.id)} title="View">
                                            <Eye className="w-4 h-4 text-gray-600" />
                                        </Button>
                                        <Button size="icon" onClick={() => onEdit?.(row.id)} title="Edit">
                                            <Edit className="w-4 h-4 text-gray-600" />
                                        </Button>
                                        <Button size="icon" onClick={() => onDelete?.(row.id)} title="Delete">
                                            <Trash2 className="w-4 h-4 text-gray-600" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="sm:hidden space-y-4">
                {paginatedData.map((row) => (
                    <div key={row.id} className="p-4 bg-white rounded-xl shadow-sm">
                        <div className="font-semibold text-gray-900">
                            {source === "api" ? row.name || "—" : row.title || "—"}
                        </div>
                        <div className="text-gray-600 text-sm mt-1">
                            {source === "api"
                                ? row.dimensions?.map(formatDimensionName).join(", ") || "—"
                                : row.description || "—"}
                        </div>
                        {source !== "dimension" && (
                            <div className="text-sm md:text-base text-gray-600 max-w-xs truncate">
                                {row?.api_url.slice(0, 20) + '...' || "—"}
                            </div>
                        )}
                        <div className="flex gap-2 mt-3">
                            <Button size="icon" onClick={() => onView?.(row.id)} title="View">
                                <Eye className="w-4 h-4 text-gray-600" />
                            </Button>
                            <Button size="icon" onClick={() => onEdit?.(row.id)} title="Edit">
                                <Edit className="w-4 h-4 text-gray-600" />
                            </Button>
                            <Button size="icon" onClick={() => onDelete?.(row.id)} title="Delete">
                                <Trash2 className="w-4 h-4 text-gray-600" />
                            </Button>
                        </div>
                    </div>
                ))}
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
