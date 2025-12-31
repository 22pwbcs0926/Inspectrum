import { useState, useRef, useEffect, useContext } from "react";
import { Button } from "./Button";
// import searchIcon from "/assets/search.svg?url";
// import { NotificationBell } from "./Notification";
import { ArrowLeftIcon, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";
import API from "../utils/api";
import dummyAvatar from "/assets/dummyDp.png?url";

export function Topbar(props) {
    // const [isSearchOpen, setIsSearchOpen] = useState(false);
    // const [searchQuery, setSearchQuery] = useState("");
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const { setSession, setUserData, userData } = useContext(UserContext);

    // const handleSearchToggle = () => {
    //     setIsSearchOpen(!isSearchOpen);
    //     if (isSearchOpen) setSearchQuery("");
    // };

    const handleProfileClick = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const handleLogout = async () => {
        const token = JSON.parse(
            localStorage.getItem("sb-vprlcsdtmylvgyiomqdf-auth-token")
        )?.access_token;

        try {
            await API.post(
                "/auth/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        } catch (err) {
            console.error("Logout error:", err.response?.data?.error || err.message);
        }

        // Clear session client-side
        localStorage.removeItem("sb-vprlcsdtmylvgyiomqdf-auth-token");
        setSession(null);
        setUserData(null);
        navigate("/login");
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsProfileDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <header className="w-full bg-[#F5F5F5] px-3 sm:px-6 py-2">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                {/* Left side - Title */}
                <div className="flex items-center gap-2 min-w-0 flex-1">
                    {/* Back Button */}
                    {props.showBackButton && (
                        <Button
                            size="icon"
                            color="#E5E7EB"
                            className="p-2 rounded-full flex-shrink-0"
                            onClick={() => navigate(-1)}
                        >
                            <ArrowLeftIcon className="w-4 h-4" />
                        </Button>
                    )}
                    <div className="overflow-hidden">
                        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-900 truncate">
                            {props.title}
                            {location.pathname === "/" && userData?.name && (
                                <span className="hidden sm:inline">
                                    , {userData.name}!
                                </span>
                            )}
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500 truncate">
                            {props.subtitle}
                        </p>
                    </div>
                </div>

                {/* Right side - Controls */}
                <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                    {/* Search (commented, left intact) */}
                    {/* <div className="flex items-center">
                        {isSearchOpen && (
                            <form
                                onSubmit={(e) => e.preventDefault()}
                                className="mr-2 hidden sm:block"
                            >
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search..."
                                    className="w-32 sm:w-48 md:w-64 px-3 py-2 border border-gray-100 rounded-md bg-white text-base"
                                    autoFocus
                                />
                            </form>
                        )}
                        <Button size="icon" onClick={handleSearchToggle}>
                            <img
                                src={searchIcon}
                                alt="Search"
                                className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500"
                            />
                        </Button>
                    </div> */}

                    {/* Docs button */}
                    <div className="flex items-center">
                        <Button
                            onClick={() => navigate("/documentations")}
                            color="#1F2937"
                            className="text-xs sm:text-sm md:text-base text-white px-2 sm:px-3"
                        >
                            Docs
                        </Button>
                    </div>

                    {/* Avatar */}
                    <div className="relative" ref={dropdownRef}>
                        <div
                            className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white flex items-center justify-center overflow-hidden cursor-pointer"
                            onClick={handleProfileClick}
                        >
                            <img
                                src={userData?.avatar_url || dummyAvatar}
                                alt="User avatar"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Dropdown */}
                        {isProfileDropdownOpen && (
                            <div className="absolute right-0 mt-2 w-40 sm:w-48 bg-white rounded-md shadow-lg py-1 z-50">
                                <div className="px-4 py-2 text-sm text-gray-700 border-b">
                                    <div className="font-medium">
                                        {userData?.name.split(" ")[0]}
                                    </div>
                                    <div className="text-gray-500 truncate text-xs sm:text-sm">
                                        {userData?.email}
                                    </div>
                                </div>
                                <Button
                                    onClick={handleLogout}
                                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Logout
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile search input (commented, left intact) */}
            {/* {isSearchOpen && (
                <div className="sm:hidden mt-2">
                    <form onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search dimensions, APIs..."
                            className="w-full px-3 py-2 border border-gray-100 rounded-md bg-white text-base"
                            autoFocus
                        />
                    </form>
                </div>
            )} */}
        </header>
    );
}
