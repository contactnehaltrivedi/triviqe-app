export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Trusted By Training Organizations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 rounded-3xl p-8 text-gray-300">
            "Managing attendance became effortless."
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-gray-300">
            "Parents love the communication system."
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-gray-300">
            "Our academy looks professional now."
          </div>

        </div>
      </div>
    </section>
  );
}