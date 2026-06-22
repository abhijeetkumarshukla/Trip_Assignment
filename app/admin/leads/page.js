import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import LeadsFilters from "@/components/LeadsFilters";
import { formatDate } from "@/lib/constants";
import { createServerClientFromCookies } from "@/lib/supabase-server";

export const metadata = { title: "Leads · Nomichi Trip Desk" };
export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;

async function getLeads(searchParams) {
  const supabase = createServerClientFromCookies();

  const { data: trips } = await supabase
    .from("trips")
    .select("id, name")
    .order("name", { ascending: true });

  let query = supabase
    .from("leads")
    .select(
      "id, name, phone, email, status, owner_id, created_at, trips(id, name, destination)",
      { count: "exact" }
    )
    .order("created_at", { ascending: false })
    .range(0, PAGE_SIZE - 1);

  const q = (searchParams.q || "").trim();
  const trip = searchParams.trip || "";
  const status = searchParams.status || "";
  const owner = searchParams.owner || "";

  if (q) {
    query = query.or(`name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%`);
  }
  if (trip) query = query.eq("trip_id", trip);
  if (status) query = query.eq("status", status);
  if (owner === "unassigned") query = query.is("owner_id", null);
  else if (owner === "assigned") query = query.not("owner_id", "is", null);

  const { data, error, count } = await query;

  if (error) {
    console.error("leads list error:", error.message);
    return { leads: [], trips: trips || [], total: 0 };
  }

  return { leads: data || [], trips: trips || [], total: count || 0 };
}

export default async function LeadsPage({ searchParams }) {
  const { leads, trips, total } = await getLeads(searchParams);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-ink-100/15 bg-white p-6 shadow-sm shadow-ink-200/10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-rust-500">Pipeline</p>
            <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">Leads</h1>
            <p className="mt-2 text-sm leading-6 text-ink-500">
              Filter and manage enquiries from travellers, all in one place.
            </p>
          </div>
          <div className="rounded-3xl bg-cream-50 px-5 py-3 text-sm font-semibold text-ink-700">
            {total} {total === 1 ? "lead" : "leads"} {total > PAGE_SIZE ? `(showing latest ${PAGE_SIZE})` : ""}
          </div>
        </div>
      </section>

      <LeadsFilters
        trips={trips}
        initialQ={searchParams.q || ""}
        initialTrip={searchParams.trip || ""}
        initialStatus={searchParams.status || ""}
        initialOwner={searchParams.owner || ""}
      />

      <section className="rounded-[2rem] border border-ink-100/15 bg-white p-0 shadow-sm shadow-ink-200/10">
        {leads.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-xl font-semibold text-ink-900">No leads found</p>
            <p className="mt-2 text-sm text-ink-500">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="border-b border-ink-100 bg-cream-50 text-left text-xs uppercase tracking-[0.25em] text-ink-500">
                  <th className="px-5 py-4">Lead</th>
                  <th className="px-5 py-4">Phone</th>
                  <th className="px-5 py-4">Trip</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Owner</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {leads.map((lead) => (
                  <tr key={lead.id} className="group transition-colors hover:bg-cream-50">
                    <td className="px-5 py-4">
                      <Link href={`/admin/leads/${lead.id}`} className="font-medium text-ink-900 transition-colors hover:text-rust-500">
                        {lead.name || "—"}
                      </Link>
                      {lead.email ? <p className="mt-1 text-xs text-ink-400">{lead.email}</p> : null}
                    </td>
                    <td className="px-5 py-4 text-ink-500">{lead.phone || "—"}</td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-ink-900">{lead.trips?.name || "—"}</p>
                      <p className="mt-1 text-xs text-ink-400">{lead.trips?.destination}</p>
                    </td>
                    <td className="px-5 py-4"><StatusBadge status={lead.status} /></td>
                    <td className="px-5 py-4 text-ink-500">{lead.owner_id ? "Assigned" : "Unassigned"}</td>
                    <td className="px-5 py-4 text-ink-400">{formatDate(lead.created_at)}</td>
                    <td className="px-5 py-4 text-right">
                      <Link href={`/admin/leads/${lead.id}`} className="text-xs font-semibold text-rust-500 transition-opacity opacity-0 group-hover:opacity-100">
                        Open →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
