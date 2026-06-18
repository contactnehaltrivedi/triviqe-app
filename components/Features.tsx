export default function Features() {
  const features = [
    "👨‍🎓 Student Management",
    "🏊 Batch Management",
    "✅ Attendance Tracking",
    "💳 Fee Collection",
    "📊 Reports & Analytics",
    "📢 Notifications",
    "👨‍👩‍👧 Parent Portal",
    "🌐 White Label Websites",
  ];

  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Everything You Need
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-slate-800 rounded-2xl p-8 border border-slate-700 hover:border-cyan-400 text-white"
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}