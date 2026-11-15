export type Tier = {
  id: "launch-kit" | "interview-ready" | "hired-and-known";
  name: string;
  price: number;
  for: string;
  popular?: boolean;
  membership: string;
  highlights: string[];
  addOn?: string;
};

export const tiers: Tier[] = [
  {
    id: "launch-kit",
    name: "Launch Kit",
    price: 99,
    for: "For self-starters who want the system and the know-how.",
    membership: "60 days of membership included",
    highlights: [
      "Career assessment and personality profile",
      "Rubric Match, Brag Sheet and Numbers Check",
      "AI LinkedIn rebuild",
      "Brag Page on an iBrag address",
      "1 Interview Prep Pack with Company Dossier",
      "1 AI practice interview (voice or text)",
      "Video intro guide and outreach kit",
      "100-prompt guide, networking playbook, events email",
    ],
  },
  {
    id: "interview-ready",
    name: "Interview Ready",
    price: 249,
    for: "For active searchers with interviews coming up.",
    popular: true,
    membership: "90 days of membership included",
    highlights: [
      "Everything in Launch Kit, plus:",
      "Human resume review by a hiring manager",
      "LinkedIn rebuild reviewed by a hiring manager",
      "5 Interview Prep Packs",
      "Unlimited AI practice interviews",
      "Feedback on your video intro",
    ],
    addOn: "Add a hiring manager's review of a practice transcript for $49",
  },
  {
    id: "hired-and-known",
    name: "Hired & Known",
    price: 799,
    for: "For leaders who want to be found, not just hired.",
    membership: "6 months of membership included",
    highlights: [
      "Everything in Interview Ready, plus:",
      "LinkedIn written by a person",
      "Brag Page on your own domain, set up for you",
      "Unlimited Interview Prep Packs for 6 months",
      "2 practice transcripts reviewed by a hiring manager",
      "Google-your-name audit and cleanup plan",
      "3 drafted thought-leadership articles",
      "1 podcast or panel placement campaign",
    ],
    addOn: "Add a live 30-minute session with a hiring manager for $199",
  },
];

export const membership = [
  {
    name: "Pro",
    monthly: 29,
    yearly: 249,
    points: ["Unlimited Rubric Match and Prep Packs", "Full course and quiz library", "Unlimited AI practice", "4 real-interview debriefs a month", "Weekly networking events", "Brag Levels"],
  },
  {
    name: "Pro+ Brand",
    monthly: 59,
    yearly: 499,
    points: ["Everything in Pro", "Custom domain and industry modules", "Monthly brand monitoring", "Weekly LinkedIn post drafts in your voice", "1 human review per quarter", "Verified badge"],
  },
];

export const promises = [
  "No trials that turn into surprise charges",
  "Reminders before your membership starts",
  "Pause or cancel in one click",
  "Full refund within 14 days of any renewal",
  "Every export included, and your data stays yours",
];
