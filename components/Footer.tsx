export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-primary text-sm">&lt;Dimby R. /&gt;</span>

        <p className="text-slate-600 text-sm">
          © {year} — Construit avec Next.js & Tailwind CSS
        </p>

        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Disponible pour missions
        </div>
      </div>
    </footer>
  );
}
