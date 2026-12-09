export const BEGINNER_GUIDE_SLUGS = [
  "a-simple-first-strength-week",
  "beginner-strength-workout-at-home",
  "easy-meal-prep-for-your-first-training-week",
] as const;

export function isBeginnerGuide(slug: string) {
  return BEGINNER_GUIDE_SLUGS.some(guideSlug => guideSlug === slug);
}
