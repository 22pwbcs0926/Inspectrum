import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const token = localStorage.getItem(import.meta.env.VITE_AUTH_TOKEN_KEY);
    // console.log(token);
    return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
