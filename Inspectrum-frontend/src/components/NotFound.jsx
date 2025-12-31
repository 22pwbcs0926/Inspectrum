import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "./Button";

export default function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
            <h1 className="text-6xl font-extrabold text-gray-800">404</h1>
            <p className="mt-2 text-lg sm:text-xl text-gray-600 text-center">
                Oops! The page you’re looking for doesn’t exist or has been moved.
            </p>
            <Button
                onClick={() => navigate("/")}
                color="#1F4EF5"
                size="default"
                className="mt-6 flex items-center gap-2 text-white"
            >
                <Home size={18} />
                Go Home
            </Button>
        </div>
    );
}
