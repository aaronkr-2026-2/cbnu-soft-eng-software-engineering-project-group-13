import { useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user, authLoading } = useAuth();
    const location = useLocation();
    const hasNotifiedRef = useRef(false);

    const shouldRedirect = !authLoading && !user;

    useEffect(() => {
        if (shouldRedirect && !hasNotifiedRef.current) {
            hasNotifiedRef.current = true;
            toast('Please sign in first to access Note Taker and Scheduler.', {
                icon: '🔒',
            });
        }

        if (!shouldRedirect) {
            hasNotifiedRef.current = false;
        }
    }, [shouldRedirect]);

    if (authLoading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/signin" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;