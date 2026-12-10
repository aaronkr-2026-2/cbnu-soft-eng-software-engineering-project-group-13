import { useState } from 'react';
import { usePomodoro } from '../../../context/PomodoroContext';
import { CloudRain, Coffee, Trees, Waves, Wind, VolumeX } from 'lucide-react';

const Pomodoro = () => {
    const {
        settings,
        mode,
        timeLeft,
        isRunning,
        sessionsCompleted,
        activeSound,
        switchMode,
        toggleTimer,
        resetTimer,
        updateSettings,
        setAmbientSound,
    } = usePomodoro();

    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const totalTimeForMode = (settings[mode] || 25) * 60;
    const progressPercent = ((totalTimeForMode - timeLeft) / totalTimeForMode) * 100;

    const handleSaveSettings = (e) => {
        e.preventDefault();
        const newSettings = {
            work: parseInt(e.target.work.value, 10) || 25,
            shortBreak: parseInt(e.target.shortBreak.value, 10) || 5,
            longBreak: parseInt(e.target.longBreak.value, 10) || 15,
        };
        updateSettings(newSettings);
        setIsSettingsOpen(false);
    };

    const handleSkipMode = () => {
        const modeOrder = ['work', 'shortBreak', 'longBreak'];
        const currentIndex = modeOrder.indexOf(mode);
        const nextMode = modeOrder[(currentIndex + 1) % modeOrder.length];
        switchMode(nextMode);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getModeLabel = () => {
        switch (mode) {
            case 'work':
                return { text: 'Focus Time', color: 'badge-primary' };
            case 'shortBreak':
                return { text: 'Short Break', color: 'badge-secondary' };
            case 'longBreak':
                return { text: 'Long Break', color: 'badge-accent' };
            default:
                return { text: 'Focus Time', color: 'badge-primary' };
        }
    };

    const soundButtons = [
        { key: 'rain', label: 'Rain', icon: CloudRain },
        { key: 'cafe', label: 'Cafe', icon: Coffee },
        { key: 'forest', label: 'Forest', icon: Trees },
        { key: 'waves', label: 'Waves', icon: Waves },
        { key: 'whitenoise', label: 'White Noise', icon: Wind },
    ];

    return (
        <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center p-4">
            <div className="card w-full max-w-lg bg-base-100 shadow-xl border border-base-300">
                <div className="card-body items-center text-center p-6 sm:p-8">
                    {/* Header */}
                    <div className="w-full flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-bold tracking-wide">Pomodoro </h1>
                        <button
                            onClick={() => setIsSettingsOpen(true)}
                            className="btn btn-ghost btn-circle btn-sm"
                            title="Settings"
                        >
                            <svg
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
                                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                />
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Mode Tabs */}
                    <div className="tabs tabs-boxed mb-6 bg-base-200 p-1">
                        <button
                            className={`tab ${mode === 'work' ? 'tab-active' : ''}`}
                            onClick={() => switchMode('work')}
                        >
                            Focus
                        </button>
                        <button
                            className={`tab ${mode === 'shortBreak' ? 'tab-active' : ''}`}
                            onClick={() => switchMode('shortBreak')}
                        >
                            Short Break
                        </button>
                        <button
                            className={`tab ${mode === 'longBreak' ? 'tab-active' : ''}`}
                            onClick={() => switchMode('longBreak')}
                        >
                            Long Break
                        </button>
                    </div>

                    {/* Mode Indicator */}
                    <div
                        className={`badge ${getModeLabel().color} badge-outline mb-4 p-3 font-medium uppercase tracking-wider text-xs`}
                    >
                        {getModeLabel().text}
                    </div>

                    {/* Timer Ring */}
                    <div className="relative flex items-center justify-center my-4">
                        <svg className="w-64 h-64 sm:w-72 sm:h-72 transform -rotate-90">
                            <circle
                                cx="50%"
                                cy="50%"
                                r="42%"
                                className="stroke-base-200"
                                strokeWidth="8"
                                fill="transparent"
                            />
                            <circle
                                cx="50%"
                                cy="50%"
                                r="42%"
                                className={`transition-all duration-1000 ease-linear ${mode === 'work' ? 'stroke-primary' : mode === 'shortBreak' ? 'stroke-secondary' : 'stroke-accent'}`}
                                strokeWidth="8"
                                strokeDasharray="264"
                                strokeDashoffset={264 - (264 * progressPercent) / 100}
                                strokeLinecap="round"
                                fill="transparent"
                            />
                        </svg>

                        <div className="absolute flex flex-col items-center">
                            <span className="text-5xl sm:text-6xl font-extrabold tracking-tight font-mono">
                                {formatTime(timeLeft)}
                            </span>
                            <span className="text-xs text-base-content/60 mt-2 font-semibold">
                                {isRunning ? 'RUNNING' : 'PAUSED'}
                            </span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="grid grid-cols-[3rem_1fr_3rem] items-center gap-3 w-full max-w-xs mt-4">
                        <button
                            onClick={resetTimer}
                            className="btn btn-circle btn-outline border-base-300 hover:bg-base-200 justify-self-center"
                            title="Reset"
                        >
                            <svg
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
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                />
                            </svg>
                        </button>

                        <button
                            onClick={toggleTimer}
                            className={`btn btn-lg w-full ${isRunning ? 'btn-warning' : 'btn-primary'} text-white shadow-lg`}
                        >
                            {isRunning ? 'PAUSE' : 'START'}
                        </button>

                        <button
                            onClick={handleSkipMode}
                            className="btn btn-circle btn-outline border-base-300 hover:bg-base-200 justify-self-center"
                            title="Next Mode"
                        >
                            <svg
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
                                    d="M13 5l7 7-7 7M5 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Ambient Sound Selector */}
                    <div className="w-full mt-6 pt-4 border-t border-base-300">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold text-base-content/70 uppercase tracking-wider">
                                Ambient Sounds
                            </span>
                            {activeSound && (
                                <button
                                    onClick={() => setAmbientSound(activeSound)}
                                    className="text-xs text-error flex items-center gap-1 hover:underline"
                                >
                                    <VolumeX size={14} /> Stop Audio
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                            {soundButtons.map(({ key, label, icon: Icon }) => {
                                const isActive = activeSound === key;
                                return (
                                    <button
                                        key={key}
                                        onClick={() => setAmbientSound(key)}
                                        className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${isActive
                                                ? 'bg-primary text-primary-content border-primary shadow-md'
                                                : 'bg-base-200 border-base-300 hover:bg-base-300 text-base-content/80'
                                            }`}
                                        title={label}
                                    >
                                        <Icon size={18} />
                                        <span className="text-[10px] mt-1 font-medium truncate w-full">
                                            {label}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="stats shadow bg-base-200 mt-6 w-full border border-base-300">
                        <div className="stat text-center py-2">
                            <div className="stat-title text-xs">Completed Sessions</div>
                            <div className="stat-value text-xl text-primary">
                                {sessionsCompleted}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Settings Modal */}
            {isSettingsOpen && (
                <div className="modal modal-open">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg mb-4">Timer Settings (Minutes)</h3>
                        <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
                            <div className="form-control w-full">
                                <label className="label">
                                    <span className="label-text">Focus Duration</span>
                                </label>
                                <input
                                    type="number"
                                    name="work"
                                    min="1"
                                    max="120"
                                    defaultValue={settings.work}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>
                            <div className="form-control w-full">
                                <label className="label">
                                    <span className="label-text">Short Break Duration</span>
                                </label>
                                <input
                                    type="number"
                                    name="shortBreak"
                                    min="1"
                                    max="60"
                                    defaultValue={settings.shortBreak}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>
                            <div className="form-control w-full">
                                <label className="label">
                                    <span className="label-text">Long Break Duration</span>
                                </label>
                                <input
                                    type="number"
                                    name="longBreak"
                                    min="1"
                                    max="60"
                                    defaultValue={settings.longBreak}
                                    className="input input-bordered w-full"
                                    required
                                />
                            </div>
                            <div className="modal-action">
                                <button
                                    type="button"
                                    className="btn btn-ghost"
                                    onClick={() => setIsSettingsOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Pomodoro;