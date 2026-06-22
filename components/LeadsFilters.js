"use client";

import { useState } from "react";
import { LEAD_STATUSES } from "@/lib/constants";

export default function LeadsFilters({ trips, initialQ, initialTrip, initialStatus, initialOwner }) {
  const [q, setQ] = useState(initialQ || "");
  const [trip, setTrip] = useState(initialTrip || "");
  const [status, setStatus] = useState(initialStatus || "");
  const [owner, setOwner] = useState(initialOwner || "");

  function submit() {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (trip) params.set("trip", trip);
    if (status) params.set("status", status);
    if (owner) params.set("owner", owner);
    window.location.search = params.toString();
  }

  function reset() {
    setQ("");
    setTrip("");
    setStatus("");
    setOwner("");
    window.location.search = "";
  }

  const hasFilters = q || trip || status || owner;

  return (
    <section className="rounded-[2rem] border border-ink-100/15 bg-white p-5 shadow-sm shadow-ink-200/5">
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="filter-q" className="label">Search leads</label>
            <div className="relative">
              <input
                id="filter-q"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
                placeholder="Search name, phone, or email"
                className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-12 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
              />
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-300">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M9 3a6 6 0 105.3 8.8l3 3a1 1 0 001.4-1.4l-3-3A6 6 0 009 3zm-4 6a4 4 0 118 0 4 4 0 01-8 0z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="filter-trip" className="label">Trip</label>
            <select
              id="filter-trip"
              value={trip}
              onChange={(e) => setTrip(e.target.value)}
              className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-4 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
            >
              <option value="">All trips</option>
              {trips.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="filter-status" className="label">Status</label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-4 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
            >
              <option value="">All statuses</option>
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-owner" className="label">Owner</label>
            <select
              id="filter-owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="input w-full rounded-[1.5rem] border-ink-100/70 bg-cream-50 px-4 py-3 text-sm text-ink-700 shadow-sm focus:border-rust-400 focus:ring-2 focus:ring-rust-100"
            >
              <option value="">All owners</option>
              <option value="unassigned">Unassigned</option>
              <option value="assigned">Assigned</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-500">
          {hasFilters ? "Filters are active. Refine your search or clear them." : "Search across leads, trips, and status."}
        </p>
        <div className="flex flex-wrap gap-3">
          {hasFilters ? (
            <button type="button" onClick={reset} className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-600 transition hover:bg-cream-50">
              Clear filters
            </button>
          ) : null}
          <button type="button" onClick={submit} className="rounded-full bg-rust-500 px-4 py-2 text-sm font-semibold text-cream-100 transition hover:bg-rust-600">
            Apply filters
          </button>
        </div>
      </div>
    </section>
  );
}
