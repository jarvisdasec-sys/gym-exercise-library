import { Link } from "wouter";
import { SiteNav } from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="growth-main">
        <section className="growth-section">
          <div className="growth-wrap">
            <p className="growth-kicker">404 / PAGE NOT FOUND</p>
            <h1>
              This BTB page <em>isn’t available.</em>
            </h1>
            <p className="growth-lead">
              The address may have changed, or the page may no longer exist.
            </p>
            <div className="growth-actions">
              <Link className="growth-action" href="/">
                Go to BTB home →
              </Link>
              <Link className="growth-secondary" href="/blog">
                Browse the blog →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
