import { RouterProvider } from 'react-router-dom';
import router from './Routes/Routes/Routes';
import { PomodoroProvider } from './context/PomodoroContext';
import { AuthProvider } from './context/AuthContext';

function App() {
    return (
        <>
            <AuthProvider>
                <PomodoroProvider>
                    <RouterProvider router={router}></RouterProvider>
                </PomodoroProvider>
            </AuthProvider>
        </>
    );
}

export default App;
