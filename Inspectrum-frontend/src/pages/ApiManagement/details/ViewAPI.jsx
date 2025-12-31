import { useContext, useMemo, useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { ArrowRight, Copy, X, Check } from "lucide-react"
import MS from "/assets/ms.svg?url"
import Exclamation from "/assets/exclamation.svg?url"
import TotalCalls from "/assets/totalCalls.svg?url"
import { Button } from "../../../components/Button"
import { StatusBadge } from "../../../components/StatusBadge"
import { BarChart } from "../../../components/BarChart"
import { FallbackMessage } from "../../../components/FallbackMessage"
import LoadingSpinner from "../../../components/LoadingSpinner"
import { Sidebar } from "../../../components/Sidebar"
import { Topbar } from "../../../components/Topbar"
import ApisContext from "../../../context/ApisContext"
import { generateLastNDays } from "../../../utils/dateUtils";
import { buildChartData } from "../../../utils/buildChartData"

export default function ViewAPI() {
    const { id } = useParams();
    const { apis, loading, formatDimensionName } = useContext(ApisContext);
    const [modalOpen, setModalOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [lastNDays, setLastNDays] = useState([]);

    const api = useMemo(() => apis.find((a) => a.id === id) || null, [apis, id]);

    useEffect(() => {
        // Generate the last 14 days on component mount
        setLastNDays(generateLastNDays(14));
    }, []);

    // Always calculate chartData, even if api is null
    const chartData = useMemo(
        () => buildChartData(lastNDays, api?.apiCallsChartData),
        [api, lastNDays]
    );

    if (loading) return <LoadingSpinner />;

    if (!api) {
        return (
            <FallbackMessage
                title="API Not Found"
                subtitle="The API you're trying to view doesn't exist or may have been removed."
                buttonText="Return to APIs"
                icon="warning"
                showSidebar
                pageTitle="Api Management"
            />
        );
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(api.api_url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1000);
    };

    // console.log('lastNDays', lastNDays);
    // console.log('chartData', chartData);

    return (
        <div className="flex min-h-screen w-full bg-[#F5F5F5] overflow-x-hidden">
            <Sidebar />

            <div className="flex-1 flex flex-col ml-16 lg:ml-20">
                <Topbar title="Api Management" name="Jhon" showBackButton />

                <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
                        <div className="flex items-center gap-4 flex-wrap">
                            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 break-words">
                                {api.name}
                            </h1>
                            {api.status ? (
                                <StatusBadge status={api.status} />
                            ) : (
                                <span className="px-3 py-1 rounded-full text-xs bg-gray-200 text-gray-600">
                                    NA
                                </span>
                            )}
                        </div>

                        {/* API URL button */}
                        {api.api_url && (
                            <Button
                                color="#3b82f6"
                                onClick={() => setModalOpen(true)}
                                className="text-white hover:!bg-blue-600 w-full sm:w-auto"
                            >
                                View API URL
                            </Button>
                        )}
                    </div>

                    {/* Main Grid — mobile-first; becomes 5 columns on md */}
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        {/* Left column: spans 2 cols on md; uses md height but auto on small screens */}
                        <div className="md:col-span-2 flex flex-col gap-6 md:h-[600px]">
                            {/* Response Format (auto height on small screens) */}
                            <div className="bg-white rounded-2xl p-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    Response Format
                                </h2>
                                <p className="text-[#A2A2A2]">{api.responseFormat || "JSON"}</p>
                            </div>

                            {/* Associated Dimensions — fills remaining height on md, scrolls if needed */}
                            <div className="bg-[#2563eb] rounded-2xl p-6 text-white flex-1 overflow-y-auto">
                                <h2 className="text-lg font-semibold mb-3">
                                    Associated Dimensions & Proximity Thresholds
                                </h2>
                                <div className="space-y-2">
                                    {api.dimensions?.length ? (
                                        api.dimensions.map((dim, idx) => (
                                            <div
                                                key={`${dim}-${idx}`}
                                                className="flex items-center justify-between py-1"
                                            >
                                                <p className="text-sm truncate">{formatDimensionName(dim)}</p>
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-medium">0.91</p>
                                                    <ArrowRight className="w-4 h-4" />
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-sm">NA</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right column: spans 3 cols on md */}
                        <div className="md:col-span-3 flex flex-col gap-6 md:h-[600px]">
                            {/* Stats: stack on xs, become 3-in-row on sm+ */}
                            <div className="bg-black rounded-2xl p-6 text-white grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <MetricBox icon={TotalCalls} value={api.totalCalls} label="Total Calls" />
                                <MetricBox icon={MS} value={api.avgResponseTime} label="Avg. Response Time (ms)" />
                                <MetricBox icon={Exclamation} value={api.errorsLast7Days} label="Errors (last 7 days)" />
                            </div>

                            {/* API Calls: fills remaining space */}
                            <div className="bg-white rounded-2xl p-6 border border-gray-200 flex-1 flex flex-col overflow-hidden">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4">API Calls</h2>
                                <div className="flex-1">
                                    {chartData.length > 0 ? (
                                        <BarChart data={chartData} responsive />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl">-</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white rounded-xl p-6 w-full max-w-md space-y-4 shadow-lg relative">
                        <Button
                            size="icon"
                            color="#E5E7EB"
                            onClick={() => setModalOpen(false)}
                            className="absolute top-3 right-3 flex items-center justify-center"
                        >
                            <X className="w-5 h-5 text-gray-600" />
                        </Button>

                        <h3 className="text-lg font-semibold">API URL</h3>
                        <p className="break-all text-gray-800">{api.api_url}</p>

                        <div className="flex justify-end items-center gap-2">
                            <Button
                                size="icon"
                                color="#E5E7EB"
                                onClick={copyToClipboard}
                                className="flex items-center justify-center"
                            >
                                {copied ? (
                                    <Check className="w-5 h-5 text-gray-600" />
                                ) : (
                                    <Copy className="w-5 h-5 text-gray-600" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* MetricBox kept as you had it */
function MetricBox({ icon, value, label }) {
    return (
        <div className="flex flex-col items-center justify-center">
            <div className="flex items-center gap-2">
                <img src={icon} alt={label} className="w-6 h-6" />
                <span className="text-2xl font-bold">{value ?? "NA"}</span>
            </div>
            <span className="text-sm text-gray-300 mt-1">{label}</span>
        </div>
    );
}