import React from "react";
import { EXERCISE_SEARCH_GUIDES } from "../lib/exerciseSearchGuides";

export function ExerciseSearchDetails({ slug }: { slug: string }) {
  const guide = EXERCISE_SEARCH_GUIDES[slug];
  if (!guide) return null;

  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <section className="border border-white/12 p-5">
        <h2 className="display text-xl font-bold text-white">Muscles worked</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          {guide.muscles}
        </p>
      </section>
      <section className="border border-lime/35 bg-lime/5 p-5">
        <h2 className="display text-xl font-bold text-white">
          Build your first week
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          {guide.next.context}
        </p>
        <a
          href={`/blog/${guide.next.slug}`}
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-lime underline underline-offset-4 hover:text-white"
        >
          {guide.next.label}{" "}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </a>
      </section>
    </div>
  );
}
