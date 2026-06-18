export default function Hero() {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="text-center max-w-4xl">
        <h1 className="text-6xl font-bold">
          The Operating System for
          <span className="text-cyan-400">
            {" "}Training Organizations
          </span>
        </h1>

        <p className="text-xl text-gray-300 mt-6">
          Build, run and grow your academy with students,
          attendance, payments and parent communication.
        </p>

        <button className="mt-10 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600">
          Request Demo
        </button>
      </div>
    </section>
  );
}