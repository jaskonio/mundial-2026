'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-background text-on-background">
      <div className="flex flex-col items-center gap-6 max-w-md text-center">
        <span className="material-symbols-outlined text-6xl text-error">
          error_outline
        </span>
        <h1 className="text-2xl font-bold font-headline-lg text-on-error-container">
          Algo salió mal
        </h1>
        <p className="text-on-surface-variant">
          {error.message || 'Se produjo un error inesperado. Intentá de nuevo.'}
        </p>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-bold hover:bg-primary-fixed-dim transition-colors"
        >
          <span className="material-symbols-outlined">refresh</span>
          Reintentar
        </button>
      </div>
    </div>
  );
}
