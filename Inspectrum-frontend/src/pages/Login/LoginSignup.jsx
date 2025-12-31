import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Camera, Eye, EyeOff } from 'lucide-react';
import { Button } from '../../components/Button';
import UserContext from '../../context/UserContext';
import Person from '/assets/person.jpeg';
import API from '../../utils/api';

export default function LoginSignup() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [avatarFile, setAvatarFile] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const { setSession, setUserData, fetchSession } = useContext(UserContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAvatarChange = e => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            setError('Only images are allowed!');
            return;
        }
        if (file.size > 1_000_000) {
            setError('Image must be < 1MB');
            return;
        }
        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
        setError('');
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccessMessage(null);

        // Basic validation for required fields
        if (!formData.email) {
            setError("Please enter your email.");
            setLoading(false);
            return;
        }

        if (!formData.password) {
            setError("Please enter your password.");
            setLoading(false);
            return;
        }

        if (!isLogin && !formData.name) {
            setError("Please enter your full name.");
            setLoading(false);
            return;
        }

        if (!isLogin && formData.password.length < 6) {
            setError("Password must be at least 6 characters long.");
            setLoading(false);
            return;
        }

        // Email format validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Please enter a valid email address');
            setLoading(false);
            return;
        }


        try {
            if (isLogin) {
                const res = await API.post(
                    "/auth/login",
                    {
                        email: formData.email,
                        password: formData.password,
                    }
                );

                const sessionData = res.data.session;

                // Set the Session Context and User Data
                setUserData(res.data.user);
                // console.log('User data in Login:', res.data.user);
                setSession(sessionData);

                // Save token to localStorage (so UserContext loads it later)
                localStorage.setItem(
                    'sb-vprlcsdtmylvgyiomqdf-auth-token',
                    JSON.stringify({ access_token: sessionData.access_token })
                );

                // Log for confirmation
                // console.log('Session saved:', sessionData);
                await fetchSession();
                navigate(location.state?.from || '/');

            } else {
                const form = new FormData();
                form.append('name', formData.name);
                form.append('email', formData.email);
                form.append('password', formData.password);
                if (avatarFile) form.append('avatar', avatarFile);

                await API.post(
                    "/auth/signup",
                    form,
                    {
                        headers: {
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );

                setSuccessMessage('Account created — please check your email for verification.');
                setIsLogin(true);
                setFormData({ name: '', email: '', password: '' });
                setAvatarFile(null);
                setAvatarPreview(null);
            }
        } catch (err) {
            const msg = err.response?.data?.error || err.message;
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        if (!formData.email) {
            setError('Please enter your email to reset password');
            return;
        }
        setLoading(true);
        setError(null);

        try {
            await API.post("/auth/forgot-password", { email: formData.email });
            setSuccessMessage(`Password reset link sent to ${formData.email}.`);
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className={`bg-white rounded-xl shadow-xl p-10 w-full max-w-md ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800">{isLogin ? 'Welcome back' : 'Create account'}</h2>
                    <p className="text-gray-500 text-sm">{isLogin ? 'Log in to your account' : 'Get started with your free account'}</p>
                </div>

                {error && <div className="mb-6 text-sm text-red-600 bg-red-100 p-4 rounded-md">{error}</div>}
                {successMessage && <div className="mb-6 text-sm text-green-600 bg-green-100 p-4 rounded-md">{successMessage}</div>}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {!isLogin && (
                        <div className="flex flex-col items-center gap-2">
                            <label className="cursor-pointer relative group">
                                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-blue-400">
                                    <img src={avatarPreview || Person} alt="Avatar preview" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100">
                                        <div className="bg-white bg-opacity-80 px-2 py-1 rounded-full flex items-center gap-1">
                                            <Camera className="w-4 h-4 text-blue-600" />
                                            <span className="text-xs text-blue-600">{avatarPreview ? 'Change' : 'Upload'}</span>
                                        </div>
                                    </div>
                                </div>
                                <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                            </label>
                            {avatarPreview && (
                                <Button type="button" onClick={() => { setAvatarFile(null); setAvatarPreview(null); }} className="text-sm text-red-500">Remove</Button>
                            )}
                        </div>
                    )}

                    {!isLogin && (
                        <div>
                            <label className="block text-sm mb-1">Full Name*</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" placeholder="John Doe" />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm mb-1">Email Address*</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" placeholder="you@example.com" />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Password*</label>
                        <div className="relative">
                            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required minLength="6" className="w-full border rounded-lg px-4 py-2 pr-10" placeholder="Enter strong password" />
                            <Button type="button" color="transparent" onClick={() => setShowPassword(prev => !prev)} className="absolute inset-y-0 right-0 px-3 text-gray-600">
                                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </Button>
                        </div>
                    </div>

                    {isLogin && (
                        <div className="text-right">
                            <Button type="button" className="text-sm text-indigo-500 hover:underline" onClick={handleForgotPassword} disabled={loading}>Forgot Password?</Button>
                        </div>
                    )}

                    <Button type="submit" disabled={loading} color="#1F4EF5" size="lg" className="text-white">
                        {loading ? <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5 mx-auto" /> : isLogin ? 'Sign in' : 'Sign up'}
                    </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <Button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);

                            // Clear all form-related state when switching modes
                            setFormData({ name: "", email: "", password: "" });
                            setAvatarFile(null);
                            setAvatarPreview(null);
                            setError(null);
                            setSuccessMessage(null);
                        }}
                        className="ml-2 text-[#1F4EF5]">
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </Button>
                </div>
            </div>
        </div>
    );
}