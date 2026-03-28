export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 py-16">
      <h1 className="text-5xl font-semibold tracking-tight mb-4">orbii</h1>

      <p className="text-center text-gray-600 max-w-md mb-8">
        a place for moments, memory, and connection tied to the world around you
      </p>

      <a
        href="/o/1"
        className="rounded-full bg-black text-white px-6 py-3 text-sm"
      >
        enter orb
      </a>
    </main>
  );
}