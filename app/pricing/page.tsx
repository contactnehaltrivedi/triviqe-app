export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white py-20 px-6">
      <h1 className="text-6xl font-bold text-center mb-16">
        Pricing
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-slate-900 p-8 rounded-3xl">
          <h2 className="text-3xl font-bold">Starter</h2>
          <p className="text-cyan-400 text-5xl mt-6">₹499</p>
          <p className="mt-6 text-gray-400">
            Up to 100 students
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-cyan-400">
          <h2 className="text-3xl font-bold">Growth</h2>
          <p className="text-cyan-400 text-5xl mt-6">₹999</p>
          <p className="mt-6 text-gray-400">
            Up to 500 students
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl">
          <h2 className="text-3xl font-bold">Pro</h2>
          <p className="text-cyan-400 text-5xl mt-6">₹1999</p>
          <p className="mt-6 text-gray-400">
            Unlimited students
          </p>
        </div>

      </div>
    </main>
  );
}