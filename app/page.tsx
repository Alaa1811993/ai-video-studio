// app/page.tsx
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#08090d] text-white p-6">
      <h1 className="text-4xl font-extrabold tracking-wider">
        Vision<span className="text-violet-500">AI</span>
      </h1>
      <p className="mt-3 text-gray-400 max-w-md text-center">
        Create professional AI video storyboards, voiceovers, and scenes in minutes.
      </p>

      <Link
        href="/dashboard"
        className="mt-6 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500"
      >
        Open AI Studio Dashboard →
      </Link>
    </main>
  );
}