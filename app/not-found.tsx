import Link from "next/link";
export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Looks like this page<br/><em>isn&apos;t here.</em></h1><p>The page you&apos;re looking for may have moved or no longer exists.</p><Link className="button primary" href="/">Back to home <span>↗</span></Link></main>;
}