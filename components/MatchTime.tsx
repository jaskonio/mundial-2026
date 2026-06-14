'use client';

import { formatTime } from '@/lib/timezone';

interface MatchTimeProps {
  kickoff: string; // ISO 8601 date string
  className?: string;
}

/**
 * Client Component that renders the match kickoff time in the user's local timezone.
 * 
 * This MUST be a Client Component because Server Components run on the server (UTC)
 * and cannot access the user's browser timezone.
 */
export default function MatchTime({ kickoff, className = '' }: MatchTimeProps) {
  const time = formatTime(kickoff, 'es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return <div className={`text-2xl font-medium text-on-surface ${className}`}>{time}</div>;
}
