import { createBrowserRouter } from 'react-router-dom';
import Main from '../../layout/Main';
import Schedule from '../../components/Pages/Schedule/Schedule';
import NoteTaking from '../../components/Pages/NoteTaking/NoteTaking';
import Pomodoro from '../../components/Pages/Pomodoro/Pomodoro';
import AuthPage from '../../components/Pages/AuthPage/AuthPage';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Main />,
        children: [
            {
                path: '/',
                element: <Pomodoro />,
            },
            {
                path: '/note',
                element: (
                    <ProtectedRoute>
                        <NoteTaking />
                    </ProtectedRoute>),
            },
            {
                path: '/schedule',
                element: (
                    <ProtectedRoute>
                        <Schedule />
                    </ProtectedRoute>
                ),
            },
            {
                path: '/signin',
                element: <AuthPage initialMode="signin" />,
            },
            {
                path: '/signup',
                element: <AuthPage initialMode="signup" />,
            }

        ],
    },
]);

export default router;
