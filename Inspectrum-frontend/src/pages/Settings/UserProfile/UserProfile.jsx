import UserInfo from "./UserInfo"
import KeyManagement from "./KeyManagement"

export default function UserProfile() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <UserInfo />
            <KeyManagement />
        </div>
    )
}