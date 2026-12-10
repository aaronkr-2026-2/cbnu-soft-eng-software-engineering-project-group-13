export function formatTime(seconds) {
    if (typeof seconds !== 'number' || Number.isNaN(seconds) || seconds < 0) {
        return '00:00';
    }
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getProgressPercent(totalSeconds, timeLeft) {
    if (!totalSeconds || totalSeconds <= 0) {
        return 0;
    }
    const clampedLeft = Math.max(0, Math.min(totalSeconds, timeLeft));
    return ((totalSeconds - clampedLeft) / totalSeconds) * 100;
}

export function shouldPlayAmbientSound(activeSound, isRunning) {
    return Boolean(activeSound && isRunning);
}
