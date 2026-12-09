import { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Sparkles, BadgeCheck, ClockFading } from 'lucide-react';

const AuthPage = ({
    initialMode = 'signin', // 'signin' | 'signup'
    onEmailSignIn,
    onEmailSignUp,
    onGoogleAuth,
    onResetPassword,
}) => {
    const [mode, setMode] = useState(initialMode); // 'signin' | 'signup'
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [infoMessage, setInfoMessage] = useState('');

    const isSignUp = mode === 'signup';

    const resetFeedback = () => {
        setErrorMessage('');
        setInfoMessage('');
    };

    const handleSwitchMode = (nextMode) => {
        setMode(nextMode);
        resetFeedback();
        setPassword('');
        setConfirmPassword('');
    };

    const validateForm = () => {
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            return 'Please enter your email address.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return 'Please enter a valid email address.';
        }
        if (!password || password.length < 6) {
            return 'Password must be at least 6 characters long.';
        }
        if (isSignUp) {
            if (!name.trim()) {
                return 'Please enter your display name.';
            }
            if (password !== confirmPassword) {
                return 'Passwords do not match.';
            }
        }
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        resetFeedback();

        const validationError = validateForm();
        if (validationError) {
            setErrorMessage(validationError);
            return;
        }

        setIsSubmitting(true);
        try {
            if (isSignUp) {
                if (onEmailSignUp) {
                    await onEmailSignUp({
                        name: name.trim(),
                        email: email.trim(),
                        password,
                    });
                } else {
                    // Replace with Firebase: createUserWithEmailAndPassword + updateProfile
                    setInfoMessage('Account created! Connect Firebase createUserWithEmailAndPassword here.');
                }
            } else {
                if (onEmailSignIn) {
                    await onEmailSignIn({
                        email: email.trim(),
                        password,
                    });
                } else {
                    // Replace with Firebase: signInWithEmailAndPassword
                    setInfoMessage('Signed in! Connect Firebase signInWithEmailAndPassword here.');
                }
            }
        } catch (error) {
            setErrorMessage(error?.message || 'Authentication failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoogleClick = async () => {
        resetFeedback();
        setIsGoogleLoading(true);
        try {
            if (onGoogleAuth) {
                await onGoogleAuth(mode);
            } else {
                // Replace with Firebase: signInWithPopup(auth, googleProvider)
                setInfoMessage('Google auth triggered! Connect Firebase GoogleAuthProvider here.');
            }
        } catch (error) {
            setErrorMessage(error?.message || 'Google sign-in failed. Please try again.');
        } finally {
            setIsGoogleLoading(false);
        }
    };

    const handleForgotPassword = async () => {
        resetFeedback();
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            setErrorMessage('Enter your email above first so we can send a reset link.');
            return;
        }
        try {
            if (onResetPassword) {
                await onResetPassword(trimmedEmail);
            }
            setInfoMessage(`Password reset instructions sent to ${trimmedEmail}.`);
        } catch (error) {
            setErrorMessage(error?.message || 'Could not send password reset email.');
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center p-4">
            <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300">
                <div className="card-body p-6 sm:p-8">
                    {/* Top Brand / Header */}
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <span className="p-2 rounded-xl bg-primary/10 text-primary">
                                <ClockFading className="w-5 h-5" />
                            </span>
                            <span className="text-xl font-bold tracking-wide">Pomodoro NoteTaker</span>
                        </div>
                        <span className="badge badge-primary badge-outline text-xs font-medium uppercase tracking-wider">
                            {isSignUp ? 'Sign Up' : 'Sign In'}
                        </span>
                    </div>

                    <p className="text-sm text-base-content/70 mb-5">
                        {isSignUp
                            ? 'Create an account to sync your focus sessions, notes, and schedule.'
                            : 'Welcome back! Sign in to access your timers, notes, and daily schedule.'}
                    </p>

                    {/* Sign In / Sign Up Mode Tabs */}
                    <div role="tablist" className="tabs tabs-boxed bg-base-200 p-1 mb-5">
                        <button
                            type="button"
                            role="tab"
                            onClick={() => handleSwitchMode('signin')}
                            className={`tab flex-1 font-medium transition-all ${!isSignUp ? 'tab-active bg-primary text-primary-content' : ''
                                }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            role="tab"
                            onClick={() => handleSwitchMode('signup')}
                            className={`tab flex-1 font-medium transition-all ${isSignUp ? 'tab-active bg-primary text-primary-content' : ''
                                }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Feedback Alerts */}
                    {errorMessage && (
                        <div role="alert" className="alert alert-error text-sm py-2.5 px-3.5 mb-4">
                            <span>{errorMessage}</span>
                        </div>
                    )}

                    {infoMessage && (
                        <div role="status" className="alert alert-success text-sm py-2.5 px-3.5 mb-4">
                            <span>{infoMessage}</span>
                        </div>
                    )}

                    {/* Google Sign In / Sign Up Button */}
                    <button
                        type="button"
                        onClick={handleGoogleClick}
                        disabled={isSubmitting || isGoogleLoading}
                        className="btn btn-outline border-base-300 hover:bg-base-200 w-full gap-2.5 font-medium"
                    >
                        {isGoogleLoading ? (
                            <span className="loading loading-spinner loading-sm" />
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                                />
                            </svg>
                        )}
                        <span>
                            {isSignUp ? 'Sign up with Google' : 'Continue with Google'}
                        </span>
                    </button>

                    {/* Divider */}
                    <div className="divider text-xs text-base-content/50 uppercase tracking-wider my-4">
                        or continue with email
                    </div>

                    {/* Email & Password Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
                        {isSignUp && (
                            <div className="form-control w-full">
                                <label className="label py-1" htmlFor="auth-name">
                                    <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                                        Full Name
                                    </span>
                                </label>
                                <label className="input input-bordered flex items-center gap-2.5 w-full">
                                    <User className="w-4 h-4 text-base-content/50 shrink-0" />
                                    <input
                                        id="auth-name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your name"
                                        className="grow"
                                        autoComplete="name"
                                    />
                                </label>
                            </div>
                        )}

                        <div className="form-control w-full">
                            <label className="label py-1" htmlFor="auth-email">
                                <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                                    Email Address
                                </span>
                            </label>
                            <label className="input input-bordered flex items-center gap-2.5 w-full">
                                <Mail className="w-4 h-4 text-base-content/50 shrink-0" />
                                <input
                                    id="auth-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="grow"
                                    autoComplete="email"
                                    required
                                />
                            </label>
                        </div>

                        <div className="form-control w-full">
                            <div className="flex items-center justify-between py-1">
                                <label htmlFor="auth-password" className="text-xs font-semibold uppercase tracking-wider text-base-content/70">
                                    Password
                                </label>
                                {!isSignUp && (
                                    <button
                                        type="button"
                                        onClick={handleForgotPassword}
                                        className="text-xs text-primary hover:underline font-medium"
                                    >
                                        Forgot password?
                                    </button>
                                )}
                            </div>
                            <label className="input input-bordered flex items-center gap-2.5 w-full">
                                <Lock className="w-4 h-4 text-base-content/50 shrink-0" />
                                <input
                                    id="auth-password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="grow"
                                    autoComplete={isSignUp ? 'new-password' : 'current-password'}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="btn btn-ghost btn-xs btn-circle text-base-content/60"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </label>
                        </div>

                        {isSignUp && (
                            <div className="form-control w-full">
                                <label className="label py-1" htmlFor="auth-confirm-password">
                                    <span className="label-text text-xs font-semibold uppercase tracking-wider text-base-content/70">
                                        Confirm Password
                                    </span>
                                </label>
                                <label className="input input-bordered flex items-center gap-2.5 w-full">
                                    <Lock className="w-4 h-4 text-base-content/50 shrink-0" />
                                    <input
                                        id="auth-confirm-password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="grow"
                                        autoComplete="new-password"
                                        required
                                    />
                                </label>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting || isGoogleLoading}
                            className="btn btn-primary w-full mt-2 gap-2 text-primary-content shadow-md"
                        >
                            {isSubmitting ? (
                                <span className="loading loading-spinner loading-sm" />
                            ) : (
                                <>
                                    <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer Switch Prompt */}
                    <div className="mt-6 pt-4 border-t border-base-300 text-center text-sm text-base-content/70">
                        {isSignUp ? (
                            <>
                                Already have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => handleSwitchMode('signin')}
                                    className="link link-primary font-semibold no-underline hover:underline"
                                >
                                    Sign In
                                </button>
                            </>
                        ) : (
                            <>
                                Don&apos;t have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => handleSwitchMode('signup')}
                                    className="link link-primary font-semibold no-underline hover:underline"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;