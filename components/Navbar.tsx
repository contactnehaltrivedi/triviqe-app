export default function Navbar() {
  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">
        TRIVIQE
      </h1>

      <div className="flex gap-6">
        <a href="/">Home</a>
        <a href="/features">Features</a>
        <a href="/pricing">Pricing</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}