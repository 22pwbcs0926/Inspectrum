import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/api";
import { Button } from "../../components/Button";

export function ResetPassword() {
    const navigate = useNavigate();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const hash = window.location.hash;
        if (!hash) return;

        const params = new URLSearchParams(hash.substring(1));
        const access_token = params.get("access_token");

        if (access_token) {
            localStorage.setItem("access_token", access_token);
            window.history.replaceState(null, null, window.location.pathname);
        }
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        // Basic validations
        if (!password) {
            setError("Please enter your new password.");
            return;
        }

        if (!confirmPassword) {
            setError("Please confirm your password.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        const token = localStorage.getItem("access_token");
        if (!token) {
            setError("Missing access token. Please reopen the reset link.");
            return;
        }

        setLoading(true);

        try {
            await API.post(
                "/auth/reset-password",
                { password },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setSuccess(true);
            setTimeout(() => navigate("/login"), 3000);
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white shadow-lg rounded-xl p-8">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Reset Your Password
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <input
                        type="password"
                        placeholder="New password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <input
                        type="password"
                        placeholder="Confirm new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <Button
                        type="submit"
                        disabled={loading}
                        size="lg"
                        color="#2563eb" // Tailwind's blue-600
                        className="w-full text-white hover:bg-blue-700"
                    >
                        {loading ? "Resetting..." : "Reset Password"}
                    </Button>
                </form>

                {error && (
                    <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
                )}

                {success && (
                    <p className="text-green-600 text-sm mt-4 text-center">
                        Password reset successfully! Redirecting to login...
                    </p>
                )}
            </div>
        </div>
    );
}
