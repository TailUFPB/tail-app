"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="head-scope head-container head-empty">
      <h1>Stories are taking a moment.</h1>
      <p>We couldn’t load HEAD. Please try again.</p>
      <button className="head-button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
