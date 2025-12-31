import { ChevronUp, ChevronDown } from "lucide-react"
import { Button } from "./Button"
import filterImg from "/assets/filter_alt.svg?url"

export function SortableHeader({ title, sortKey, currentSort, onSort }) {
    const isActive = currentSort.key === sortKey

    return (
        <Button
            color="transparent"
            className={`
                flex items-center gap-2 
                text-left font-medium 
                text-white hover:text-gray-200 
                transition-colors
                p-0
                hover:bg-transparent
                active:bg-transparent
            `}
            onClick={() => onSort(sortKey)}
        >
            {title}
            <div>
                <img src={filterImg} alt="Filter" className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
                <ChevronUp
                    className={`w-3 h-3 ${isActive && currentSort.direction === "asc" ? "text-white" : "text-gray-400"}`}
                />
                <ChevronDown
                    className={`w-3 h-3 -mt-1 ${isActive && currentSort.direction === "desc" ? "text-white" : "text-gray-400"}`}
                />
            </div>
        </Button>
    )
}