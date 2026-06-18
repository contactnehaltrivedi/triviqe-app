export default function About() {
  return (
    <main className="section-shell py-16">
      <section className="glass p-12 rounded-lg text-center mb-12">
        <h1 className="text-4xl font-bold text-primary">About TRIVIQE</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Training. Victory. Evolve. — Our mission is to empower training organizations
          with the tools they need to succeed.
        </p>
      </section>

      <section className="premium-card p-10 rounded-lg mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p>
          At TRIVIQE, we believe in continuous improvement and growth. Our platform
          helps institutes streamline student management, batch scheduling,
          attendance tracking, payments, and communication.
        </p>
      </section>

      <section className="premium-card p-10 rounded-lg mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
        <p>
          To become the operating system for training organizations worldwide,
          enabling them to focus on delivering quality education while we handle
          the complexities of administration.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="interactive-card p-6 rounded-lg">
          <h3 className="font-bold">Innovation</h3>
          <p>We constantly evolve to bring modern solutions to training management.</p>
        </div>
        <div className="interactive-card p-6 rounded-lg">
          <h3 className="font-bold">Trust</h3>
          <p>We build reliable systems that organizations can depend on.</p>
        </div>
        <div className="interactive-card p-6 rounded-lg">
          <h3 className="font-bold">Growth</h3>
          <p>We empower institutes to scale and achieve victory in their journey.</p>
        </div>
      </section>
    </main>
  );
}
