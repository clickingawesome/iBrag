export type Audience = {
  slug: string;
  name: string;
  menuLine: string;
  headline: string;
  empathy: string;
  pains: string[];
  howWeHelp: { title: string; body: string }[];
  recommended: "Launch Kit" | "Interview Ready" | "Hired & Known";
  featureSlugs: string[];
};

export const audiences: Audience[] = [
  {
    slug: "job-seekers",
    name: "Job seekers",
    menuLine: "Out of work or about to be",
    headline: "Looking for work is scary. You don't have to do it alone.",
    empathy:
      "Maybe it's been a few weeks. Maybe it's been a year. Either way, the silence after applying, the interviews that go nowhere and the advice that contradicts itself are exhausting. You're not doing it wrong because you're not good enough. Most people were just never shown how hiring actually works.",
    pains: ["Lots of applications, few callbacks", "A LinkedIn profile you haven't touched in a while", "Interviews that feel fine but lead nowhere", "No idea what hiring managers actually want"],
    howWeHelp: [
      { title: "See your resume the way they do", body: "Rubric Match scores you against the job the way a hiring manager does, so you fix what matters." },
      { title: "Apply less, land more", body: "Target the roles you fit, tailor each one, and send a video intro directly to the person hiring." },
      { title: "Walk in ready", body: "Predicted questions, a company dossier and honest practice, so the interview is the easy part." },
    ],
    recommended: "Interview Ready",
    featureSlugs: ["rubric-match", "interview-prep", "practice-interviews", "networking"],
  },
  {
    slug: "career-changers",
    name: "Career changers",
    menuLine: "Moving into a new field",
    headline: "Your last job taught you more than your resume says.",
    empathy:
      "Changing fields means your experience gets read through the wrong lens. A teacher's classroom management is stakeholder management. A retail manager's scheduling is operations. The skills are real; the translation is what's missing.",
    pains: ["Background reads 'wrong' for the role", "Not sure which certifications matter", "Competing with people who already have the title", "Hard to explain the switch in an interview"],
    howWeHelp: [
      { title: "Translate your skills", body: "Map what you've done into the language of the field you want, with proof attached." },
      { title: "Close the right gaps", body: "Find out which two or three gaps actually matter, and whether a certification is worth it." },
      { title: "Tell the story well", body: "Practice the 'why the change' answer until it sounds like a strength, because it is." },
    ],
    recommended: "Launch Kit",
    featureSlugs: ["career-assessment", "rubric-match", "brag-sheet", "practice-interviews"],
  },
  {
    slug: "rising-leaders",
    name: "Rising leaders",
    menuLine: "Employed and aiming higher",
    headline: "Climbing the ladder shouldn't feel this confusing.",
    empathy:
      "You're good at your job. But promotions, raises and bigger roles depend on things nobody explains: visibility, reputation, and making a clear case for yourself. There are a hundred loud voices online and none of them know your situation.",
    pains: ["Asking for a raise feels awkward", "Great work that nobody outside your team sees", "Recruiters don't find you", "No record of your wins when review season comes"],
    howWeHelp: [
      { title: "Build the record", body: "Log wins as they happen so your raise case and annual review write themselves." },
      { title: "Get found", body: "A strong search presence, a personal site and appearances that show what you know." },
      { title: "Make the case", body: "Scripts and prep for raise conversations, promotions and the next big role." },
    ],
    recommended: "Hired & Known",
    featureSlugs: ["personal-brand", "brag-page", "brag-levels", "brag-reel"],
  },
  {
    slug: "returning-to-work",
    name: "Returning to work",
    menuLine: "Back after a gap, or back to the office",
    headline: "Coming back is a big deal. Let's make it a smooth one.",
    empathy:
      "Whether you stepped away to raise kids, care for someone, recover, or you've been remote for years and now the office wants you back, re-entry brings real questions. How do you explain the gap? What's changed? What do they expect now?",
    pains: ["Explaining a gap with confidence", "Rusty interview skills", "Return-to-office expectations", "Not sure what's changed in your field"],
    howWeHelp: [
      { title: "Own the gap", body: "Clear, honest language for your time away, practiced until it's easy to say." },
      { title: "Catch up fast", body: "Short courses on workplace culture, office expectations and what's new in hiring." },
      { title: "Rebuild momentum", body: "Networking scripts and events to reconnect with people who can help." },
    ],
    recommended: "Launch Kit",
    featureSlugs: ["career-assessment", "practice-interviews", "networking", "brag-sheet"],
  },
  {
    slug: "client-facing-pros",
    name: "Client-facing pros",
    menuLine: "Loan officers, realtors, consultants, creatives",
    headline: "When you are the brand, your presence is your pipeline.",
    empathy:
      "Loan officers, realtors, consultants, photographers and designers don't just apply for jobs. They market themselves every day. You need one place that shows your work, your credentials and how to reach you.",
    pains: ["Portfolio scattered across platforms", "A link-in-bio that says nothing about you", "Credentials and reviews hard to find", "No time to build a website"],
    howWeHelp: [
      { title: "One page that sells", body: "Portfolio, products or services, credentials, reviews and a contact form on your own domain." },
      { title: "Industry modules", body: "Built-in sections for loan officers and photographers, with more on the way." },
      { title: "Stay visible", body: "A posting plan and brand monitoring so your name keeps working for you." },
    ],
    recommended: "Hired & Known",
    featureSlugs: ["brag-page", "personal-brand", "brag-reel", "brag-levels"],
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
