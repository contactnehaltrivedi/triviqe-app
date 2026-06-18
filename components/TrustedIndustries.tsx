export default function TrustedIndustries() {
  const industries = [
    "🏊 Sports Academy",
    "🎵 Music School",
    "💃 Dance Studio",
    "📚 Coaching Center",
    "🎨 Art School",
    "🐶 Pet Training",
  ];

  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Built for Every Training Organization
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {industries.map((item) => (
            <div
              key={item}
              className="bg-slate-800 rounded-2xl p-8 text-center text-white hover:border-cyan-400 border border-slate-700 transition"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}