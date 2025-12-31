import { useState, useRef, useEffect } from "react"
import { Button } from "./Button"
import notificationBell from "/assets/notifications.svg"

const notificationData = [
    {
        id: 1,
        title: "API Created Successfully!",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sem leo, auctor eget elit porttitor, volutpat consequat turpis.",
        timestamp: "2h ago",
        isRead: false,
    },
    {
        id: 2,
        title: "API Created Successfully!",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sem leo, auctor eget elit porttitor, volutpat consequat turpis.",
        timestamp: "2h ago",
        isRead: true,
    },
    {
        id: 3,
        title: "API Created Successfully!",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sem leo, auctor eget elit porttitor, volutpat consequat turpis.",
        timestamp: "2h ago",
        isRead: true,
    },
    {
        id: 4,
        title: "API Created Successfully!",
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sem leo, auctor eget elit porttitor, volutpat consequat turpis.",
        timestamp: "2h ago",
        isRead: true,
    },
]

export function NotificationBell() {
    const [isOpen, setIsOpen] = useState(false)
    const [notifications, setNotifications] = useState(notificationData)
    const dropdownRef = useRef(null)
    const buttonRef = useRef(null)

    const unreadCount = notifications.filter((n) => !n.isRead).length

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                buttonRef.current &&
                !buttonRef.current.contains(event.target)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const handleNotificationClick = (id) => {
        setNotifications((prev) =>
            prev.map((notification) => (notification.id === id ? { ...notification, isRead: true } : notification)),
        )
    }

    const markAllAsRead = () => {
        setNotifications((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
    }

    return (
        <div className="relative">
            {/* Notification Bell Button */}
            <Button
                ref={buttonRef}
                size="icon"
                color="white"
                className="flex-shrink-0 relative !text-gray-500 border border-gray-300"
                onClick={() => setIsOpen(!isOpen)}
                title="Notifications"
            >
                <img src={notificationBell} alt="Notifications" className="h-4 w-4 sm:h-5 sm:w-5" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                        {unreadCount}
                    </span>
                )}
            </Button>

            {/* Notification Dropdown */}
            {isOpen && (
                <div
                    ref={dropdownRef}
                    className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gray-200">
                        <div className="flex items-center gap-2">
                            <h3 className="font-medium text-gray-900">Notifications</h3>
                            {unreadCount > 0 && (
                                <span className="bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                    {unreadCount}
                                </span>
                            )}
                        </div>
                        {unreadCount > 0 && (
                            <Button onClick={markAllAsRead} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                Mark all as read
                            </Button>
                        )}
                    </div>

                    {/* Notifications List */}
                    <div className="max-h-80 overflow-y-auto scrollbar-hide">
                        {notifications.length === 0 ? (
                            <div className="p-4 text-center text-gray-500">
                                <p>No notifications</p>
                            </div>
                        ) : (
                            notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    onClick={() => handleNotificationClick(notification.id)}
                                    className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors ${!notification.isRead ? "bg-blue-50" : ""
                                        }`}
                                >
                                    <div className="flex items-start gap-3">
                                        {/* Unread indicator */}
                                        <div className="flex-shrink-0 mt-2">
                                            {!notification.isRead && <div className="w-2 h-2 bg-gray-900 rounded-full"></div>}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-gray-900 text-sm mb-1">{notification.title}</h4>
                                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{notification.description}</p>
                                            <p className="text-xs text-gray-400">{notification.timestamp}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {/* {notifications.length > 0 && (
                        <div className="p-3 border-t border-gray-200 bg-gray-50">
                            <Button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium">
                                View all notifications
                            </Button>
                        </div>
                    )} */}
                </div>
            )}
        </div>
    )
}
