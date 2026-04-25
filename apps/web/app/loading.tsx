export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
      <p className="font-display text-4xl tracking-[0.2em]">ATELIER NOIR</p>
      <div className="h-px w-32 origin-center bg-black/50 animate-pulseLine" />
      <p className="text-xs uppercase tracking-[0.4em] text-black/45">Preparing the collection</p>
    </div>
  );
}

