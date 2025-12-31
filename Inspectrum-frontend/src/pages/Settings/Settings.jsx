import { useState } from "react"
import { Sidebar } from "../../components/Sidebar"
import { Topbar } from "../../components/Topbar"
import { Button } from "../../components/Button"
import UserProfile from "./UserProfile/UserProfile"
import Security from "./Security/Security"

export default function Settings() {
    const [activeTab, setActiveTab] = useState("userProfile")

    return (
        <div className="flex min-h-screen w-full bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title="Settings" subtitle="Manage your profile and security" />
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <div className="flex flex-col items-center space-y-6">
                        <div className="w-full max-w-md px-2 sm:px-0">
                            <div className="flex rounded-full bg-gray-200 p-1 shadow-inner w-full">
                                <Button
                                    color={activeTab === "userProfile" ? "black" : "transparent"}
                                    onClick={() => setActiveTab("userProfile")}
                                    className={`flex-1 text-sm font-medium ${activeTab === "userProfile"
                                        ? "text-white"
                                        : "text-gray-700 hover:bg-gray-300"
                                        }`}
                                >
                                    User Profile
                                </Button>
                                <Button
                                    color={activeTab === "securitySettings" ? "black" : "transparent"}
                                    onClick={() => setActiveTab("securitySettings")}
                                    className={`flex-1 text-sm font-medium ${activeTab === "securitySettings"
                                        ? "text-white"
                                        : "text-gray-700 hover:bg-gray-300"
                                        }`}
                                >
                                    Security
                                </Button>
                            </div>
                        </div>

                        <div className="w-full max-w-4xl px-2 sm:px-0">
                            {activeTab === "userProfile" ? <UserProfile /> : <Security />}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}