import type { CategoryId, Exercise } from "@/lib/exercises";

export type ExerciseGuide = {
  setup: string[];
  execution: string[];
  cues: string[];
  mistakes: string[];
  breathing: string;
  tempo: string;
  easier: string;
  harder: string;
  safety: string;
};

const categoryDefaults: Record<CategoryId, Omit<ExerciseGuide, "setup" | "execution" | "cues" | "mistakes" | "easier" | "harder">> = {
  chest: { breathing: "Inhale before the lowering phase; exhale as you press or bring the hands together.", tempo: "Use a controlled 2–3 second lowering phase and keep the working range honest.", safety: "Stop if shoulder position or control changes. Use a load that allows a repeatable range." },
  back: { breathing: "Brace before each repetition, inhale on the return, and exhale as you pull.", tempo: "Pause briefly at the contracted position; do not turn the return into a drop.", safety: "Keep the spine and ribcage controlled. Reduce load when the lower back starts doing the work." },
  legs: { breathing: "Brace before the effort, inhale on the controlled descent, and exhale through the hardest part.", tempo: "Own the descent and keep the bottom position stable before driving up.", safety: "Keep knees and feet tracking consistently. Stop if pain—not effort—changes the movement." },
  shoulders: { breathing: "Keep the ribs stacked, inhale on the return, and exhale through the press or raise.", tempo: "Move smoothly with no swinging or bounce from the lower body.", safety: "Use a pain-free range and avoid forcing overhead positions that change your posture." },
  arms: { breathing: "Keep the trunk quiet, inhale on the lowering phase, and exhale as the elbow extends or flexes.", tempo: "Use a full controlled range; the last few inches should not require momentum.", safety: "Keep the elbow position consistent and stop short of painful joint compression." },
  core: { breathing: "Brace without holding your breath indefinitely; exhale during the hardest part while keeping the trunk organized.", tempo: "Slow down until you can keep the pelvis and ribcage in the intended position.", safety: "Choose the version that lets you control the spine. Quality beats duration or load." },
};

