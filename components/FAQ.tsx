export default function FAQ() {
  const faqs = [
    {
      q: "Is TRIVIQE only for sports academies?",
      a: "No. TRIVIQE supports music schools, dance studios, coaching centers, art schools and pet training organizations."
    },
    {
      q: "Can parents track attendance?",
      a: "Yes. Parents can access attendance, fees and notifications."
    },
    {
      q: "Can I use my own branding?",
      a: "Yes. TRIVIQE supports white-label websites and branding."
    }
  ];

  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="bg-slate-800 rounded-2xl p-6 border border-slate-700"
            >
              <h3 className="text-xl font-semibold text-white">
                {faq.q}
              </h3>

              <p className="text-gray-400 mt-3">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}