"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-start justify-center gap-4 px-4">
      <h1 className="font-display text-5xl uppercase text-white">Something went wrong</h1>
      <p className="text-lg text-ink">The page could not be loaded. Try again.</p>
      <button type="button" onClick={reset} className="rounded-full bg-brand px-5 py-3 text-sm font-bold text-on-accent">
        Try again
      </button>
    </main>
  );
}
