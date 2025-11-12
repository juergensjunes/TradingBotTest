import Link from "next/link";

const quickLinks = [
  { href: "/dashboard", label: "Open dashboard" },
  { href: "https://github.com/", label: "Project documentation", external: true }
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-10 p-12 text-center">
      <section className="flex flex-col gap-4">
        <p className="text-sm uppercase tracking-widest text-slate-400">TradingBot Platform</p>
        <h1 className="text-4xl font-semibold">Automated trading, built for learning & live execution</h1>
        <p className="text-base text-slate-300">
          This monorepo contains the Next.js dashboard, API layer, and strategy worker powering a
          modern trading experience. The UI will expose account switching, live market data, and
          adaptive strategies as the project evolves.
        </p>
      </section>
      <nav className="flex flex-wrap items-center justify-center gap-4">
        {quickLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
            className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-accent hover:text-accent"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
