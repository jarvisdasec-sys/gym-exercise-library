export const ROUTES = {
  home: "/",
  exercises: "/exercises",
  start: "/start",
  plus: "/plus",
  instagram: "/instagram",
  workouts: "/workouts",
  groupWorkouts: "/workouts/groups",
  wod: "/wod",
  cardio: "/cardio",
  mobility: "/mobility",
  nutrition: "/nutrition",
  calculators: "/calculators",
  education: "/learn",
  blog: "/blog",
  blogContribute: "/blog/contribute",
  saved: "/saved",
  account: "/account",
  stickers: "/stickers",
  workoutTools: "/workouts/tools",
  workoutBuilder: "/workouts/builder",
  mealBuilder: "/nutrition/builder",
  mealPrep: "/nutrition/meal-prep",
  tracker: "/nutrition/tracker",
} as const;

export const LEGACY_ROUTE_REDIRECTS = {
  "/physical-fitness/running": ROUTES.cardio,
  "/fitness/warm-up-and-cooldown": ROUTES.mobility,
  "/fitness-calculators/bmi": "/calculators#bmi",
  "/fitness-calculators": ROUTES.calculators,
  "/fitness": ROUTES.education,
  "/workouts/today": ROUTES.wod,
  "/resources": ROUTES.education,
  "/app": `${ROUTES.start}#btb-app`,
  "/downloads": ROUTES.stickers,
  "/nutrition/foods": ROUTES.nutrition,
  "/nutrition/education": ROUTES.education,
  "/nutrition/grocery-planner": ROUTES.mealPrep,
  "/nutrition/search": ROUTES.nutrition,
} as const;

export const RETIRED_ROUTE_REDIRECTS = {
  ...LEGACY_ROUTE_REDIRECTS,
  "/app-features": ROUTES.home,
} as const;

export const BLOG_ARTICLE_PATH = "/blog/:slug";

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
