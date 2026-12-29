export type ProgrammeIcon =
  | "circle-play"
  | "steering"
  | "refresh"
  | "shield";

export type Programme = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  audience: string;
  objectives: string[];
  icon: ProgrammeIcon;
};

/**
 * Proposed demonstration programme categories. The school must confirm which
 * programmes are actually offered, how they are structured and what they cost.
 */
export const programmes: Programme[] = [
  {
    slug: "beginner-driving-lessons",
    title: "Beginner Driving Lessons",
    summary:
      "Start from the basics and build a calm, repeatable routine behind the wheel.",
    description:
      "For adults learning to drive for the first time. Lessons would move gradually from vehicle controls and observation to moving off, stopping and basic junction handling, with plenty of time to practise.",
    audience:
      "Adults with little or no driving experience who want a structured starting point.",
    objectives: [
      "Understand the main controls and basic cockpit checks",
      "Move off and stop smoothly and safely",
      "Practise steering, observation and mirror use",
      "Build confidence at junctions and on quiet roads",
    ],
    icon: "circle-play",
  },
  {
    slug: "practical-driving-training",
    title: "Practical Driving Training",
    summary:
      "Put classroom understanding into practice with supervised, real-world driving.",
    description:
      "For learners who want more time behind the wheel with guided practice. This programme would focus on making decisions in traffic, reading the road ahead and handling common driving situations with a calm instructor beside you.",
    audience:
      "Learners who need practical repetition and feedback in real traffic conditions.",
    objectives: [
      "Practise observation and safe gaps in traffic",
      "Develop speed, lane and road-position discipline",
      "Work through junctions, roundabouts and turning situations",
      "Receive clear feedback after each practice session",
    ],
    icon: "steering",
  },
  {
    slug: "refresher-driving-lessons",
    title: "Refresher Driving Lessons",
    summary:
      "Return to driving after a break with focused, judgement-free coaching.",
    description:
      "For licensed drivers returning to the road after time away, or anyone who wants to revisit skills that feel rusty. Sessions would be tailored to the areas you want to rebuild first.",
    audience:
      "Drivers returning after a break who want to rebuild familiarity and judgement.",
    objectives: [
      "Rebuild familiarity with vehicle controls and routine checks",
      "Revisit parking, turning and low-speed manoeuvres",
      "Refresh awareness of traffic, speed and positioning",
      "Address the specific situations that feel uncomfortable",
    ],
    icon: "refresh",
  },
  {
    slug: "driving-confidence-training",
    title: "Driving Confidence Training",
    summary:
      "Turn nervous driving into calm, confident decision-making.",
    description:
      "For drivers who can operate a car but feel uneasy in traffic, at junctions, during parking or on unfamiliar routes. Coaching would progress at a pace you control, with clear explanations at each step.",
    audience:
      "Drivers who can drive but want to feel calmer and more assured in traffic.",
    objectives: [
      "Understand what triggers anxiety behind the wheel",
      "Practise calm, planned decision-making in traffic",
      "Progress from quiet routes to busier situations gradually",
      "Finish each session with a clear next step",
    ],
    icon: "shield",
  },
];
