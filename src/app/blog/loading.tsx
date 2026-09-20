export default function Loading() {
  return (
    <main className="head-scope head-container head-loading" aria-busy="true">
      <p>Loading HEAD…</p>
      <div className="head-skeleton" />
      <div className="head-skeleton short" />
    </main>
  );
}
