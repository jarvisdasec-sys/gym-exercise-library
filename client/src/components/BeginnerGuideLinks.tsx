import { ArrowRight } from "lucide-react";
import { BEGINNER_GUIDES } from "../lib/beginnerGuides";

const guideLabels = ["01 / AT THE GYM", "02 / AT HOME", "03 / IN THE KITCHEN"];

export function BeginnerGuideLinks() {
  return (
    <section className="growth-section" aria-labelledby="beginner-guides-title">
      <div className="growth-wrap">
        <p className="growth-kicker">FIRST-WEEK GUIDES</p>
        <h2 id="beginner-guides-title">What’s your first step?</h2>
        <p className="growth-lead">
          Plan your first gym visit, try a short workout at home, or prep a few
          lunches. Pick what would make this week easier.
        </p>
        <ul className="mt-8 grid list-none gap-4 p-0 md:grid-cols-3">
          {BEGINNER_GUIDES.map((guide, i) => (
            <li key={guide.slug} className="min-w-0">
              <a
                href={`/blog/${guide.slug}`}
                className="group flex h-full flex-col gap-3 border border-white/15 bg-white/[.03] p-5 transition-colors hover:border-lime focus-visible:outline-2 focus-visible:outline-lime"
              >
                <span className="growth-kicker">{guideLabels[i]}</span>
                <span className="display text-xl font-bold leading-tight text-white">
                  {guide.title}
                </span>
                <span className="text-sm text-white/70">{guide.summary}</span>
                <span
                  className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-lime"
                  aria-hidden="true"
                >
                  Read the guide <ArrowRight className="size-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
