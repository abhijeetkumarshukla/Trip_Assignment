import Image from "next/image";
import Link from "next/link";
import { signOut } from "@/lib/actions";

export default function AdminHeader({ user }) {
  const email = user?.email || "Admin";
  const initials = email.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100/20 bg-white/80 shadow-sm shadow-ink-200/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link href="/admin" className="flex items-center gap-3 rounded-3xl bg-cream-100 px-3 py-2 transition hover:bg-cream-200">
            <Image
              src="https://www.thenomichi.com/Logo-Rust-cropped.svg"
              alt="Nomichi logo"
              width={160}
              height={40}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold text-ink-900">Nomichi Trip Desk</span>
            <span className="text-xs uppercase tracking-[0.35em] text-ink-400">Admin panel</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <nav className="flex flex-wrap items-center gap-2">
            <Link href="/admin" className="rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-600 transition hover:border-rust-200 hover:text-ink-900">
              Dashboard
            </Link>
            <Link href="/admin/leads" className="rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-600 transition hover:border-rust-200 hover:text-ink-900">
              Leads
            </Link>
            <Link href="/admin/trips" className="rounded-full border border-ink-100 bg-white px-4 py-2 text-sm font-medium text-ink-600 transition hover:border-rust-200 hover:text-ink-900">
              Trips
            </Link>
          </nav>
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-950 px-4 py-2 text-sm font-semibold text-cream-100 transition hover:bg-ink-800"
              title={`Signed in as ${email}`}
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rust-500 text-[10px] font-bold text-cream-100">
                {initials}
              </span>
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
