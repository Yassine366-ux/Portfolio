export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center" aria-busy="true">
      <div role="status" className="flex items-center gap-3 text-sm text-muted">
        <span className="loading-spinner" aria-hidden="true" /> Loading portfolio
      </div>
    </main>
  );
}
