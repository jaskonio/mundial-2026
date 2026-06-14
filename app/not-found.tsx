import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-background text-on-background">
      <div className="flex flex-col items-center gap-6 max-w-md text-center">
        <span className="material-symbols-outlined text-6xl text-on-surface-variant">
          search
        </span>
        <h1 className="text-4xl font-black font-headline-xl text-primary">
          404
        </h1>
        <p className="text-lg text-on-surface-variant">
          No encontramos la página que buscás.
        </p>
        <Link
          href="/matches"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-bold hover:bg-primary-fixed-dim transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Volver a Partidos
        </Link>
      </div>
    </div>
  );
}
