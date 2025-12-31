import { useState } from "react"
import { StatusBadge } from "../../../components/StatusBadge"

export default function Security() {
    const [twoFactorAuth, setTwoFactorAuth] = useState(true)

    return (
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-6">
            {/* Two-Factor Authentication Card */}
            <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 md:p-6">
                <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3">
                    Two-Factor Authentication
                </h2>
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        role="switch"
                        aria-checked={twoFactorAuth}
                        className={`peer inline-flex h-5 w-9 sm:h-6 sm:w-11 items-center rounded-full transition-colors ${twoFactorAuth ? "bg-black" : "bg-gray-200"
                            }`}
                        onClick={() => setTwoFactorAuth(!twoFactorAuth)}
                    >
                        <span
                            className={`block h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-white shadow-lg transition-transform ${twoFactorAuth
                                ? "translate-x-4 sm:translate-x-5"
                                : "translate-x-0"
                                }`}
                        />
                        <input
                            type="checkbox"
                            id="two-factor-auth"
                            className="sr-only"
                            checked={twoFactorAuth}
                            onChange={() => setTwoFactorAuth(!twoFactorAuth)}
                        />
                    </button>
                    <label
                        htmlFor="two-factor-auth"
                        className="text-sm md:text-base font-medium cursor-pointer"
                    >
                        Two-Factor Authentication (2FA)
                    </label>
                </div>
            </div>

            {/* Session Management */}
            <div className="bg-[#EAEAEA] rounded-xl shadow-sm p-3 sm:p-4 md:p-6">
                <h2 className="text-base sm:text-lg md:text-xl font-semibold mb-3">
                    Session Management
                </h2>
                <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2">
                    Active Sessions
                </h3>
                <div className="flex items-center justify-between py-2">
                    <span className="text-[#323232] text-sm md:text-base font-medium">
                        Chrome on MacBook
                    </span>
                    <StatusBadge status="Active" />
                </div>
            </div>
        </div>
    )
}
