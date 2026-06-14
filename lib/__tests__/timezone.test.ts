import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  formatTime,
  formatDate,
  formatCurrentDateTime,
  getTimezoneOffset,
  isFuture,
  isPast,
  isToday,
} from '../timezone';

describe('timezone utilities', () => {
  describe('formatTime', () => {
    it('should format UTC time to Spanish locale (CEST, UTC+2 in summer)', () => {
      // June 14, 2026 at 17:00 UTC = 19:00 CEST (Spain summer time)
      const result = formatTime('2026-06-14T17:00:00Z', 'es-ES');
      expect(result).toBe('19:00');
    });

    it('should format UTC time to Spanish locale (CET, UTC+1 in winter)', () => {
      // December 14, 2026 at 17:00 UTC = 18:00 CET (Spain winter time)
      const result = formatTime('2026-12-14T17:00:00Z', 'es-ES');
      expect(result).toBe('18:00');
    });

    it('should format UTC time to US Eastern locale (EDT, UTC-4 in summer)', () => {
      // June 14, 2026 at 17:00 UTC = 13:00 EDT (New York summer time)
      const result = formatTime('2026-06-14T17:00:00Z', 'en-US', {
        timeZone: 'America/New_York',
        hour12: true,
        hour: 'numeric',
      });
      expect(result).toBe('1:00 PM');
    });

    it('should respect custom format options', () => {
      const result = formatTime('2026-06-14T17:30:00Z', 'es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      // Should include seconds
      expect(result).toMatch(/\d{2}:\d{2}:\d{2}/);
    });

    it('should handle midnight UTC', () => {
      const result = formatTime('2026-06-14T00:00:00Z', 'es-ES');
      // In Spain (CEST), this should be 02:00
      expect(result).toBe('02:00');
    });

    it('should handle noon UTC', () => {
      const result = formatTime('2026-06-14T12:00:00Z', 'es-ES');
      // In Spain (CEST), this should be 14:00
      expect(result).toBe('14:00');
    });
  });

  describe('formatDate', () => {
    it('should format date in Spanish locale', () => {
      const result = formatDate('2026-06-14T17:00:00Z', 'es-ES');
      expect(result).toContain('junio');
      expect(result).toContain('2026');
    });

    it('should format date in English locale', () => {
      const result = formatDate('2026-06-14T17:00:00Z', 'en-US');
      expect(result).toContain('June');
      expect(result).toContain('2026');
    });

    it('should include weekday when specified', () => {
      const result = formatDate('2026-06-14T17:00:00Z', 'es-ES', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
      // June 14, 2026 is a Sunday
      expect(result).toContain('domingo');
    });
  });

  describe('formatCurrentDateTime', () => {
    it('should return current date and time', () => {
      const result = formatCurrentDateTime('es-ES');
      expect(result).toHaveProperty('date');
      expect(result).toHaveProperty('time');
      expect(typeof result.date).toBe('string');
      expect(typeof result.time).toBe('string');
    });

    it('should return time in HH:MM format', () => {
      const result = formatCurrentDateTime('es-ES');
      // Should match pattern like "13:45" or "09:30"
      expect(result.time).toMatch(/\d{2}:\d{2}/);
    });
  });

  describe('getTimezoneOffset', () => {
    it('should return a number', () => {
      const offset = getTimezoneOffset();
      expect(typeof offset).toBe('number');
    });

    it('should return offset in hours', () => {
      const offset = getTimezoneOffset();
      // Most timezones are between -12 and +14 hours
      expect(offset).toBeGreaterThanOrEqual(-12);
      expect(offset).toBeLessThanOrEqual(14);
    });
  });

  describe('isFuture', () => {
    it('should return true for future dates', () => {
      const futureDate = new Date();
      futureDate.setHours(futureDate.getHours() + 1);
      expect(isFuture(futureDate.toISOString())).toBe(true);
    });

    it('should return false for past dates', () => {
      const pastDate = new Date();
      pastDate.setHours(pastDate.getHours() - 1);
      expect(isFuture(pastDate.toISOString())).toBe(false);
    });

    it('should return false for current moment', () => {
      // This might be flaky due to timing, but should generally be false
      const now = new Date().toISOString();
      expect(isFuture(now)).toBe(false);
    });
  });

  describe('isPast', () => {
    it('should return true for past dates', () => {
      const pastDate = new Date();
      pastDate.setHours(pastDate.getHours() - 1);
      expect(isPast(pastDate.toISOString())).toBe(true);
    });

    it('should return false for future dates', () => {
      const futureDate = new Date();
      futureDate.setHours(futureDate.getHours() + 1);
      expect(isPast(futureDate.toISOString())).toBe(false);
    });
  });

  describe('isToday', () => {
    it('should return true for current date', () => {
      const now = new Date().toISOString();
      expect(isToday(now)).toBe(true);
    });

    it('should return false for yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isToday(yesterday.toISOString())).toBe(false);
    });

    it('should return false for tomorrow', () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      expect(isToday(tomorrow.toISOString())).toBe(false);
    });
  });
});
