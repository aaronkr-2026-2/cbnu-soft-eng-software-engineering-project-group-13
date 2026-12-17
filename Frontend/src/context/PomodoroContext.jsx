import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

const DEFAULT_TIMES = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
};

const SOUND_URLS = {
    rain: '../../public/audio/rain-sounds.mp3',
    cafe: '../../public/audio/Cafe.mp3',
    forest: '../../public/audio/forest.mp3',
    waves: '../../public/audio/ocean waves.mp3',
    whitenoise: '../../public/audio/white noise.mp3',
};

const PomodoroContext = createContext();

export const PomodoroProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        work: 25,
        shortBreak: 5,
        longBreak: 15,
    });

    const [mode, setMode] = useState('work');
    const [timeLeft, setTimeLeft] = useState(DEFAULT_TIMES.work);
    const [isRunning, setIsRunning] = useState(false);
    const [sessionsCompleted, setSessionsCompleted] = useState(0);

    // Ambient Sound States
    const [activeSound, setActiveSound] = useState(null);
    const audioRef = useRef(null);

    const timerRef = useRef(null);

    const switchMode = useCallback(
        (newMode) => {
            setIsRunning(false);
            setMode(newMode);
            setTimeLeft(settings[newMode] * 60);
        },
        [settings]
    );

    const handleTimerEnd = useCallback(() => {
        setIsRunning(false);

        try {
            const audio = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
            audio.play();
        } catch (e) {
            console.log('Audio playback error:', e);
        }

        if (mode === 'work') {
            setSessionsCompleted((prev) => prev + 1);
            switchMode('shortBreak');
        } else {
            switchMode('work');
        }
    }, [mode, switchMode]);

    useEffect(() => {
        if (isRunning) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prevTime) => {
                    if (prevTime <= 1) {
                        handleTimerEnd();
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }

        return () => clearInterval(timerRef.current);
    }, [isRunning, handleTimerEnd]);

    // On-Demand Ambient Sound Logic: Plays ONLY when a sound is selected AND the timer is running
    useEffect(() => {
        const src = activeSound ? SOUND_URLS[activeSound] : null;

        if (src && isRunning) {
            if (!audioRef.current) {
                const audio = new Audio();
                audio.preload = 'none';
                audio.loop = true;
                audio.src = src;
                audioRef.current = audio;
            } else if (audioRef.current.getAttribute('src') !== src) {
                audioRef.current.pause();
                audioRef.current.src = src;
                audioRef.current.load();
            }

            audioRef.current.play().catch((err) => console.log('Audio play error:', err));
        } else if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            audioRef.current = null;
        }

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, [activeSound, isRunning]);

    const toggleTimer = () => setIsRunning((prev) => !prev);

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(settings[mode] * 60);
    };

    const updateSettings = (newSettings) => {
        setSettings(newSettings);
        setIsRunning(false);
        setTimeLeft(newSettings[mode] * 60);
    };

    const setAmbientSound = (soundKey) => {
        if (activeSound === soundKey) {
            setActiveSound(null);
        } else {
            setActiveSound(soundKey);
        }
    };

    return (
        <PomodoroContext.Provider
            value={{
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
                handleTimerEnd,
                setAmbientSound,
            }}
        >
            {children}
        </PomodoroContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePomodoro = () => useContext(PomodoroContext);