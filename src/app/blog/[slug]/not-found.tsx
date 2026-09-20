import Link from "next/link";
export default function NotFound() {
  return (
    <div className="head-scope head-container head-empty">
      <span className="head-empty-mark">404.</span>
      <h1>This story isn’t here.</h1>
      <p>It may have moved or is no longer published.</p>
      <Link className="head-button" href="/blog">
        Explore HEAD
      </Link>
    </div>
  );
}
