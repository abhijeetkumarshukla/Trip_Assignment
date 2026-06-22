import Image from "next/image";
import Link from "next/link";
import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Sign in · Nomichi Trip Desk" };

export default async function LoginPage({ searchParams }) {
  const redirectParam = typeof searchParams?.redirect === "string" ? searchParams.redirect : null;
  const safeRedirect = redirectParam && redirectParam.startsWith("/admin") ? redirectParam : "/admin";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-br from-ink-500 via-olive-500 to-ink-600" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(213,93,39,0.5) 0, transparent 40%), radial-gradient(circle at 80% 75%, rgba(255,254,0,0.15) 0, transparent 45%)"
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 rounded-[2rem] border border-white/10 bg-cream-100/90 p-8 shadow-2xl shadow-ink-900/10 backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-center">
            <Image
              src="https://www.thenomichi.com/Logo-Rust-cropped.svg"
              alt="Nomichi logo"
              width={160}
              height={40}
              className="h-10 w-auto rounded-lg object-contain"
            />
          </div>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-rust-500">Admin sign in</p>
            <h1 className="mt-3 text-3xl font-semibold text-ink-900">Welcome back</h1>
            <p className="mt-2 text-sm text-ink-500">Access the Nomichi Trip Desk to manage leads, trips, and follow-up messages.</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-ink-100/40 bg-white/95 p-8 shadow-2xl shadow-ink-900/5 backdrop-blur-xl">
          <LoginForm redirectPath={safeRedirect} />
        </div>

        <p className="mt-6 text-center text-xs text-cream-200/80">
          <Link href="/" className="font-medium text-cream-100 underline-offset-2 hover:text-white hover:underline">← Back to the website</Link>
        </p>
      </div>
    </main>
  );
}
