import { RouterProvider } from 'react-router-dom';
import router from './Routes/Routes/Routes';
import { PomodoroProvider } from './context/PomodoroContext';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

function App() {
    return (
        <>
            <AuthProvider>
                <PomodoroProvider>
                    <Toaster
                        position="top-center"
                        toastOptions={{
                            duration: 3500,
                        }}
                    />
                    <RouterProvider router={router}></RouterProvider>
                </PomodoroProvider>
            </AuthProvider>
        </>
    );
}

export default App;
