import { useContext, useState } from "react"
import UserContext from "../../../context/UserContext"

export default function UserInfo() {
    const [emailNotifications, setEmailNotifications] = useState(true)
    const { userData } = useContext(UserContext)

    return (
        <div className="space-y-3 sm:space-y-4 md:space-y-6">
            {/* User Information Card */}
            <div className="bg-[#EAEAEA] rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
                <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3">
                    User Information
                </h2>
                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs sm:text-sm font-medium">
                            Name
                        </label>
                        <p className="h-9 md:h-10 flex items-center w-full rounded-full bg-white px-3 text-sm truncate">
                            {userData?.name || "—"}
                        </p>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs sm:text-sm font-medium">
                            Email
                        </label>
                        <p className="h-9 md:h-10 flex items-center w-full rounded-full bg-white px-3 text-sm truncate">
                            {userData?.email || "—"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
                <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-3">
                    Notification Preferences
                </h3>
                <div className="flex items-center justify-between">
                    <label
                        htmlFor="email-notifications"
                        className="text-sm font-medium cursor-pointer"
                    >
                        Email Notifications
                    </label>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={emailNotifications}
                        className={`peer inline-flex h-6 w-11 items-center rounded-full transition-colors ${emailNotifications ? "bg-black" : "bg-gray-200"
                            }`}
                        onClick={() => setEmailNotifications(!emailNotifications)}
                    >
                        <span
                            className={`block h-5 w-5 rounded-full bg-white shadow-lg transition-transform ${emailNotifications ? "translate-x-5" : "translate-x-0"
                                }`}
                        />
                        <input
                            type="checkbox"
                            id="email-notifications"
                            className="sr-only"
                            checked={emailNotifications}
                            onChange={() => setEmailNotifications(!emailNotifications)}
                        />
                    </button>
                </div>
            </div>
        </div>
    )
}
