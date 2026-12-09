import type { BEGINNER_GUIDE_SLUGS } from "./beginnerGuidePaths";

type SearchGuide = {
  title: string;
  description: string;
  intro: string;
  muscles: string;
  next: {
    slug: (typeof BEGINNER_GUIDE_SLUGS)[number];
    label: string;
    context: string;
  };
};

const gymPlan = {
  slug: "a-simple-first-strength-week",
  label: "First week back at the gym",
} as const;

export const EXERCISE_SEARCH_GUIDES: Readonly<
  Partial<Record<string, SearchGuide>>
> = {
  "barbell-bent-over-row": {
    title: "Barbell Bent-Over Row: Form & Muscles Worked | BTB",
    description:
      "Learn the barbell bent-over row: how to hold the hip hinge, pull toward your lower ribs without jerking, and choose a more supported row if needed.",
    intro:
      "Hinge at your hips, brace, and row the bar toward your lower ribs. Keep your torso angle steady from the first rep to the last; if you have to stand taller to finish the pull, lighten the bar.",
    muscles:
      "Your lats and mid-back muscles pull your upper arms and shoulder blades back. Your biceps help bend the elbows, while your trunk, hips, and hamstrings help hold the hinge.",
    next: {
      ...gymPlan,
      context:
        "New to strength training? The first-week plan starts with machine exercises, including a lat pulldown, so you can practice pulling without holding a barbell hinge.",
    },
  },
  "preacher-curl": {
    title: "Preacher Curl Form: EZ-Bar & Bench Setup | BTB",
    description:
      "Set up the preacher bench for an EZ-bar curl, keep your upper arms on the pad, and lower the bar without dropping into the bottom position.",
    intro:
      "Set the pad so your upper arms can rest on it without shrugging. Curl by bending your elbows, then lower the EZ-bar slowly rather than letting the weight pull your arms straight.",
    muscles:
      "The biceps bend the elbows, with help from the brachialis and forearm muscles. The pad limits upper-arm movement; it does not isolate just one head of the biceps.",
    next: {
      ...gymPlan,
      context:
        "If you're just getting back to the gym, start with the full-body sessions in this plan. Treat curls as optional instead of building the whole session around them.",
    },
  },
  "t-bar-row": {
    title: "How to Do a T-Bar Row: Setup & Form | BTB",
    description:
      "Learn standing T-bar row form, from securing the landmine and choosing your stance to keeping the torso steady. Includes a chest-supported option.",
    intro:
      "On a standing T-bar station or secured landmine, hinge, brace, and pull the handle toward your lower chest or upper abdomen. Use the handle path your setup allows without standing up to finish the rep.",
    muscles:
      "The lats and the muscles between the shoulder blades do most of the pulling, with help from the biceps and rear delts. On a standing setup, your hips and trunk also hold your position.",
    next: {
      ...gymPlan,
      context:
        "Don't have a T-bar station? The first-week plan shows how to build a full gym session with machines, including a lat pulldown.",
    },
  },
  "leg-extension": {
    title: "Leg Extension Machine: Setup, Form & Quads | BTB",
    description:
      "Adjust the leg extension seat and shin pad, line up your knees with the machine pivot, and train your quads with a controlled range of motion.",
    intro:
      "Set the backrest so your knees line up with the machine’s pivot and the roller rests on your lower shins, just above the ankles. Extend your knees smoothly, then lower without dropping the stack.",
    muscles:
      "The quadriceps at the front of your thighs straighten your knees. A leg extension isolates that action; it doesn't work the hips the way a squat or leg press does.",
    next: {
      ...gymPlan,
      context:
        "Use the first-week plan to build a full session around bigger movements, including a leg press, before adding optional machine work.",
    },
  },
  "dumbbell-lateral-raise": {
    title: "How to Do Dumbbell Lateral Raises Correctly | BTB",
    description:
      "Learn dumbbell lateral raise form: lift slightly forward of your sides with soft elbows, skip the swing, and work your side delts with control.",
    intro:
      "Start light. With soft elbows, raise the dumbbells out and slightly forward of your sides. Stop around shoulder height or lower if that's where you can keep the movement smooth without swinging or shrugging.",
    muscles:
      "The side delts do most of the work to raise your upper arms. Other shoulder and upper-back muscles help guide your shoulder blades as the arms move.",
    next: {
      slug: "beginner-strength-workout-at-home",
      label: "Beginner strength workout at home",
      context:
        "Have dumbbells at home? Start with a short full-body routine. You can add lateral raises later if you want extra shoulder work.",
    },
  },
};
