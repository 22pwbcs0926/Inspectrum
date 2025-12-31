import { Sidebar } from "../../components/Sidebar"
import { Topbar } from "../../components/Topbar"
import { TableView } from "../../components/TableView"
import { GridView } from "../../components/GridView"
import { TableHeader } from "../../components/TableHeader"
import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { ConfirmationModal } from "../../components/ConfirmationModal"
import DimensionsContext from "../../context/DimensionsContext"
import API from "../../utils/api"
import UserContext from "../../context/UserContext"
import ApisContext from "../../context/ApisContext"
import toast from "react-hot-toast"

export default function Dimensions() {
    const { token } = useContext(UserContext)
    const { dimensions, refreshDimensions } = useContext(DimensionsContext)
    const { refreshApis } = useContext(ApisContext)

    const [searchValue, setSearchValue] = useState("")
    const [filteredData, setFilteredData] = useState([])
    const [viewMode, setViewMode] = useState("table")
    const navigate = useNavigate()
    const [deleteModal, setDeleteModal] = useState({
        isOpen: false,
        item: null
    })

    useEffect(() => {
        setFilteredData(dimensions)
    }, [dimensions])

    const handleSearch = (value) => {
        setSearchValue(value)

        if (!value.trim()) {
            setFilteredData(dimensions)
            return
        }

        const searchLower = value.toLowerCase()
        const filtered = dimensions.filter(
            (item) =>
                (item.title || "").toLowerCase().includes(searchLower) ||
                (item.description || "").toLowerCase().includes(searchLower) ||
                (item.testDataExample || "").toLowerCase().includes(searchLower)
        )
        setFilteredData(filtered)
    }

    const handleView = (id) => navigate(`/dimensions/details/${id}`)
    const handleEdit = (id) => navigate(`/dimensions/edit/${id}`)
    const handleCreateNew = () => navigate(`/dimensions/create`)


    const handleDelete = (id) => {
        const item = dimensions.find((item) => item.id === id)
        if (!item) {
            console.error("Item not found for deletion:", id)
            toast.error("Dimension not found.")
            return
        }
        setDeleteModal({ isOpen: true, item })
    }

    const handleConfirmDelete = async () => {
        if (!deleteModal.item || !token) return

        const toastId = toast.loading(`Removing “${deleteModal.item.title}”...`)

        try {
            setDeleteModal({ isOpen: false, item: null })
            const res = await API.delete(
                `/dimensions/delete/${deleteModal.item.id}`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            )

            if (res.data.success) {
                toast.success(`“${deleteModal.item.title}” was deleted successfully.`, { id: toastId })
                await refreshDimensions()
                await refreshApis() // refresh related APIs
            } else {
                toast.error(`Couldn’t delete: ${res.data.message}`, { id: toastId })
                console.error("Failed to delete:", res.data.message)
            }
        } catch (error) {
            toast.error("An unexpected error occurred while deleting.", { id: toastId })
            console.error("Error deleting dimension:", error.response?.data || error)
        }
    }


    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar
                    title="Dimensions Management"
                    subtitle=""
                    name="Jhon"
                    showBackButton={false}
                />
                <main className="flex-1 overflow-y-auto">
                    <div className="bg-white rounded-lg overflow-hidden">
                        <TableHeader
                            searchValue={searchValue}
                            onSearchChange={handleSearch}
                            onCreateNew={handleCreateNew}
                            onToggleFilter={() => console.log("Toggle filter")}
                            onTableView={() => setViewMode("table")}
                            onGridView={() => setViewMode("grid")}
                            viewMode={viewMode}
                            buttonName="Create New Dimension"
                        />
                        {viewMode === "table" ? (
                            <TableView
                                data={filteredData}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                source="dimension"
                            />
                        ) : (
                            <GridView
                                data={filteredData}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        )}
                    </div>
                </main>
            </div>

            {/* Delete Confirmation Modal */}
            {deleteModal.isOpen && deleteModal.item && (
                <ConfirmationModal
                    isOpen={deleteModal.isOpen}
                    onClose={() => setDeleteModal({ isOpen: false, item: null })}
                    onConfirm={handleConfirmDelete}
                    name={deleteModal.item.title}
                    source="dimension"
                />
            )}
        </div>
    )
}