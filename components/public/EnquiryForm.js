"use client";

import { useEffect, useState } from "react";
import { formatCurrency, formatDate, isValidEmail, isValidPhone } from "@/lib/constants";

const GROUP_TYPES = ["Solo", "Couple", "Friends", "Family"];

export default function EnquiryForm({ trips }) {
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    email: "",
    trip_id: "",
    group_type: "Solo",
    preferred_month: "",
    expectations: ""
  });
  const [state, setState] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  // Pre-select trip when an "Enquire" button (.btn[data-trip-select]) is clicked.
  useEffect(() => {
    function onClick(e) {
      const btn = e.target.closest("[data-trip-select]");
      if (!btn) return;
      const id = btn.getAttribute("data-trip-select");
      const el = document.getElementById("enquiry");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      setFields((f) => ({ ...f, trip_id: id }));
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function update(e) {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validate() {
    const next = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) next.name = "Enter your full name.";
    if (!isValidPhone(fields.phone)) next.phone = "Enter a valid 10-digit mobile number.";
    if (!isValidEmail(fields.email)) next.email = "Enter a valid email address.";
    if (!fields.trip_id) next.trip_id = "Please choose a trip.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (state === "loading") return;
    setMessage("");
    if (!validate()) {
      setState("error");
      return;
    }

    setState("loading");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields)
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setState("error");
        setMessage(json?.error || "We couldn't submit your enquiry. Please try again.");
        return;
      }
      setState("success");
      setMessage(json?.message || "Thanks! Our team will reach out to you within 24 hours.");
      setFields({
        name: "",
        phone: "",
        email: "",
        trip_id: "",
        group_type: "Solo",
        preferred_month: "",
        expectations: ""
      });
    } catch (err) {
      setState("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  if (state === "success") {
    return (
      <section className="relative overflow-hidden rounded-[2rem] bg-ink-950/95 px-6 py-10 shadow-2xl shadow-black/30 sm:px-8" role="status">
        <div className="pointer-events-none absolute -left-10 top-8 h-28 w-28 rounded-full bg-rust-500/20 blur-3xl" />
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-nomyellow-200 shadow-lg shadow-black/10">
            <svg className="h-8 w-8 text-ink-900" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.9 0z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="mt-5 text-3xl font-display font-semibold text-cream-100">Your enquiry is on the way</h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-cream-200">{message}</p>
          <button
            type="button"
            onClick={() => setState("idle")}
            className="mt-8 inline-flex rounded-full bg-rust-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-rust-500/20 hover:bg-rust-600 focus:outline-none focus:ring-2 focus:ring-rust-200"
          >
            Enquire about another trip
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-ink-950/95 px-5 py-7 shadow-2xl shadow-black/30 sm:px-8 sm:py-10">
      <div className="pointer-events-none absolute -left-10 top-8 h-36 w-36 rounded-full bg-rust-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-8 h-44 w-44 rounded-full bg-nomyellow-200/20 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 shadow-[0_24px_80px_-50px_rgba(255,255,255,0.25)] backdrop-blur-sm sm:p-8">
          <span className="inline-flex rounded-full bg-rust-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-sm">
            Start your trip
          </span>
          <h2 className="mt-6 text-3xl font-display font-semibold leading-tight text-cream-100 sm:text-4xl">
            Plan your enquiry with a premium Nomichi touch
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-cream-200 sm:text-base">
            Tell us your travel style, dates and group type — we&apos;ll pair you with the best open departures, pricing, and group availability.
          </p>

          <div className="mt-8 grid gap-4 text-sm text-cream-200 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-4">
              <p className="font-semibold text-cream-100">Fast response</p>
              <p className="mt-1 text-xs text-cream-300">Our travel team replies within 24 hours.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-ink-900/70 p-4">
              <p className="font-semibold text-cream-100">No hidden fees</p>
              <p className="mt-1 text-xs text-cream-300">Your enquiry is free—transparent pricing only.</p>
            </div>
          </div>
        </div>

        <form
          id="enquiry"
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-cream-100/95 p-6 shadow-[0_24px_120px_-80px_rgba(213,93,39,0.9)] sm:p-8"
        >
          <div className="absolute left-0 top-0 h-24 w-full bg-gradient-to-r from-rust-500 via-nomyellow-200 to-cream-100 opacity-10" />
          <div className="relative grid gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-ink-800 mb-2">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={120}
                autoComplete="name"
                value={fields.name}
                onChange={update}
                className={`w-full rounded-3xl border px-4 py-3 text-sm text-ink-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-rust-500 ${errors.name ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-sand-200"}`}
                placeholder="e.g. Abhijeet Shukla"
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-ink-800 mb-2">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={update}
                  className={`w-full rounded-3xl border px-4 py-3 text-sm text-ink-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-rust-500 ${errors.phone ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-sand-200"}`}
                  placeholder="Mobile number"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-ink-800 mb-2">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={fields.email}
                  onChange={update}
                  className={`w-full rounded-3xl border px-4 py-3 text-sm text-ink-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-rust-500 ${errors.email ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-sand-200"}`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="trip_id" className="block text-sm font-semibold text-ink-800 mb-2">Select trip</label>
              <select
                id="trip_id"
                name="trip_id"
                required
                value={fields.trip_id}
                onChange={update}
                className={`w-full rounded-3xl border px-4 py-3 text-sm text-ink-900 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-rust-500 ${errors.trip_id ? "border-red-400 focus:border-red-400 focus:ring-red-200" : "border-sand-200"}`}
              >
                <option value="" disabled>— Choose a destination —</option>
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {t.destination} · {formatDate(t.start_date)} · {formatCurrency(t.price)}
                  </option>
                ))}
              </select>
              {errors.trip_id && <p className="mt-1 text-xs text-red-600">{errors.trip_id}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="group_type" className="block text-sm font-semibold text-ink-800 mb-2">Group type</label>
                <select
                  id="group_type"
                  name="group_type"
                  required
                  value={fields.group_type}
                  onChange={update}
                  className="w-full rounded-3xl border border-sand-200 px-4 py-3 text-sm text-ink-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-rust-500"
                >
                  {GROUP_TYPES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="preferred_month" className="block text-sm font-semibold text-ink-800 mb-2">Preferred month</label>
                <input
                  id="preferred_month"
                  name="preferred_month"
                  type="text"
                  maxLength={40}
                  value={fields.preferred_month}
                  onChange={update}
                  className="w-full rounded-3xl border border-sand-200 px-4 py-3 text-sm text-ink-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-rust-500"
                  placeholder="e.g. July 2026"
                />
              </div>
            </div>

            <div>
              <label htmlFor="expectations" className="block text-sm font-semibold text-ink-800 mb-2">What are you hoping for?</label>
              <textarea
                id="expectations"
                name="expectations"
                rows={5}
                maxLength={2000}
                value={fields.expectations}
                onChange={update}
                className="w-full rounded-[1.5rem] border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-rust-500"
                placeholder="Share your travel mood, must-haves, or adventure goals."
              />
            </div>

            {state === "error" && message && (
              <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={state === "loading"}
              className="inline-flex w-full items-center justify-center rounded-full bg-ink-800 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-cream-100 shadow-lg shadow-rust-500/20 transition hover:bg-ink-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {state === "loading" ? "Sending…" : "Send enquiry"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
