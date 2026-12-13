import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-6 py-28">
      <p className="font-data text-[10px] uppercase tracking-[0.25em] text-gold-bright">404</p>
      <h1 className="mt-4 text-5xl">Page not found</h1>
      <p className="mt-4 text-ink-muted">
        That address is not on the IEDF website. The page may have moved, or the link may be incomplete.
      </p>
      <Link href="/en" className="mt-8 text-gold-bright underline-offset-4 hover:underline">
        Back to the home page
      </Link>
    </main>
  );
}
