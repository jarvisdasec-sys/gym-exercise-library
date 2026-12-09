import { useEffect } from "react";
import { APP_STORE_URL, PLANNER_URL } from "../lib/growth";
import { INSTAGRAM_URL } from "../lib/social";
import { EXERCISES } from "../lib/exercises";
import {
  StarterPlanPromo,
  STARTER_PDF_URL,
  STARTER_PLAN_URL,
} from "./StarterPlanPromo";
import { GoalBasedStartPathway } from "./GoalBasedStartPathway";
import { BeginnerGuideLinks } from "./BeginnerGuideLinks";
import { HomepagePromoVideo } from "./HomepagePromoVideo";

const FEATURED_PLATES = [
  "barbell-bench-press",
  "lat-pulldown",
  "leg-press",
  "dumbbell-lateral-raise",
]
  .map(slug => EXERCISES.find(exercise => exercise.slug === slug))
  .filter(exercise => exercise !== undefined);

export function GrowthContent({
  page = "home",
  plannerUrl = PLANNER_URL,
}: {
  page?: "home" | "start" | "plus";
  plannerUrl?: string;
}) {
  useEffect(() => {
    if (page !== "start" || !window.location.hash) return;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(targetId)
        ?.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [page]);

  if (page === "start")
    return (
      <main className="growth-main">
        <section className="growth-section growth-intro">
          <div className="growth-wrap">
            <p className="growth-kicker">YOUR FIRST STEP / NO PAYMENT NEEDED</p>
            <h1>
              Start small.
              <br />
              <em>Make it repeatable.</em>
            </h1>
            <p className="growth-lead">
              Choose what matters most right now. Get a practical first-week
              path with small steps you can adapt to your real life.
            </p>
          </div>
        </section>
        <GoalBasedStartPathway recipePlannerUrl={plannerUrl} />
        <StarterPlanPromo />
        <BeginnerGuideLinks />
        <section className="growth-section">
          <div className="growth-wrap growth-split">
            <div>
              <p className="growth-kicker">A PLAN YOU CAN WRITE DOWN</p>
              <h2>
                One week.
                <br />
                <em>One useful worksheet.</em>
              </h2>
              <p className="growth-lead">
                Choose training days, list meals, plan your prep session and
                write the groceries you need. No email gate. No hidden trial.
              </p>
              <a
                className="growth-action"
                href="/downloads/btb-weekly-starter.html"
                target="_blank"
                rel="noreferrer"
              >
                Open printable starter worksheet ↗
              </a>
              <p className="growth-fine">
                Use your browser's Print option to save it as a PDF.
              </p>
            </div>
            <div className="growth-paper">
              <span className="growth-kicker">BTB / WEEKLY STARTER</span>
              <h3>Prepare for your real life.</h3>
              <ol>
                <li>Pick a manageable schedule.</li>
                <li>Choose meals you'll actually make.</li>
                <li>Check your pantry before shopping.</li>
                <li>Plan safe storage and a second prep session.</li>
              </ol>
              <p>
                General education—not a personalized clinical or training
                prescription.
              </p>
            </div>
          </div>
        </section>
        <section id="btb-app" className="growth-section scroll-mt-32">
          <div className="growth-wrap growth-split">
            <div>
              <p className="growth-kicker">ON YOUR PHONE</p>
              <h2>
                The BTB app.
                <br />
                <em>Available now.</em>
              </h2>
              <p className="growth-lead">
                Explore the separate BTB Fitness & Health app on the App Store.
                The browser Meal Planner and app do not currently share an
                account or synchronized records.
              </p>
              <a
                className="growth-action"
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
              >
                View the exact App Store listing ↗
              </a>
            </div>
            <div>
              <p className="growth-kicker">A QUESTION BEFORE YOU START?</p>
              <h3>Tell BTB what you need.</h3>
              <p>
                Ask about the tools, educational support, or a gym partnership.
                You can prepare an email below without joining a mailing list.
              </p>
              <a href="#btb-inquiry" className="growth-action">
                Prepare an inquiry →
              </a>
            </div>
          </div>
        </section>
      </main>
    );
  if (page === "plus")
    return (
      <main className="growth-main">
        <section className="growth-section growth-intro">
          <div className="growth-wrap">
            <p className="growth-kicker">BTB PLUS / PROPOSED MEMBERSHIP</p>
            <h1>
              A clearer week.
              <br />
              <em>
                Not another subscription
                <br />
                you forget to use.
              </em>
            </h1>
            <p className="growth-lead">
              We're exploring a future BTB membership built around consistent
              training and meal prep. Tell us which help you would actually use.
            </p>
            <div className="growth-notice">
              <strong>Research stage—not a paid offer.</strong>
              <p>
                No subscription is available here. No payment, trial, or
                automatic renewal. Current web tools remain free and the Meal
                Planner remains browser-local.
              </p>
            </div>
            <div className="growth-paths">
              <article className="growth-path">
                <span className="growth-index">AVAILABLE NOW / FREE</span>
                <h2>Put the tools to work.</h2>
                <p>
                  Exercise guides, training education, recipe-week tools, local
                  saved weeks, prep and shopping.
                </p>
                <a className="growth-action" href={plannerUrl}>
                  Try the planner ↗
                </a>
              </article>
              <article className="growth-path">
                <span className="growth-index">PROPOSED / NOT AVAILABLE</span>
                <h2>Continuity across devices.</h2>
                <p>
                  Secure saved plans and shared household coordination are
                  potential future additions—not existing features.
                </p>
              </article>
              <article className="growth-path">
                <span className="growth-index">PROPOSED / NOT AVAILABLE</span>
                <h2>Guided implementation.</h2>
                <p>
                  Fresh program collections and clearly scoped group
                  walkthroughs. Availability and pricing would be confirmed
                  before launch.
                </p>
              </article>
            </div>
            <a className="growth-action" href="#btb-inquiry">
              Tell us what you'd value →
            </a>
          </div>
        </section>
        <section className="growth-section">
          <div className="growth-wrap">
            <p className="growth-kicker">NO PRESSURE TO UPGRADE</p>
            <h2>
              Useful free tools
              <br />
              <em>stay useful.</em>
            </h2>
            <p className="growth-lead">
              Try the existing resources first. A future membership would need
              to earn its place in your routine; there is no promised launch
              date or outcome.
            </p>
            <a className="growth-secondary" href="/start">
              Start with the free tools →
            </a>
          </div>
        </section>
      </main>
    );
  const tools = [
    {
      title: "Workouts",
      description:
        "Find a session for today or build one around your time and equipment.",
      href: "/workouts",
      label: "Browse workouts",
      extra: { href: "/wod", label: "Today's workout" },
    },
    {
      title: "Meal planning",
      description:
        "Pick recipes and turn them into a shopping and prep list. Your plan stays in this browser.",
      href: plannerUrl,
      label: "Open the Meal Planner",
      extra: { href: "/nutrition/meal-prep", label: "Meal prep guide" },
    },
    {
      title: "Fitness education",
      description:
        "Learn the basics of strength, cardio, recovery and nutrition at your own pace.",
      href: "/learn",
      label: "Explore education",
      extra: { href: "/blog", label: "Read the blog" },
    },
    {
      title: "Group workouts",
      description:
        "Plan a session with friends and see what's coming up over the next 15 days.",
      href: "/workouts/groups",
      label: "Explore group workouts",
    },
    {
      title: "BTB on iPhone",
      description:
        "Track workouts and nutrition in the separate iOS app. Web planner data does not sync with the app.",
      href: APP_STORE_URL,
      label: "View BTB on the App Store",
      external: true,
    },
    {
      title: "BTB community",
      description:
        "Watch form breakdowns and find practical tips for your next session.",
      href: "/instagram",
      label: "Watch BTB clips",
      extra: {
        href: INSTAGRAM_URL,
        label: "Follow BTB on Instagram",
        external: true,
      },
    },
  ];
  return (
    <main className="growth-main growth-home" id="main-content">
      <section className="growth-hero" aria-labelledby="home-title">
        <img
          className="growth-hero-photo"
          src="/images/site/btb-movement-index-hero-optimized.webp"
          alt=""
          fetchPriority="high"
        />
        <div className="growth-hero-shade" />
        <div className="growth-wrap growth-hero-content">
          <p className="growth-kicker">FOR NEW &amp; RETURNING EXERCISERS</p>
          <h1 id="home-title">
            Build your first
            <br />
            <em>consistent week.</em>
          </h1>
          <p className="growth-lead">
            A free 7-day plan for adults with simple gym or home workouts, meal
            prep, and recovery. Start where you are and go at your own pace.
          </p>
          <div className="growth-actions">
            <a href={STARTER_PLAN_URL} className="growth-action">
              Get the free 7-day plan <span aria-hidden="true">→</span>
            </a>
            <a href="/exercises" className="growth-secondary">
              Explore the Exercise Library <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="growth-fine">
            Free web plan + printable PDF. No account or email signup needed.
          </p>
        </div>
      </section>
      <BeginnerGuideLinks />
      <section
        id="exercise-preview"
        className="growth-section"
        aria-labelledby="exercise-preview-title"
      >
        <div className="growth-wrap">
          <div className="growth-section-heading">
            <div>
              <p className="growth-kicker">
                EXERCISE LIBRARY / {EXERCISES.length} GUIDES
              </p>
              <h2 id="exercise-preview-title">
                Learn the movement. <em>Own the form.</em>
              </h2>
              <p>
                Check your setup, follow the form cues, and see what to avoid.
              </p>
            </div>
            <a href="/exercises#exercise-results" className="growth-text-link">
              Browse all {EXERCISES.length} exercises{" "}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </a>
          </div>
          <ul className="growth-exercise-grid">
            {FEATURED_PLATES.map(exercise => (
              <li key={exercise.slug}>
                <a
                  href={`/e/${exercise.slug}`}
                  className="growth-exercise-card"
                >
                  <img
                    src={exercise.image}
                    alt=""
                    width={400}
                    height={500}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <span className="growth-kicker">{exercise.category}</span>
                    <h3>{exercise.name}</h3>
                    <p>
                      {exercise.difficulty} · {exercise.equipment}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className="growth-section growth-explore"
        aria-labelledby="explore-btb-title"
      >
        <div className="growth-wrap">
          <p className="growth-kicker">BEYOND THE FIRST WEEK</p>
          <h2 id="explore-btb-title">
            Explore <em>BTB.</em>
          </h2>
          <ul className="growth-explore-grid">
            {tools.map(
              ({ title, description, href, label, external, extra }) => (
                <li
                  key={href}
                  id={href === APP_STORE_URL ? "btb-app" : undefined}
                >
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div>
                    <a
                      href={href}
                      className="growth-text-link"
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {label}{" "}
                      <span className="ml-1" aria-hidden="true">
                        {external ? "↗" : "→"}
                      </span>
                      {external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </a>
                    {extra && (
                      <a
                        href={extra.href}
                        className="growth-text-link"
                        target={extra.external ? "_blank" : undefined}
                        rel={extra.external ? "noopener noreferrer" : undefined}
                      >
                        {extra.label}{" "}
                        <span className="ml-1" aria-hidden="true">
                          {extra.external ? "↗" : "→"}
                        </span>
                        {extra.external && (
                          <span className="sr-only"> (opens in a new tab)</span>
                        )}
                      </a>
                    )}
                  </div>
                </li>
              )
            )}
          </ul>
        </div>
      </section>
      <section
        id="btb-reading-room"
        className="growth-section"
        aria-label="About BTB"
      >
        <div className="growth-wrap growth-about">
          <div>
            <p className="growth-kicker">MEET THE CREATOR / JARVIS DIXON</p>
            <h2>
              Behind <em>BTB.</em>
            </h2>
            <div className="growth-book">
              <img
                src="/images/books/btb-volume-1.jpg"
                alt="Cover of BTB: The Foundation of Fitness and Health"
                width={120}
                height={180}
                loading="lazy"
              />
              <div>
                <p>
                  Jarvis Dixon created BTB to turn the ideas in{" "}
                  <i>BTB: The Foundation of Fitness and Health</i> into
                  practical steps for training and nutrition.
                </p>
                <a
                  href="/BTB_Chapter_1.pdf"
                  download
                  className="growth-text-link"
                >
                  Download Free Chapter 1 (PDF) ↓
                </a>
                <a
                  href="https://www.amazon.com/dp/B0HCMVK5ZN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="growth-text-link"
                >
                  Explore the full book ↗{" "}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
          <HomepagePromoVideo />
        </div>
      </section>
      <section className="growth-section" aria-labelledby="home-faq-title">
        <div className="growth-wrap growth-split items-start">
          <div>
            <p className="growth-kicker">BEFORE YOU START</p>
            <h2 id="home-faq-title">
              A few common <em>questions.</em>
            </h2>
            <a className="growth-text-link" href="/start#btb-inquiry">
              Ask BTB a question →
            </a>
          </div>
          <div className="growth-faq">
            <details>
              <summary>Do I need to pay to start?</summary>
              <p>
                No. The 7-day plan, PDF and current web tools are free. No
                account or email signup is needed for the starter plan.
              </p>
            </details>
            <details>
              <summary>Do I need a gym membership?</summary>
              <p>
                No. The plan includes equipment-light home workouts as well as
                gym options. Pick what works for you and adapt it to your
                current ability.
              </p>
            </details>
            <details>
              <summary>
                Is this personalized medical or nutrition advice?
              </summary>
              <p>
                No. BTB provides general education. Speak with a qualified
                professional for individual health, injury or clinical dietary
                needs.
              </p>
            </details>
            <details>
              <summary>
                Will my planner data follow me to another device?
              </summary>
              <p>
                No. The web Meal Planner stores records in your browser. Export
                your records before clearing browser data. The separate BTB app
                does not share planner data.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section
        className="growth-section growth-final"
        aria-labelledby="home-final-title"
      >
        <div className="growth-wrap">
          <p className="growth-kicker">
            ONE WEEK. ONE MANAGEABLE STEP AT A TIME.
          </p>
          <h2 id="home-final-title">
            Ready for <em>day one?</em>
          </h2>
          <div className="growth-actions">
            <a className="growth-action" href={STARTER_PLAN_URL}>
              Get the free 7-day plan <span aria-hidden="true">→</span>
            </a>
            <a
              className="growth-secondary"
              href={STARTER_PDF_URL}
              download="BTB-7-Day-Starter-Plan.pdf"
            >
              Download the PDF <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
