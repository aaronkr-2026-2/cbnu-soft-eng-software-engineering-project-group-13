/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Main from '../../layout/Main';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute';

const Pomodoro = lazy(() => import('../../components/Pages/Pomodoro/Pomodoro'));
const NoteTaking = lazy(() => import('../../components/Pages/NoteTaking/NoteTaking'));
const Schedule = lazy(() => import('../../components/Pages/Schedule/Schedule'));
const AuthPage = lazy(() => import('../../components/Pages/AuthPage/AuthPage'));

const RouteFallback = () => (
    <div className="min-h-[60vh] flex items-center justify-center text-sm opacity-70">
        Loading module...
    </div>
);

const withSuspense = (Component) => (
    <Suspense fallback={<RouteFallback />}>
        <Component />
    </Suspense>
);

const router = createBrowserRouter([
    {
        path: '/',
        element: <Main />,
        children: [
            {
                path: '/',
                element: withSuspense(Pomodoro),
            },
            {
                path: '/note',
                element: (
                    <ProtectedRoute>
                        {withSuspense(NoteTaking)}
                    </ProtectedRoute>
                ),
            },
            {
                path: '/schedule',
                element: (
                    <ProtectedRoute>
                        {withSuspense(Schedule)}
                    </ProtectedRoute>
                ),
            },
            {
                path: '/signin',
                element: withSuspense(AuthPage),
            },
            {
                path: '/signup',
                element: withSuspense(AuthPage),
            },
        ],
    },
]);

export default router;