export type QuizOption = { label: string; scores: Record<string, number> };
export type QuizQuestion = { q: string; options: QuizOption[] };
export type QuizResult = { key: string; title: string; summary: string; tips: string[] };
export type Quiz = {
  slug: string;
  title: string;
  menuTitle: string;
  description: string;
  minutes: number;
  intro: string;
  mode: "category" | "score";
  questions: QuizQuestion[];
  results: QuizResult[];
  // For score mode: thresholds from low to high, matching results order.
  thresholds?: number[];
};

export const quizzes: Quiz[] = [
  {
    slug: "work-style",
    title: "Remote, hybrid or in-office: which actually fits you?",
    menuTitle: "Work style quiz",
    description:
      "A free 2-minute quiz that tells you whether remote, hybrid or in-office work fits how you do your best work, plus the questions to ask in your next interview.",
    minutes: 2,
    intro: "No right answers, no sign-up. Just pick what sounds most like you.",
    mode: "category",
    questions: [
      {
        q: "When you're stuck on a problem, you'd rather…",
        options: [
          { label: "Think it through alone with no interruptions", scores: { remote: 2 } },
          { label: "Try alone first, then grab someone if needed", scores: { hybrid: 2 } },
          { label: "Turn to the person next to me and talk it out", scores: { office: 2 } },
        ],
      },
      {
        q: "How do you feel about a commute?",
        options: [
          { label: "It's a dealbreaker", scores: { remote: 2 } },
          { label: "Fine a couple of days a week", scores: { hybrid: 2 } },
          { label: "I don't mind. It's my reset time", scores: { office: 2 } },
        ],
      },
      {
        q: "Where are you in your career or in this kind of role?",
        options: [
          { label: "Experienced and very self-directed", scores: { remote: 2 } },
          { label: "Solid, but I still learn a lot from others", scores: { hybrid: 2 } },
          { label: "Early on, or new to this kind of work", scores: { office: 2 } },
        ],
      },
      {
        q: "How do you build relationships with coworkers?",
        options: [
          { label: "Mostly through the work itself and chat", scores: { remote: 2 } },
          { label: "A mix of messages and real face time", scores: { hybrid: 2 } },
          { label: "Lunches, coffees and hallway conversations", scores: { office: 2 } },
        ],
      },
      {
        q: "What does your home setup look like?",
        options: [
          { label: "A quiet, dedicated space", scores: { remote: 2 } },
          { label: "Workable, but not ideal every day", scores: { hybrid: 2 } },
          { label: "Busy or shared. Focus is hard at home", scores: { office: 2 } },
        ],
      },
      {
        q: "How visible do you want to be to leadership?",
        options: [
          { label: "I'd rather my results speak for me", scores: { remote: 1, hybrid: 1 } },
          { label: "Somewhat. I want them to know my work", scores: { hybrid: 2 } },
          { label: "Very. I'm aiming for a promotion soon", scores: { office: 2 } },
        ],
      },
      {
        q: "At the end of a workday you want to feel…",
        options: [
          { label: "Like I got deep work done", scores: { remote: 2 } },
          { label: "Balanced between focus and people", scores: { hybrid: 2 } },
          { label: "Energized by the people around me", scores: { office: 2 } },
        ],
      },
    ],
    results: [
      {
        key: "remote",
        title: "You're built for remote",
        summary:
          "You do your best work with focus and control over your day. The risk for you isn't productivity, it's visibility: make sure the right people see what you deliver.",
        tips: [
          "Ask in interviews: “How do remote team members stay connected with leadership?”",
          "Send a short weekly update on results, even if nobody asks.",
          "Show up for in-person moments that matter: kickoffs, offsites, team dinners.",
        ],
      },
      {
        key: "hybrid",
        title: "Hybrid is your sweet spot",
        summary:
          "You want focus days and people days. Hybrid works beautifully when the team coordinates, and terribly when you show up to an empty office. Ask how it really works.",
        tips: [
          "Ask in interviews: “Which days is the team actually in, and what happens on those days?”",
          "Save collaboration and 1:1s for in-office days; protect home days for deep work.",
          "Watch for teams where 'hybrid' means everyone picks different days.",
        ],
      },
      {
        key: "office",
        title: "You thrive in the office",
        summary:
          "You learn fast from people, build trust in person and get energy from being around a team. That's a real advantage for growth, mentoring and visibility.",
        tips: [
          "Ask in interviews: “Who would I sit near, and how does mentoring work here?”",
          "Use proximity on purpose: lunches, quick questions, asking to shadow meetings.",
          "If a role is fully remote, ask how new people learn the ropes.",
        ],
      },
    ],
  },
  {
    slug: "interview-ready",
    title: "How interview-ready are you, really?",
    menuTitle: "Interview readiness check",
    description:
      "A free 2-minute self-check built from what hiring managers see every week. Get your readiness score and the three things to fix before your next interview.",
    minutes: 2,
    intro: "Be honest with yourself. Nobody sees your answers but you.",
    mode: "score",
    questions: [
      {
        q: "Could you list the 4–6 must-haves from the job description from memory?",
        options: [
          { label: "Yes, easily", scores: { score: 2 } },
          { label: "Some of them", scores: { score: 1 } },
          { label: "Not really", scores: { score: 0 } },
        ],
      },
      {
        q: "Do you have a specific story with a result for each must-have?",
        options: [
          { label: "Yes, with numbers", scores: { score: 2 } },
          { label: "For a few of them", scores: { score: 1 } },
          { label: "I'd be improvising", scores: { score: 0 } },
        ],
      },
      {
        q: "Do all the numbers on your resume add up if someone asks follow-ups?",
        options: [
          { label: "I've checked every one", scores: { score: 2 } },
          { label: "I think so", scores: { score: 1 } },
          { label: "I haven't looked", scores: { score: 0 } },
        ],
      },
      {
        q: "How well do you know what the company already does?",
        options: [
          { label: "I've studied the site, socials and recent news", scores: { score: 2 } },
          { label: "I skimmed the homepage", scores: { score: 1 } },
          { label: "Not much yet", scores: { score: 0 } },
        ],
      },
      {
        q: "Where would they probe a gap in your background?",
        options: [
          { label: "I know, and I have an answer ready", scores: { score: 2 } },
          { label: "I have a guess", scores: { score: 1 } },
          { label: "No idea", scores: { score: 0 } },
        ],
      },
      {
        q: "Have you practiced your answers out loud?",
        options: [
          { label: "Yes, more than once", scores: { score: 2 } },
          { label: "In my head", scores: { score: 1 } },
          { label: "Not yet", scores: { score: 0 } },
        ],
      },
      {
        q: "Do you have two or three smart questions to ask them?",
        options: [
          { label: "Yes, specific to this company", scores: { score: 2 } },
          { label: "Generic ones", scores: { score: 1 } },
          { label: "I usually say I'm all set", scores: { score: 0 } },
        ],
      },
      {
        q: "Is your setup ready (outfit, camera, light, sound, timing)?",
        options: [
          { label: "Tested and ready", scores: { score: 2 } },
          { label: "Mostly", scores: { score: 1 } },
          { label: "I'll figure it out that morning", scores: { score: 0 } },
        ],
      },
    ],
    thresholds: [0, 7, 12],
    results: [
      {
        key: "not-yet",
        title: "Not ready yet, and that's okay",
        summary:
          "You'd be walking in mostly on talent and hope. The good news: the biggest gaps are the easiest to fix, and a few focused hours will change how this interview goes.",
        tips: [
          "Turn the job description into a list of must-haves and match a story to each.",
          "Spend 20 minutes on the company's site, LinkedIn and recent news.",
          "Say your top three answers out loud, twice.",
        ],
      },
      {
        key: "getting-there",
        title: "Getting there",
        summary:
          "You've got a good foundation. What's missing is usually the specifics: numbers you've double-checked, a ready answer for your weakest spot, and questions that show you did your homework.",
        tips: [
          "Check every number on your resume and practice explaining each in one sentence.",
          "Name the gap they're most likely to probe and practice your answer.",
          "Write two questions that could only be asked of this company.",
        ],
      },
      {
        key: "ready",
        title: "You're ready. Go get it.",
        summary:
          "You know what they need, you've got proof and you've practiced. Now it's about staying calm and being yourself. Get some sleep.",
        tips: [
          "Do one full practice run the day before, then stop.",
          "Prepare a short 'tell me about yourself' that ends with why this role.",
          "Send a specific thank-you note within 24 hours.",
        ],
      },
    ],
  },
];

export function getQuiz(slug: string) {
  return quizzes.find((q) => q.slug === slug);
}
