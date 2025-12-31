import { ArrowLeft } from "lucide-react";
import { Button } from "../../../components/Button";
import { StatusBadge } from "../../../components/StatusBadge";
import { useNavigate, useParams } from "react-router-dom";
import { Sidebar } from "../../../components/Sidebar";
import { Topbar } from "../../../components/Topbar";
import { FallbackMessage } from "../../../components/FallbackMessage";
import { useContext } from "react";
import DimensionsContext from "../../../context/DimensionsContext";

export default function DetailView() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { dimensions } = useContext(DimensionsContext);

    // Find matching dimension
    const dimension = dimensions.find((d) => d.id === id);

    if (!dimension) {
        return (
            <FallbackMessage
                title="Dimension Not Found"
                subtitle="The dimension you're trying to view doesn't exist or may have been removed."
                buttonText="Return to Dimensions"
                icon="warning"
                showSidebar={true}
                pageTitle="Dimensions Management"
            />
        );
    }

    // Parse scales if they are stored as strings in DB
    const parsedScales = dimension.scales?.map((s) => {
        try {
            return typeof s === "string" ? JSON.parse(s) : s;
        } catch {
            return null;
        }
    }) || [];

    const handleDelete = () => {
        console.log("Delete item:", id);
    };

    const handleEdit = () => {
        navigate(`/dimensions/edit/${id}`);
    };

    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title="Dimensions Management" subtitle="" name="Jhon" showBackButton={true} />
                <main className="flex-1 overflow-y-auto">
                    <div className="min-h-[calc(100vh-64px)] p-4 sm:p-6">
                        <div className="container mx-auto">
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between mb-6 sm:mb-8">
                                <div className="flex items-center gap-3">
                                    <h1 className="text-xl sm:text-2xl text-gray-900">
                                        {dimension.title || "Not available yet"}
                                    </h1>
                                    <StatusBadge status="Active" />
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <Button
                                        color="#EA3424"
                                        onClick={handleDelete}
                                        className="text-white hover:!bg-red-600 text-sm sm:text-base"
                                        size="sm"
                                    >
                                        Delete
                                    </Button>
                                    <Button
                                        color="#1F4EF5"
                                        onClick={handleEdit}
                                        className="text-white hover:!bg-blue-600 text-sm sm:text-base"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>
                                </div>
                            </div>

                            {/* Main Content */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                                {/* Left Side (Description + APIs) */}
                                <div className="md:col-span-2 flex flex-col gap-4 sm:gap-6">
                                    {/* Description */}
                                    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm flex-1">
                                        <h2 className="text-lg font-semibold text-gray-900 mb-3 sm:mb-4">Description</h2>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {dimension.description || "Not available yet"}
                                        </p>
                                    </div>

                                    {/* Associated APIs */}
                                    <div className="bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl p-4 sm:p-6 shadow-sm flex-1">
                                        <h2 className="text-lg font-semibold text-white py-2 sm:py-3 border-b border-white/20">
                                            Associated APIs
                                        </h2>
                                        <div className="space-y-2 sm:space-y-3">
                                            {dimension.associatedApis?.length > 0 ? (
                                                dimension.associatedApis.map((api, index) => (
                                                    <div
                                                        key={api.id || index}
                                                        className="flex items-center py-2 sm:py-3 justify-between text-white border-b border-white/20"
                                                    >
                                                        <span className="text-xs sm:text-sm">{api.name || api.id}</span>
                                                        <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 rotate-180" />
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="text-white text-sm py-2">Not available yet</div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side (Scales Spectrum) */}
                                <div className="md:col-span-1">
                                    <div className="bg-black rounded-2xl p-4 sm:p-6 shadow-sm h-full flex flex-col">
                                        <h2 className="text-lg font-semibold text-white mb-4 sm:mb-6">Scale Spectrum</h2>

                                        {parsedScales.length > 0 ? (
                                            <div className="flex flex-col sm:flex-row flex-1">
                                                {/* Spectrum Bar */}
                                                <div className="hidden sm:block relative mr-3">
                                                    <div
                                                        className="w-2 bg-gradient-to-t from-red-500 via-yellow-500 to-green-500 rounded-full"
                                                        style={{
                                                            height: `${parsedScales.length * 80}px`, // 80px per scale (adjust as needed)
                                                        }}
                                                    ></div>
                                                </div>

                                                {/* Scale Items */}
                                                <div className="space-y-4 sm:space-y-8 flex flex-col justify-between">
                                                    {[...parsedScales].reverse().map((item, index) => (
                                                        <div key={index} className="flex items-start gap-2 sm:gap-3">
                                                            <div>
                                                                <div className="text-white font-medium text-sm">
                                                                    {item?.label || `Scale ${parsedScales.length - index}`}:
                                                                    {" "}
                                                                    {item?.scale_value || "N/A"}
                                                                </div>
                                                                {/* <div className="text-gray-300 text-xs sm:text-sm">
                                                                    {item?.examples?.[0]
                                                                        ? `"${item.examples[0]}"`
                                                                        : "Not available yet"}
                                                                </div> */}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                            </div>
                                        ) : (
                                            <div className="text-gray-300 text-sm">Not available yet</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );

}
