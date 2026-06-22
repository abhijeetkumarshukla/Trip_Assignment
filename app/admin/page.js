import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { LEAD_STATUSES } from "@/lib/constants";
import { createServerClientFromCookies } from "@/lib/supabase-server";

export const metadata = { title: "Dashboard · Nomichi Trip Desk" };
export const dynamic = "force-dynamic";

async function getDashboardData() {
  const supabase = createServerClientFromCookies();

  const [leadsRes, statusRes, tripLeadsRes] = await Promise.all([
    supabase.from("leads").select("id", { count: "exact", head: true }),
    supabase.from("leads").select("status"),
    supabase.from("leads").select("trip_id, trips(id, name, destination)")
  ]);

  const totalLeads = leadsRes.count || 0;

  const byStatus = LEAD_STATUSES.map((status) => ({
    status,
    count: (statusRes.data || []).filter((l) => l.status === status).length
  }));

  const perTripMap = new Map();
  for (const row of tripLeadsRes.data || []) {
    const trip = row.trips;
    if (!trip) continue;
    const current = perTripMap.get(trip.id) || {
      trip_id: trip.id,
      trip_name: trip.name,
      destination: trip.destination,
      count: 0
    };
    current.count += 1;
    perTripMap.set(trip.id, current);
  }
  const perTrip = [...perTripMap.values()].sort((a, b) => b.count - a.count);

  return { totalLeads, byStatus, perTrip };
}

export default async function DashboardPage() {
  const { totalLeads, byStatus, perTrip } = await getDashboardData();
  const activeStatuses = byStatus.filter((b) => b.count > 0);
  const maxStatusCount = Math.max(1, ...byStatus.map((b) => b.count));
  const maxTripCount = Math.max(1, ...perTrip.map((t) => t.count));

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-ink-100/15 bg-white p-8 shadow-sm shadow-ink-200/10">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-rust-500">Admin dashboard</p>
            <h1 className="mt-4 text-4xl font-semibold text-ink-900">Your Nomichi operational overview</h1>
            <p className="mt-3 text-sm leading-6 text-ink-500">
              Monitor lead flow, trip interest, and team progress from one central workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/leads" className="rounded-full border border-ink-100 bg-cream-100 px-4 py-2 text-sm font-semibold text-ink-700 transition hover:bg-cream-200">
              View leads
            </Link>
            <Link href="/admin/trips" className="btn-primary text-sm">
              Manage trips
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[2rem] border border-ink-100/15 bg-cream-50 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-400">Total leads</p>
          <p className="mt-4 text-5xl font-semibold text-ink-900">{totalLeads}</p>
          <p className="mt-3 text-sm text-ink-500">All enquiries in the database so far.</p>
        </div>
        <div className="rounded-[2rem] border border-ink-100/15 bg-cream-50 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-400">Trips with interest</p>
          <p className="mt-4 text-5xl font-semibold text-ink-900">{perTrip.length}</p>
          <p className="mt-3 text-sm text-ink-500">Trips that have at least one lead.</p>
        </div>
        <div className="rounded-[2rem] border border-ink-100/15 bg-cream-50 p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-ink-400">Top trip</p>
          <p className="mt-4 text-3xl font-semibold text-ink-900">{perTrip[0]?.trip_name || "No data yet"}</p>
          <p className="mt-3 text-sm text-ink-500">{perTrip[0]?.destination || "Waiting for enquiries."}</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[2rem] border border-ink-100/15 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-ink-400">Leads by status</p>
              <h2 className="mt-2 text-xl font-semibold text-ink-900">Pipeline snapshot</h2>
            </div>
            <span className="rounded-full bg-ink-950 px-3 py-1 text-xs font-semibold text-cream-100">{totalLeads} total</span>
          </div>
          <div className="mt-6 space-y-3">
            {byStatus.map((row) => (
              <div key={row.status} className="flex items-center gap-4 rounded-3xl border border-ink-100/70 bg-cream-50 p-4">
                <div className="min-w-[6rem]">
                  <StatusBadge status={row.status} />
                </div>
                <div className="flex-1 overflow-hidden rounded-full bg-ink-100/10">
                  <div
                    className="h-2 rounded-full bg-rust-500 transition-all"
                    style={{ width: `${(row.count / maxStatusCount) * 100}%` }}
                  />
                </div>
                <span className="min-w-[2rem] text-right text-sm font-semibold text-ink-700">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-ink-100/15 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-ink-400">Trips</p>
              <h2 className="mt-2 text-xl font-semibold text-ink-900">Lead demand</h2>
            </div>
            <Link href="/admin/leads" className="text-sm font-semibold text-rust-500 hover:underline">
              See all →
            </Link>
          </div>
          <ul className="mt-6 space-y-3">
            {perTrip.length === 0 ? (
              <p className="text-sm text-ink-500">No trip interest yet.</p>
            ) : (
              perTrip.map((row) => (
                <li key={row.trip_id} className="rounded-3xl border border-ink-100/70 bg-cream-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium text-ink-900">{row.trip_name}</p>
                      <p className="text-sm text-ink-500">{row.destination}</p>
                    </div>
                    <span className="rounded-full bg-rust-100 px-3 py-1 text-xs font-semibold text-rust-700">{row.count} leads</span>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>
    </div>
  );
}
