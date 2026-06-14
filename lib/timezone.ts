/**
 * Utility functions for timezone-aware date/time formatting.
 * 
 * Problem: Next.js Server Components run on the server (UTC),
 * so toLocaleTimeString() returns UTC time, not the user's local time.
 * 
 * Solution: These functions are designed to be called from Client Components
 * where the browser's timezone is available.
 */

export interface TimeFormatOptions {
  hour?: '2-digit' | 'numeric';
  minute?: '2-digit' | 'numeric';
  second?: '2-digit' | 'numeric';
  hour12?: boolean;
  timeZone?: string;
}

export interface DateFormatOptions {
  weekday?: 'long' | 'short' | 'narrow';
  month?: 'long' | 'short' | 'numeric' | '2-digit';
  day?: 'numeric' | '2-digit';
  year?: 'numeric' | '2-digit';
  timeZone?: string;
}

/**
 * Format a date/time string to the user's local timezone.
 * 
 * @param isoString - ISO 8601 date string (e.g., "2026-06-14T17:00:00Z")
 * @param locale - Locale string (e.g., "es-ES")
 * @param options - Formatting options
 * @returns Formatted time string in user's local timezone
 * 
 * @example
 * formatTime("2026-06-14T17:00:00Z", "es-ES") 
 * // Returns "19:00" in Spain (CEST, UTC+2)
 * // Returns "13:00" in New York (EDT, UTC-4)
 */
export function formatTime(
  isoString: string,
  locale: string = 'es-ES',
  options: TimeFormatOptions = {}
): string {
  const date = new Date(isoString);
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    ...options,
  };

  return date.toLocaleTimeString(locale, defaultOptions);
}

/**
 * Format a date to the user's local timezone.
 * 
 * @param isoString - ISO 8601 date string
 * @param locale - Locale string
 * @param options - Formatting options
 * @returns Formatted date string in user's local timezone
 */
export function formatDate(
  isoString: string,
  locale: string = 'es-ES',
  options: DateFormatOptions = {}
): string {
  const date = new Date(isoString);
  
  const defaultOptions: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    ...options,
  };

  return date.toLocaleDateString(locale, defaultOptions);
}

/**
 * Format current date and time.
 * 
 * @param locale - Locale string
 * @returns Object with formatted date and time strings
 */
export function formatCurrentDateTime(locale: string = 'es-ES'): {
  date: string;
  time: string;
} {
  const now = new Date();
  
  const dateStr = now.toLocaleDateString(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const timeStr = now.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return { date: dateStr, time: timeStr };
}

/**
 * Get the user's timezone offset in hours from UTC.
 * 
 * @returns Offset in hours (e.g., 2 for CEST, -4 for EDT)
 */
export function getTimezoneOffset(): number {
  return -new Date().getTimezoneOffset() / 60;
}

/**
 * Check if a date is in the future.
 * 
 * @param isoString - ISO 8601 date string
 * @returns true if the date is in the future
 */
export function isFuture(isoString: string): boolean {
  return new Date(isoString) > new Date();
}

/**
 * Check if a date is in the past.
 * 
 * @param isoString - ISO 8601 date string
 * @returns true if the date is in the past
 */
export function isPast(isoString: string): boolean {
  return new Date(isoString) < new Date();
}

/**
 * Check if a date is today (in user's local timezone).
 * 
 * @param isoString - ISO 8601 date string
 * @returns true if the date is today
 */
export function isToday(isoString: string): boolean {
  const date = new Date(isoString);
  const now = new Date();
  
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}
