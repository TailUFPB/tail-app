"use client";
export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <main className="head-scope head-container head-empty">
      <h1>The workspace couldn’t load.</h1>
      <p>Your saved stories are still there. Try again in a moment.</p>
      <button className="head-button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
