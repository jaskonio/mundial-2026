'use client';

import { useEffect, useState } from 'react';
import { formatCurrentDateTime } from '@/lib/timezone';

/**
 * Client Component that displays the current date and time in the user's local timezone.
 * Updates every minute.
 * 
 * This MUST be a Client Component because Server Components run on the server (UTC)
 * and cannot access the user's browser timezone.
 */
export default function CurrentDateTime() {
  const [dateTime, setDateTime] = useState(() => formatCurrentDateTime('es-ES'));

  useEffect(() => {
    // Update immediately
    setDateTime(formatCurrentDateTime('es-ES'));

    // Update every minute
    const interval = setInterval(() => {
      setDateTime(formatCurrentDateTime('es-ES'));
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <p id="current-date" className="text-base text-on-surface-variant mt-1 capitalize">
        {dateTime.date}
      </p>
      <div className="glass-panel px-4 py-2 rounded-lg inline-flex items-center gap-2 self-start md:self-end mt-2 md:mt-0">
        <span className="material-symbols-outlined text-secondary-container text-sm">schedule</span>
        <span id="current-time" className="text-sm font-medium text-secondary-container">
          {dateTime.time}
        </span>
      </div>
    </>
  );
}
