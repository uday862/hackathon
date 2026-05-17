import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, roleRequired }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-fintech-dark text-white">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (roleRequired && user.role !== roleRequired) {
        // If a specific role is required and user doesn't have it, redirect to their respective dashboard
        return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} />;
    }

    return children;
};

export default ProtectedRoute;
