import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, authLoading, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/signin');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const getInitials = (currentUser) => {
        if (currentUser?.displayName) {
            return currentUser.displayName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase())
                .join('');
        }
        if (currentUser?.email) {
            return currentUser.email[0].toUpperCase();
        }
        return 'U';
    };

    const navLinks = (
        <>
            <li className="font-bold hover:text-green-400">
                <Link to="/">Pomodoro Timer</Link>
            </li>
            <li className="font-bold hover:text-green-400">
                <Link to="/note">Note Taker</Link>
            </li>
            <li className="font-bold hover:text-green-400">
                <Link to="/schedule">Scheduler</Link>
            </li>
        </>
    );

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm px-2 sm:px-4">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg
                                aria-label="Menu"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-20 mt-3 w-52 p-2 shadow border border-base-300"
                        >
                            {navLinks}
                        </ul>
                    </div>
                    <Link to="/" className="btn btn-ghost text-xl sm:text-2xl font-bold">
                        Pomodoro NoteTaker
                    </Link>
                </div>

                <div className="navbar-end gap-2">
                    <ul className="menu menu-horizontal px-1 hidden lg:flex">{navLinks}</ul>

                    {authLoading ? (
                        <span className="loading loading-spinner loading-sm mx-2" />
                    ) : user ? (
                        <div className="dropdown dropdown-end">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost btn-circle avatar online"
                                title={user.displayName || user.email || 'Account'}
                            >
                                {user.photoURL ? (
                                    <div className="w-10 rounded-full ring ring-primary/40 ring-offset-base-100 ring-offset-1">
                                        <img
                                            src={user.photoURL}
                                            alt={user.displayName || 'User avatar'}
                                            referrerPolicy="no-referrer"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold text-sm">
                                        {getInitials(user) || <UserIcon className="w-5 h-5" />}
                                    </div>
                                )}
                            </div>

                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-20 mt-3 w-60 p-3 shadow-lg border border-base-300"
                            >
                                <li className="menu-title px-2 py-1 border-b border-base-200 mb-1">
                                    <span className="text-sm font-bold text-base-content truncate">
                                        {user.displayName || 'User'}
                                    </span>
                                    {user.email && (
                                        <span className="text-xs font-normal text-base-content/60 truncate">
                                            {user.email}
                                        </span>
                                    )}
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="text-error hover:bg-error/10 font-semibold flex items-center gap-2 mt-1"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                </li>
                            </ul>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <Link to="/signup" className="btn btn-primary btn-sm font-semibold">
                                Sign In
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;