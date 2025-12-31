import { ArrowLeft } from "lucide-react";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function FallbackMessage({
    title = "Title Not Found",
    subtitle = "Subtitle Not Found",
    buttonText = "Return to Previous Page",
    icon = "info",
    showSidebar = true,
    pageTitle = "Dimensions Management",
}) {
    const navigate = useNavigate();

    const iconConfig = {
        warning: {
            iconBg: "bg-red-100",
            iconColor: "text-red-600",
            svgPath: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        },
        info: {
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
            svgPath: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        },
        error: {
            iconBg: "bg-yellow-100",
            iconColor: "text-yellow-600",
            svgPath: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
        },
    };

    const { iconBg, iconColor, svgPath } = iconConfig[icon] || iconConfig.warning;

    const content = (
        <div className="text-center bg-white rounded-xl p-8 shadow-lg max-w-md w-full">
            <div className={`mx-auto flex items-center justify-center h-12 w-12 rounded-full ${iconBg} mb-4`}>
                <svg
                    className={`h-6 w-6 ${iconColor}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={svgPath}
                    />
                </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-3">{title}</h1>
            <p className="text-gray-600 mb-6">{subtitle}</p>
            <Button
                onClick={() => navigate(-1)}
                color="#1F4EF5"
                className="text-white font-medium py-2 px-4 rounded-md shadow-sm"
            >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {buttonText}
            </Button>
        </div>
    );

    return showSidebar ? (
        <div className="flex min-h-screen min-w-[500px] bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title={pageTitle} subtitle="" name="Jhon" />
                <main className="flex-1 overflow-y-auto p-4 flex items-center justify-center">
                    {content}
                </main>
            </div>
        </div>
    ) : (
        <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5] p-4">
            {content}
        </div>
    );
}