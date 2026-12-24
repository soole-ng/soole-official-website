"use client";

export default function RideError({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-start justify-center bg-[#F9FFEB] px-6 text-[#042011] sm:items-center">
      <h1 className="font-funnel-display text-3xl font-semibold">We could not load this journey</h1>
      <p className="mt-2 mb-6 text-[#3B4A41]">Please check your connection and try again.</p>
      <button onClick={reset} className="bg-[#1D754C] px-6 py-4 font-semibold text-[#F9FFEB]">
        Try again
      </button>
    </main>
  );
}
