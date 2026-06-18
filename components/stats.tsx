export default function Hero() {
  return (
    <section className="section-shell glass p-12 rounded-lg text-center mt-20">
      <h1 className="text-5xl font-bold text-primary mb-6">
        Training. Victory. Evolve.
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        TRIVIQE helps training organizations streamline student management,
        batch scheduling, attendance tracking, payments, and communication —
        all in one place.
      </p>
      <div className="flex justify-center gap-4">
        <button className="premium-card px-6 py-3 rounded-lg font-semibold">
          Get Started
        </button>
        <button className="interactive-card px-6 py-3 rounded-lg font-semibold">
          Learn More
        </button>
      </div>
    </section>
  );
}
