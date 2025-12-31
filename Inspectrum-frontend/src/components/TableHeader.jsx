import { Search, Plus, List, Grid3X3 } from "lucide-react"
import { Button } from "../components/Button"

export function TableHeader({
    searchValue,
    onSearchChange,
    onCreateNew,
    // onTableView,
    // onGridView,
    // viewMode = "table",
    buttonName,
    disabled = false
}) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-[#F5F5F5]">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-md">
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchValue}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                {/* Toggle View Buttons */}
                {/* <div className="flex justify-between sm:inline-flex rounded-full border border-gray-100 bg-gray-50 p-0.5 shadow-sm w-full sm:w-auto">
                    <Button
                        size="default"
                        color="transparent"
                        onClick={onTableView}
                        className={`rounded-full !shadow-none flex-1 sm:flex-none
            ${viewMode === "table"
                                ? "!bg-black !text-white hover:!bg-gray-700"
                                : "!text-gray-700 hover:!bg-gray-50"}`}
                        title="Table View"
                    >
                        <List className="w-4 h-4" />
                    </Button>

                    <Button
                        size="default"
                        color="transparent"
                        onClick={onGridView}
                        className={`rounded-full !shadow-none flex-1 sm:flex-none
            ${viewMode === "grid"
                                ? "!bg-black !text-white hover:!bg-gray-700"
                                : "!text-gray-700 hover:!bg-gray-50"}`}
                        title="Grid View"
                    >
                        <Grid3X3 className="w-4 h-4" />
                    </Button>
                </div> */}

                {/* Create New Button */}
                <Button
                    size="default"
                    color="#1F4EF5"
                    onClick={onCreateNew}
                    disabled={disabled}
                    className="w-full sm:w-auto text-white hover:!bg-blue-600"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    {buttonName}
                </Button>
            </div>
        </div>
    )
}