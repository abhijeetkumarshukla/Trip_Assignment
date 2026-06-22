import { formatCurrency, formatDate } from "@/lib/constants";

export default function TripCard({ trip }) {
  const seatsLeft = Number(trip.total_seats ?? 0);
  const lowSeats = seatsLeft > 0 && seatsLeft <= 4;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-ink-100/10 bg-cream-50 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-ink-200 hover:shadow-xl">
      <div className="relative overflow-hidden bg-ink-900">
        <div
          className="absolute inset-0 bg-gradient-to-br from-olive-500 via-rust-500 to-ink-900 opacity-95 transition-transform duration-500 group-hover:scale-105"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 25%, rgba(255,255,255,0.14) 0, transparent 35%), radial-gradient(circle at 85% 80%, rgba(253,224,71,0.14) 0, transparent 45%)"
          }}
          aria-hidden="true"
        />
        <div className="relative min-h-[180px] p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-cream-100/20 bg-cream-100/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cream-100/80">
              {trip.status}
            </span>
            {seatsLeft > 0 && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] shadow-card ${
                  lowSeats ? "bg-rust-500 text-cream-100" : "bg-cream-100 text-ink-900"
                }`}
              >
                {seatsLeft} seats left
              </span>
            )}
          </div>
          <div className="absolute inset-x-5 bottom-5">
            <p className="text-xs uppercase tracking-[0.25em] text-cream-100/75">{trip.destination}</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-cream-100 drop-shadow-sm">
              {trip.name}
            </h3>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="rounded-3xl border border-ink-100/10 bg-white/80 p-4 shadow-[inset_0_1px_0_rgba(14,14,14,0.04)]">
          <p className="text-xs uppercase tracking-[0.25em] text-ink-300">Dates</p>
          <p className="mt-2 text-sm font-medium text-ink-600">
            {formatDate(trip.start_date)} — {formatDate(trip.end_date)}
          </p>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-ink-500">
          {trip.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink-100/50 pt-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-full bg-rust-100/90 px-3 py-1 text-sm font-semibold text-rust-700 shadow-sm ring-1 ring-rust-200">
              <span className="text-base">₹</span>
              <span className="ml-1">{Number(trip.price).toLocaleString("en-IN", { maximumFractionDigits: 0 })}</span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-ink-300">
                Per person · incl. GST
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn-primary ml-auto flex-shrink-0 rounded-full px-4 py-2 text-xs font-semibold"
            data-trip-select={trip.id}
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
}
