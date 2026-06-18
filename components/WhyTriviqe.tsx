export default function WhyTriviqe() {
  const items = [
    "🌐 Website + ERP",
    "📱 Parent Experience",
    "💬 WhatsApp First",
    "🎨 White Label Branding",
    "📈 Growth & Analytics",
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Why TRIVIQE?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-white hover:border-cyan-400 transition"
            >
              <h3 className="text-2xl font-semibold">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}