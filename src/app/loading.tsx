export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="panel h-40 animate-pulse" />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="panel h-28 animate-pulse" />
        <div className="panel h-28 animate-pulse" />
        <div className="panel h-28 animate-pulse" />
      </div>
    </div>
  );
}
