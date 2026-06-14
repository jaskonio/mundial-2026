export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-on-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="text-sm font-bold text-on-surface-variant tracking-wide">
          Cargando...
        </p>
      </div>
    </div>
  );
}