const overrides: Record<string, ExerciseGuide> = {
  "barbell-bent-over-row": {
    setup: [
      "Stand with feet about hip-width apart and the bar over the middle of the foot.",
      "Hinge at the hips with soft knees until the torso is roughly 30–45 degrees to the floor.",
      "Brace the trunk, keep the neck long, and grip the bar just outside the legs.",
    ],
    execution: [
      "Pull the bar toward the lower ribs while keeping the elbows close to the body.",
      "Pause when the bar reaches the torso without shrugging or opening the ribs.",
      "Lower the bar under control until the elbows straighten without losing the hinge.",
    ],
    cues: ["Push the hips back.", "Keep the bar close.", "Drive elbows toward the back pockets.", "Own the return."],
    mistakes: ["Rounding the lower back to reach the floor.", "Jerking the bar with the hips.", "Pulling toward the chest and shrugging.", "Letting the bar drift away from the legs."],
    breathing: "Brace before each pull; exhale as the bar reaches the ribs and inhale on the controlled return.",
    tempo: "1 second up, 1 second pause, 2 seconds down.",
    easier: "Use a chest-supported row or reduce the load until the hinge stays fixed.",
    harder: "Add a strict pause at the ribs or use a Pendlay-row variation only when the setup is repeatable.",
    safety: "Keep the load light enough to maintain a neutral spine and fixed hip hinge. Stop if back position changes or pain appears.",
  },
  "t-bar-row": {
    setup: [
      "Use a dedicated T-bar station or secure the bar in a landmine attachment. Fit the handle and secure the plates before you lift.",
      "Stand on the platform or straddle the bar as the station allows. Bend your knees slightly and hinge at the hips to reach the handle.",
      "Brace and settle into a torso angle you can keep while the handle moves toward you.",
    ],
    execution: [
      "Drive the elbows back and pull the handle toward your lower chest or upper abdomen.",
      "Pause where you can finish the pull without standing taller or shrugging.",
      "Let your arms straighten under control while keeping your feet and torso steady.",
    ],
    cues: ["Keep pressure through both feet.", "Move the elbows, not the hips.", "Lower the handle quietly."],
    mistakes: ["Using a loose bar instead of a secured attachment.", "Standing up to finish each pull.", "Letting the plates crash back down."],
    breathing: "Inhale and brace before pulling. Exhale through the pull or as you finish it, then reset on the return.",
    tempo: "Pull smoothly, pause briefly, then lower in about two seconds.",
    easier: "Use a lighter load or a chest-supported T-bar row. On a supported station, adjust the pad so your chest stays on it throughout the pull.",
    harder: "Add a short pause at the top without changing your torso position before you add weight.",
    safety: "Check the station, handle and collars before lifting. Stop if you can't hold the hinge or if a rep causes pain.",
  },
  "preacher-curl": {
    setup: [
      "Adjust the seat so both upper arms rest on the angled pad without reaching your shoulders up or forward.",
      "Take an underhand grip on the EZ-bar at a width that lets your wrists stay in line with your forearms.",
      "Plant your feet and begin with a light load you can lower slowly.",
    ],
    execution: [
      "Keep your upper arms on the pad and bend your elbows to lift the bar.",
      "Stop before your elbows peel away from the pad or your shoulders shift forward.",
      "Lower in control until your arms are nearly straight, or earlier if that is the end of your comfortable range.",
    ],
    cues: ["Keep both upper arms on the pad.", "Keep the wrists quiet.", "Stay in control at the bottom."],
    mistakes: ["Dropping the bar into the bottom position.", "Leaning back or lifting the elbows to finish.", "Curling the wrists to move the bar farther."],
    breathing: "Exhale as you curl and inhale as you lower the bar.",
    tempo: "Curl smoothly and take about two to three seconds to lower.",
    easier: "Use a lighter EZ-bar or practice one arm at a time with a light dumbbell on the pad.",
    harder: "Slow the lowering phase before adding a small amount of weight.",
    safety: "Don't force a stretch at the bottom. Stop or adjust the range if you feel elbow or wrist pain.",
  },
  "leg-extension": {
    setup: [
      "Adjust the seat or backrest until the machine pivot lines up with the side of your knee. Check the machine's setup label if the adjustment differs.",
      "Set the roller across the lower shins just above the ankles, not across the tops of your feet.",
      "Sit with your back supported, grip the handles lightly, and choose a light weight for the first set.",
    ],
    execution: [
      "Straighten your knees together as far as you can comfortably without snapping into the top.",
      "Keep your hips and back against the seat as the pad rises.",
      "Bend the knees to lower the weight under control; don't let the stack slam between reps.",
    ],
    cues: ["Line up your knees and the pivot.", "Keep your hips in the seat.", "Lift smoothly and lower slowly."],
    mistakes: ["Setting the roller directly on the feet.", "Kicking the load up or snapping the knees straight.", "Lifting your hips off the seat to finish."],
    breathing: "Exhale while straightening your knees and inhale on the way down.",
    tempo: "Lift smoothly, pause briefly near the top, then lower over about two seconds.",
    easier: "Reduce the weight and use a comfortable range you can control without shifting in the seat.",
    harder: "Add a brief pause near the top or make a small weight increase after consistent reps.",
    safety: "Stop if the motion causes knee pain. If you're training around an injury or surgery, ask a qualified clinician about load and range.",
  },
  "dumbbell-lateral-raise": {
    setup: [
      "Stand tall with a light dumbbell in each hand, arms at your sides and elbows slightly bent.",
      "Let your hands sit slightly in front of your thighs and keep your wrists roughly in line with your forearms.",
      "Soften your knees, but don't use them to bounce into the lift.",
    ],
    execution: [
      "Lift both upper arms out and a little forward of your sides, keeping the elbow bend roughly the same.",
      "Stop near shoulder height, or lower if that's the highest point you can reach smoothly and comfortably.",
      "Lower slowly to your sides without letting the dumbbells swing into the next rep.",
    ],
    cues: ["Lead with the upper arms.", "Let the neck stay relaxed.", "Keep the wrists neutral rather than tipping the little fingers up."],
    mistakes: ["Swinging the torso or bouncing the knees.", "Shrugging to lift the weights higher.", "Turning the raise into a curl by bending the elbows more each rep."],
    breathing: "Exhale on the raise and inhale on the controlled return.",
    tempo: "Raise smoothly and lower over about two seconds.",
    easier: "Use lighter dumbbells, or try the movement seated to take away the leg drive.",
    harder: "Pause briefly near the top without shrugging before increasing weight.",
    safety: "Don't force the arms up or rotate the wrists down to reach higher. Keep the range comfortable and stop if it causes pain.",
  },
};

export function getExerciseGuide(exercise: Exercise): ExerciseGuide {
  const override = overrides[exercise.slug];
  if (override) return override;

  const base = categoryDefaults[exercise.category];
  return {
    ...base,
    setup: [
      `Set up the ${exercise.equipment.toLowerCase()} so you can move without reaching or shifting to find position.`,
      `Stack the joints around the ${exercise.primary.toLowerCase()} target and brace before the first repetition.`,
      "Start with a load and range that you can repeat without compensating.",
    ],
    execution: [
      `Move through a controlled range while keeping the ${exercise.primary.toLowerCase()} as the main target.`,
      "Pause briefly at the strongest position instead of bouncing through it.",
      "Return to the start with the same control you used to begin.",
    ],
    cues: ["Stay stacked.", "Move with intent.", "Control the return.", "Stop one clean rep before form breaks."],
    mistakes: ["Adding load before owning the range.", "Using momentum to finish a repetition.", "Letting posture change as fatigue rises.", "Rushing the eccentric phase."],
    easier: "Reduce load, shorten the range slightly, or choose a supported variation.",
    harder: "Add a pause, a slower eccentric, or a small amount of load only after every repetition is consistent.",
  };
}
