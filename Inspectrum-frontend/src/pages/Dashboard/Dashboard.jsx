import { BarChart } from "../../components/BarChart";
import BoxIcon from "/assets/deployed_code.svg?url";
import CableIcon from "/assets/conversion_path.svg?url";
import ApiCallsIcon from "/assets/swap_calls.svg?url";
import { Sidebar } from '../../components/Sidebar';
import { Topbar } from '../../components/Topbar';
import { useNavigate } from "react-router-dom";
import ApisContext from "../../context/ApisContext";
import { useContext, useEffect, useMemo, useState } from "react";
import LoadingSpinner from "../../components/LoadingSpinner";
import { generateLastNDays } from "../../utils/dateUtils";
import { buildChartData } from "../../utils/buildChartData";
import { CheckCircle, XCircle, Clock } from 'lucide-react'

export default function Dashboard() {
    const { allApisChartData, recentCalls, loading } = useContext(ApisContext);
    const [lastNDays, setLastNDays] = useState([]);
    const NDays = 14;
    const navigate = useNavigate();

    useEffect(() => {
        setLastNDays(generateLastNDays(NDays));
    }, []);

    const chartData = useMemo(
        () => buildChartData(lastNDays, allApisChartData),
        [allApisChartData, lastNDays]
    );

    const totalCalls = chartData.reduce((acc, item) => acc + item.apiCalls, 0);

    const handleCreateDimension = () => {
        navigate("/dimensions/create");
    };

    const handleSetupAPI = () => {
        navigate("/aapi/create");
    };

    const getStatusInfo = (status) => {
        if (status === 'SUCCESS') {
            return { icon: CheckCircle, color: "text-black", iconColor: "text-green-600" };
        } else {
            return { icon: XCircle, color: "text-black", iconColor: "text-[#EA335F]" };
        }
    };

    const formatRelativeTime = (timestamp) => {
        const now = new Date();
        const time = new Date(timestamp);
        const diffInSeconds = Math.floor((now - time) / 1000);

        if (diffInSeconds < 60) return "Just now";
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hour${Math.floor(diffInSeconds / 3600) > 1 ? "s" : ""} ago`;
        return `${Math.floor(diffInSeconds / 86400)} day${Math.floor(diffInSeconds / 86400) > 1 ? "s" : ""} ago`;
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="flex min-h-screen bg-[#F5F5F5] overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20 min-w-0">
                <Topbar title="Welcome Back" subtitle="Here's what's new since your last visit" />
                <main className="flex-1 overflow-y-auto">
                    <div className="w-full min-h-screen flex flex-col font-outfit bg-[#F5F5F5]">
                        <div className="flex-1 flex flex-col">
                            <div className="flex flex-col lg:flex-row flex-1 gap-4 sm:gap-6 lg:gap-8 p-3 sm:p-4 md:p-6">
                                {/* Left Content */}
                                <div className="flex-1 flex flex-col gap-4 min-w-0">
                                    {/* Action Cards */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {/* Create Dimension Card */}
                                        <div
                                            className="group h-36 rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden relative bg-[#1F4EF5]"
                                            onClick={handleCreateDimension}
                                        >
                                            <div className="flex h-full p-6">
                                                <div className="flex flex-col justify-between z-10">
                                                    <div>
                                                        <h3 className="text-2xl md:text-3xl font-semibold text-white">Create New</h3>
                                                        <h3 className="text-2xl md:text-3xl font-semibold text-white">Dimension</h3>
                                                    </div>
                                                </div>
                                                <div className="absolute -right-1 -bottom-3 z-0">
                                                    <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white/10 rounded-xl flex items-center justify-center overflow-hidden transition-transform duration-500 rotate-12 group-hover:-rotate-45">
                                                        <img
                                                            src={BoxIcon}
                                                            alt="Create Dimension"
                                                            className="h-16 w-16 sm:h-20 sm:w-20 transition-transform duration-300"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </div>

                                        {/* Set Up API Card */}
                                        <div
                                            className="group h-36 rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden relative bg-[#EA335F]"
                                            onClick={handleSetupAPI}
                                        >
                                            <div className="flex h-full p-6">
                                                <div className="flex flex-col justify-between z-10">
                                                    <div>
                                                        <h3 className="text-2xl md:text-3xl font-semibold text-white">Set Up</h3>
                                                        <h3 className="text-2xl md:text-3xl font-semibold text-white">API</h3>
                                                    </div>
                                                </div>
                                                <div className="absolute -right-1 -bottom-3 z-0">
                                                    <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white/10 rounded-xl flex items-center justify-center overflow-hidden transition-transform duration-500 rotate-12 group-hover:-rotate-45">
                                                        <img
                                                            src={CableIcon}
                                                            alt="Setup API"
                                                            className="h-14 w-14 sm:h-16 sm:w-16 transition-transform duration-300"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </div>
                                    </div>

                                    {/* Stats Cards */}
                                    <div className="w-full rounded-2xl bg-black text-white p-4 md:p-6">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mr-3 md:mr-4">
                                                    <img src={ApiCallsIcon} alt="API Calls" className="h-8 w-8 md:h-10 md:w-10" />
                                                </div>
                                                <div>
                                                    <p className="text-xl sm:text-2xl md:text-3xl font-semibold">{totalCalls}</p>
                                                    <p className="text-xs sm:text-sm md:text-base text-gray-300">Recent API Calls (last {NDays}d)</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* API Calls Chart */}
                                    <div className="w-full rounded-2xl bg-white p-4 md:p-6">
                                        <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-4">API Calls</h3>
                                        <div className="h-56 sm:h-64 md:h-80 lg:h-96">
                                            <BarChart data={chartData} />
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side - Recent Activity */}
                                <div className="w-full md:w-72 lg:w-80 xl:w-96 flex flex-col mt-4 md:mt-0">
                                    <div className="rounded-2xl bg-white p-4 md:p-6 flex-1 shadow-sm">
                                        <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                                            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">Recent Activity</h3>
                                        </div>

                                        <div className="mt-4 space-y-3 overflow-y-auto max-h-[500px] sm:max-h-[600px] md:max-h-[700px] scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent scrollbar-thumb-rounded-full">
                                            {recentCalls?.length > 0 ? (
                                                recentCalls.map((log, index) => {
                                                    const statusInfo = getStatusInfo(log.status);
                                                    return (
                                                        <div
                                                            key={index}
                                                            className="p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                                        >
                                                            <div className="flex items-start gap-3">
                                                                <div className="p-2 rounded-full">
                                                                    <statusInfo.icon className={`h-4 w-4 ${statusInfo.iconColor}`} />
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex items-baseline justify-between">
                                                                        <span
                                                                            className={`text-xs font-medium px-1.5 py-0.5 rounded ${statusInfo.color}`}
                                                                        >
                                                                            {log.status}
                                                                        </span>
                                                                        <div className="flex items-center text-gray-500 text-xs">
                                                                            <Clock className="h-3 w-3 mr-1" />
                                                                            {formatRelativeTime(log.timestamp)}
                                                                        </div>
                                                                    </div>
                                                                    <p className="text-sm font-medium mt-1.5 truncate">{log.endpoint}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })
                                            ) : (
                                                <div className="text-center py-8">
                                                    <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                                                        <Clock className="h-8 w-8 opacity-50" />
                                                    </div>
                                                    <p className="text-gray-500 text-sm">No recent activity</p>
                                                    <p className="text-gray-400 text-xs mt-1">API calls will appear here</p>
                                                </div>
                                            )}
                                        </div>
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
