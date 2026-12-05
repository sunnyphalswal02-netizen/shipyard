import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">Wrong turn?</p>
      <h1>This trail ends here.</h1>
      <p>We couldn&apos;t find that product, but there are plenty more to explore.</p>
      <Link className="button button--dark" href="/">
        Back to the collection <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
