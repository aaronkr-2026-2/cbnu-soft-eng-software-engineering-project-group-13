import { describe, it, expect } from 'vitest';
import { formatTime, getProgressPercent, shouldPlayAmbientSound } from './timerHelpers';

describe('formatTime', () => {
    it('formats seconds into MM:SS', () => {
        expect(formatTime(1500)).toBe('25:00');
        expect(formatTime(65)).toBe('01:05');
        expect(formatTime(0)).toBe('00:00');
    });

    it('returns 00:00 for negative or invalid values', () => {
        expect(formatTime(-10)).toBe('00:00');
        expect(formatTime(NaN)).toBe('00:00');
    });
});

describe('getProgressPercent', () => {
    it('calculates progress percentage accurately', () => {
        expect(getProgressPercent(1500, 1500)).toBe(0);
        expect(getProgressPercent(1500, 750)).toBe(50);
        expect(getProgressPercent(1500, 0)).toBe(100);
    });

    it('returns 0 when totalSeconds is 0 or negative', () => {
        expect(getProgressPercent(0, 100)).toBe(0);
    });
});

describe('shouldPlayAmbientSound', () => {
    it('returns true only when a sound is selected and timer is running', () => {
        expect(shouldPlayAmbientSound('rain', true)).toBe(true);
        expect(shouldPlayAmbientSound('rain', false)).toBe(false);
        expect(shouldPlayAmbientSound(null, true)).toBe(false);
    });
});
