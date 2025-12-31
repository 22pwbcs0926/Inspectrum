import { useState } from "react";
import {
    LayoutDashboard,
    Box,
    MessagesSquare,
    Cable,
    Settings,
    // HelpCircle,
    FileText,
    FlaskConical,
    Menu,
    X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "/assets/Logo/Vector.svg";
import { Button } from "../components/Button";

const items = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Dimensions", url: "/dimensions", icon: Box },
    { title: "API Management", url: "/aapi", icon: Cable },
    { title: "ChatGPT Assistant", url: "/assistant", icon: MessagesSquare },
    { title: "Api Docs", url: "/api-docs", icon: FileText },
    { title: "Playground", url: "/playground", icon: FlaskConical }
];

const settingsItems = [
    { title: "Settings", url: "/settings", icon: Settings },
    // { title: "Help", url: "/help", icon: HelpCircle },
];

export function Sidebar() {
    const location = useLocation();
    const pathname = location.pathname;
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Hamburger button - visible only on small screens */}
            <Button
                className="md:hidden fixed top-4 left-4 z-20 p-2 rounded-lg bg-gray-800 text-white"
                onClick={() => setOpen(!open)}
                size='icon'
                color='gray-700'
            >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-screen w-40 bg-[#F5F5F5] flex flex-col justify-between py-6 z-10 transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:w-20`}
            >
                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <img src={logo} alt="Logo" className="w-10 h-10" />
                </div>

                {/* Main nav */}
                <div className="flex flex-col items-center space-y-4">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.url;
                        return (
                            <Link
                                key={item.title}
                                to={item.url}
                                onClick={() => setOpen(false)} // close menu on click (mobile)
                                className={`p-2 rounded-lg transition-colors ${isActive
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-600 hover:bg-gray-200"
                                    }`}
                                title={item.title}
                            >
                                <Icon className="w-5 h-5" />
                            </Link>
                        );
                    })}
                </div>

                {/* Settings */}
                <div className="flex flex-col items-center space-y-4 pt-4">
                    {settingsItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.url;
                        return (
                            <Link
                                key={item.title}
                                to={item.url}
                                onClick={() => setOpen(false)}
                                className={`p-2 rounded-lg transition-colors ${isActive
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-600 hover:bg-gray-200"
                                    }`}
                                title={item.title}
                            >
                                <Icon className="h-5 w-5" />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
