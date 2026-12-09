import type { BlogPost } from "./blog";

const CDC = {
  label: "CDC: Adding Physical Activity as an Adult",
  href: "https://www.cdc.gov/physical-activity-basics/adding-adults/index.html",
};

export const BEGINNER_GUIDES: BlogPost[] = [
  {
    slug: "a-simple-first-strength-week",
    category: "Weight Lifting",
    title: "First week back at the gym: a beginner strength plan",
    summary:
      "Plan two manageable gym visits, pick weights you can control, and adjust your second session based on how the first one feels.",
    author: "BTB Fitness & Health",
    readTime: 4,
    image: "/images/site/btb-workouts-hero-optimized.webp",
    imageAlt: "Illustrated strength session on the BTB gym floor",
    sections: [
      {
        heading: "Put two short gym visits on your calendar",
        paragraphs: [
          "If you’re starting or returning after time away, your first gym week is a chance to practice, not a test of what you can lift. Try two short full-body sessions on nonconsecutive days, such as Tuesday and Friday. If you only have time or energy for one, do that one and plan the next visit before you leave.",
          "On days between sessions, take an easy walk if you feel like moving, or take a rest day. Keep the plan flexible enough that a missed day doesn’t turn into a missed week.",
        ],
      },
      {
        heading: "Try this first gym session",
        paragraphs: [
          "Begin with a few minutes of easy walking. For each exercise below, try one set of about 6–10 comfortable reps with a light weight. Stop the set while you could still do a few clean reps; rest until you feel ready for the next exercise. Ask gym staff to show you unfamiliar equipment.",
        ],
        bullets: [
          "Leg press: Choose a light setting and bend only as far as you can comfortably control the return.",
          "Machine chest press: Adjust the seat so the handles start near chest level. Push and return without bouncing.",
          "Lat pulldown: Bring the bar toward your upper chest without jerking or pulling it behind your head.",
        ],
      },
      {
        heading: "Use the first visit to plan the second",
        paragraphs: [
          "Write down your machines, seat settings, weights, and how the session felt. Repeat those choices on visit two if you recovered comfortably. If the first session felt too hard, lower the weight, do fewer reps, or move the second visit back a day. Don’t try to match what you lifted before the break.",
          "Stop an exercise if it causes sharp or worsening pain. Build up in small steps once the routine feels comfortable, instead of adding weight and more sets at the same time.",
        ],
      },
    ],
    resources: [
      { label: "BTB leg press form guide", href: "/e/leg-press" },
      {
        label: "BTB machine chest press form guide",
        href: "/e/machine-chest-press",
      },
      { label: "BTB lat pulldown form guide", href: "/e/lat-pulldown" },
      CDC,
    ],
  },
  {
    slug: "beginner-strength-workout-at-home",
    category: "Weight Lifting",
    title: "Beginner strength workout at home: four simple moves",
    summary:
      "Try a short full-body routine with a sturdy chair, a wall, and an optional light backpack. Start with one round you can repeat.",
    author: "BTB Fitness & Health",
    readTime: 4,
    image: "/images/site/btb-home-strength-guide.jpg",
    imageAlt: "BTB movement and mobility illustration",
    sections: [
      {
        heading: "Set up a small space and start with one round",
        paragraphs: [
          "Clear enough floor space to stand and move without tripping. Use a sturdy chair with no wheels; place it against a wall so it can’t slide. Walk or march gently for a few minutes. Then try one round of the moves below, resting as long as you need between them.",
        ],
      },
      {
        heading: "Four moves to practice",
        paragraphs: [
          "Start with 5–8 comfortable reps per move (per side for the row). Fewer is fine. Move slowly enough to control the return, and leave a few reps in reserve rather than pushing to exhaustion.",
        ],
        bullets: [
          "Chair sit-to-stand: Put both feet flat on the floor. Stand from the chair, then sit back down slowly. Use light hand support if you need it.",
          "Wall push-up: Put your palms on the wall at chest height. Bend your elbows to move toward the wall, then push away. Step closer for an easier version.",
          "Hip hinge: With soft knees, send your hips back as if closing a drawer behind you, then stand tall. Keep the range small and comfortable.",
          "Optional supported row: Steady one hand on a fixed counter. With the other, draw a light, securely zipped backpack toward your ribs, then lower it. Start empty to practice, or skip this move if the setup isn’t stable.",
        ],
      },
      {
        heading: "Repeat before you make it harder",
        paragraphs: [
          "Write down the version you tried and which moves felt comfortable. If you recovered well, repeat the same round after a rest day. When that feels easy to repeat, add a rep or two to one move or add a second round—not both at once.",
          "If something hurts sharply or the setup feels unstable, stop and change the movement instead of working through it. You can start with just the moves that feel manageable.",
        ],
      },
    ],
    resources: [CDC],
  },
  {
    slug: "easy-meal-prep-for-your-first-training-week",
    category: "Health",
    title: "Easy meal prep for your first week of workouts",
    summary:
      "Prep two or three lunches from one grocery list, use ingredients in more than one meal, and store leftovers safely.",
    author: "BTB Fitness & Health",
    readTime: 4,
    image: "/images/site/btb-meal-prep-guide.jpg",
    imageAlt: "BTB meal preparation illustration",
    sections: [
      {
        heading: "Plan two or three lunches, not all seven days",
        paragraphs: [
          "Start by looking at your calendar. If your busiest days are Monday through Wednesday, prep those lunches and leave the rest of the week flexible. Choose one protein, one base, and one or two vegetables you already enjoy. Check what you have at home before making a grocery list.",
        ],
      },
      {
        heading: "An example grocery list that makes more than one meal",
        paragraphs: [
          "Try a chickpea and rice bowl for one lunch and a chickpea wrap for another. Buy only what fits the meals you’ve planned. Swap ingredients for your preferences, budget, or dietary needs; there’s no special workout food required to use this template.",
        ],
        bullets: [
          "Protein: canned chickpeas, drained and rinsed.",
          "Base: rice and, if you want the wrap version, tortillas.",
          "Vegetables: frozen broccoli for the bowl and cucumber for a crunchy topping or wrap filling.",
          "Flavor: a lemon, olive oil, or a dressing you already have. Keep dressing separate until serving.",
        ],
      },
      {
        heading: "Prep, label, and store",
        paragraphs: [
          "Cook the rice and broccoli according to their package directions. Portion cooked food into shallow containers so it cools quickly. Add a date label and keep the wrap components separate until you’re ready to eat.",
          "USDA recommends refrigerating perishable leftovers within two hours, or one hour when it’s above 90°F (32°C). Keep the fridge at 40°F (4°C) or below. Use refrigerated cooked leftovers within three to four days, or freeze portions sooner if you won’t eat them in that window.",
          "After the first batch, note what you actually ate. Next week, adjust how much you buy before adding a second recipe.",
        ],
      },
    ],
    resources: [
      { label: "BTB meal prep tools", href: "/nutrition/meal-prep" },
      {
        label: "USDA: Leftovers and Food Safety",
        href: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety",
      },
    ],
  },
];
