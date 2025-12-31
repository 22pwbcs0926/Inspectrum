import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Sidebar } from "../../components/Sidebar";
import { Topbar } from "../../components/Topbar";
import { TableView } from "../../components/TableView";
import { GridView } from "../../components/GridView";
import { TableHeader } from "../../components/TableHeader";
import { ConfirmationModal } from "../../components/ConfirmationModal";

import ApisContext from "../../context/ApisContext";
import UserContext from "../../context/UserContext";
import toast from "react-hot-toast";
import API from "../../utils/api";
import DimensionsContext from "../../context/DimensionsContext";

export default function ApiManagement() {
    const { apis, refreshApis } = useContext(ApisContext);
    const { token } = useContext(UserContext);
    const { dimensions } = useContext(DimensionsContext);

    const [searchValue, setSearchValue] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [viewMode, setViewMode] = useState("table");
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, item: null });

    const navigate = useNavigate();

    useEffect(() => {
        setFilteredData(apis);
    }, [apis]);

    const handleSearch = (value) => {
        setSearchValue(value);

        if (!value.trim()) {
            setFilteredData(apis);
            return;
        }

        const lower = value.toLowerCase();
        setFilteredData(
            apis.filter(
                (item) =>
                    item.name?.toLowerCase().includes(lower) ||
                    item.dimensions?.join(", ").toLowerCase().includes(lower) ||
                    item.api_url?.toLowerCase().includes(lower) ||
                    "active".includes(lower) // status placeholder
            )
        );
    };

    const handleView = (id) => navigate(`/aapi/details/${id}`);
    const handleEdit = (id) => navigate(`/aapi/edit/${id}`);
    const handleCreateNew = () => navigate("/aapi/create");

    const handleDelete = (idOrItem) => {
        const item =
            typeof idOrItem === "string"
                ? apis.find((api) => api.id === idOrItem)
                : idOrItem;

        if (!item) {
            console.error("Item not found:", idOrItem);
            toast.error("Item not found");
            return;
        }

        setDeleteModal({ isOpen: true, item });
    };

    const handleConfirmDelete = async () => {
        if (!deleteModal.item || !token) return;

        const toastId = toast.loading(`Deleting API "${deleteModal.item.name}"...`);

        try {
            setDeleteModal({ isOpen: false, item: null });

            const response = await API.delete(
                `/user-apis/delete/${deleteModal.item.id}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            if (!response.data.success) {
                toast.error(response.data.message || `Failed to delete API "${deleteModal.item.name}".`, {
                    id: toastId,
                });
                return;
            }

            toast.success(`API "${deleteModal.item.name}" deleted successfully.`, {
                id: toastId,
            });
            await refreshApis();
        } catch (error) {
            console.error("Error deleting API:", error);
            toast.error(`An unexpected error occurred while deleting API "${deleteModal.item.name}".`, {
                id: toastId,
            });
        }
    };

    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title="API Management" subtitle="" name="Jhon" />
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
                            buttonName="Create New API"
                            disabled={dimensions.length === 0} // disable if no dimensions
                        />

                        {viewMode === "table" ? (
                            <TableView
                                data={filteredData}
                                onView={handleView}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                source="api"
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
                    name={deleteModal.item.name}
                    source="api"
                />
            )}
        </div>
    );
}