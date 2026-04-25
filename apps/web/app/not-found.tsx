import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-black/40">404</p>
      <h1 className="mt-5 font-display text-5xl text-balance sm:text-6xl">
        The piece you were looking for has moved on.
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-black/60 sm:text-base">
        Continue browsing the current collection, the journal, or the latest arrivals.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-black px-6 py-3 text-sm uppercase tracking-[0.2em] text-white"
      >
        Return home
      </Link>
    </section>
  );
}

