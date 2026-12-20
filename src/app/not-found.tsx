import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-cyan">404</p>
      <h1 className="mt-3 font-display text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">That URL is not part of the XRP forecast desk.</p>
      <Link href="/" className="btn-gold mt-8 inline-flex">
        Back to XRP prediction
      </Link>
    </div>
  );
}
