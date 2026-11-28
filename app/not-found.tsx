import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page not-found">
      <p className="eyebrow">404</p>
      <h1>This frame is empty.</h1>
      <Link href="/portfolio" className="button">See the portfolio</Link>
    </main>
  );
}
