export default async function OrbPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">
        orb {id}
      </p>

      <h1 className="text-3xl font-semibold text-center mb-4">
        You found an orbii
      </h1>

      <p className="text-center text-gray-600 max-w-md mb-8">
        This is a place to leave a moment tied to where you are, right now.
      </p>

      <textarea
        placeholder="Leave your moment..."
        className="w-full max-w-md min-h-[140px] rounded-2xl border border-gray-300 p-4 mb-4 outline-none"
      />

      <button className="rounded-full bg-black text-white px-6 py-3 text-sm">
        Add moment
      </button>
    </main>
  );
}