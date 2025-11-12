import { AccountOverview } from "../components/account-overview";
import { PlaceholderPanel } from "../components/placeholder-panel";

const panels = [
  {
    title: "Market Chart",
    description: "Streaming price data with trade markers and configurable intervals"
  },
  {
    title: "Order Book",
    description: "Aggregated order flow with live fees, P&L, and manual close controls"
  },
  {
    title: "Strategies",
    description: "Manage signal blueprints, learning state, and performance snapshots"
  }
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col gap-8 bg-slate-950 p-8 text-slate-100">
      <AccountOverview />
      <section className="grid gap-6 md:grid-cols-3">
        {panels.map((panel) => (
          <PlaceholderPanel key={panel.title} title={panel.title} description={panel.description} />
        ))}
      </section>
    </div>
  );
}
