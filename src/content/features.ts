export type Feature = {
  slug: string;
  name: string;
  stage: "Know" | "Present" | "Be found" | "Connect" | "Win the room" | "Grow";
  short: string;
  headline: string;
  intro: string;
  problem: string;
  steps: string[];
  youGet: string[];
  tiers: string;
  faqs: { q: string; a: string }[];
  image?: string;
};

export const stages = [
  { name: "Know", line: "Figure out the right next role" },
  { name: "Present", line: "Look like the obvious hire on paper" },
  { name: "Be found", line: "Show up when the right people look" },
  { name: "Connect", line: "Get to the people who decide" },
  { name: "Win the room", line: "Walk in prepared, walk out remembered" },
  { name: "Grow", line: "Keep climbing after you're hired" },
] as const;

export const features: Feature[] = [
  {
    slug: "career-assessment",
    name: "Career assessment",
    stage: "Know",
    short: "Find the roles, setups and industries that actually fit you.",
    headline: "Start with what fits, not what's posted",
    intro:
      "Before you rewrite a single bullet, get clear on what you're aiming for. Our assessment looks at your strengths, how you like to work and what energizes you, then turns it into a plain-language summary of the value you bring.",
    problem:
      "Most people apply to whatever's in front of them, then wonder why nothing sticks. When you don't know your own pitch, nobody else will either.",
    steps: [
      "Answer about 25 questions about your work history, strengths and preferences (about 10 minutes).",
      "Get your profile: work style, environments you'll thrive in, and the three to five things that make you valuable.",
      "See suggested next roles and the gaps worth closing for each.",
    ],
    youGet: ["Your value-proposition summary", "Best-fit work setup (remote, hybrid, office)", "Suggested next roles", "A short list of gaps to close"],
    tiers: "Included in every tier.",
    faqs: [
      { q: "Is this a personality test?", a: "Partly. It includes a short personality profile, but the point is practical: what roles and environments fit you, and how to talk about your value." },
      { q: "Can I try it for free?", a: "Yes. Two of our quizzes are free with no sign-up. The full assessment is part of every iBrag tier." },
    ],
  },
  {
    slug: "rubric-match",
    name: "Rubric Match",
    stage: "Present",
    short: "See your resume the way a hiring manager scores it.",
    headline: "Hiring managers use a rubric. Now you can see it.",
    intro:
      "Good hiring managers don't read resumes on vibes. They build a rubric from the job description and score you against it. Rubric Match does the same thing, then shows you exactly where you're strong, where you're thin, and what's missing.",
    problem:
      "Generic resumes fail the scan in seconds. Keyword tools tell you to stuff in terms, which reads badly to the humans who make the call.",
    steps: [
      "Paste a job description you care about.",
      "iBrag builds the rubric: must-haves, nice-to-haves and the signals of seniority the role is asking for.",
      "Your resume is scored line by line, with the gaps and weak spots called out.",
      "Fix them with help that uses your real accomplishments, not filler.",
    ],
    youGet: ["A hiring-manager-style rubric for each job", "A line-by-line score", "Specific fixes, ranked by impact", "A warning when you're keyword stuffing"],
    tiers: "Included in every tier. A free single-job score is available without signing up.",
    faqs: [
      { q: "How is this different from an ATS checker?", a: "ATS checkers look for keywords. Rubric Match looks at whether you prove what the role needs, the way a hiring manager reads it. It still keeps your resume ATS-safe." },
      { q: "Does it write my resume for me?", a: "It helps you rewrite, but only from your own accomplishments. It won't invent experience you don't have." },
    ],
    image: "/images/resume-review.webp",
  },
  {
    slug: "brag-sheet",
    name: "Brag Sheet and Numbers Check",
    stage: "Present",
    short: "A clear, readable resume with numbers that hold up.",
    headline: "A resume a human wants to read, with numbers that add up",
    intro:
      "Your Brag Sheet is a clean, ATS-safe resume tailored to each role. The Numbers Check goes line by line through every figure you claim and makes sure it holds together, because nothing ends an interview faster than math that doesn't work.",
    problem:
      "We've watched candidates lose the room because their monthly budget didn't match the yearly number on their resume. Small inconsistencies read as exaggeration.",
    steps: [
      "Import your current resume or LinkedIn PDF.",
      "Attach proof (we call them receipts) to your accomplishments.",
      "Run the Numbers Check to catch conflicts and practice explaining each figure.",
      "Export a tailored version for each job in PDF, Word or plain text.",
    ],
    youGet: ["Tailored resume per role", "Numbers Check with practice questions", "A check for generic AI phrasing", "PDF, Word and text exports"],
    tiers: "Included in every tier.",
    faqs: [
      { q: "Will my resume get past applicant tracking systems?", a: "Yes. Brag Sheets use clean, single-column formatting that parses well, and we test the export the way an ATS reads it." },
      { q: "Why does the Numbers Check matter so much?", a: "Interviewers ask about your numbers. If they don't reconcile, your credibility drops for the rest of the conversation." },
    ],
  },
  {
    slug: "brag-page",
    name: "Brag Page",
    stage: "Present",
    short: "Your personal site, portfolio and link page in one.",
    headline: "One link that shows who you are and what you've done",
    intro:
      "Your Brag Page is a personal site that holds your story, your work samples, your receipts, your video intro and your contact card. Think link-in-bio, but built for being hired, and on your own domain if you want it.",
    problem:
      "People who should have a portfolio often don't. A resume can't show your work, and LinkedIn is the same template as everyone else's.",
    steps: [
      "Pick a theme and the sections you want.",
      "Add your work samples, accomplishments, video and links.",
      "Share one link everywhere: email signature, LinkedIn, QR code on a business card.",
    ],
    youGet: ["Personal site on iBrag or your own domain", "Portfolio and receipts sections", "Contact card and vCard download", "QR code and share links"],
    tiers: "iBrag address in Launch Kit and Interview Ready. Custom domain set up for you in Hired & Known.",
    faqs: [
      { q: "Can I use my own domain?", a: "Yes. Hired & Known includes a custom domain set up for you, and members on Pro+ can connect one anytime." },
      { q: "Is my page public?", a: "Only when you publish it. Everything else in your account stays private." },
    ],
  },
  {
    slug: "personal-brand",
    name: "Personal brand",
    stage: "Be found",
    short: "Look good when someone Googles your name.",
    headline: "When they Google you, give them something good to find",
    intro:
      "Recruiters and hiring managers look you up. We audit what shows up on page one for your name, then help you fill it with things you'd be proud of: your Brag Page, a strong LinkedIn, articles and appearances.",
    problem:
      "For most people, a search turns up nothing useful, or something old. That's a missed chance to make a first impression on your terms.",
    steps: [
      "We audit your current search results and LinkedIn.",
      "You get a cleanup plan and a posting plan you can keep up with.",
      "We help you place articles, podcast guest spots and panels that show up under your name.",
    ],
    youGet: ["Google-your-name audit", "LinkedIn posting plan with prompts", "Thought-leadership placement campaign (Hired & Known)", "Monthly brand monitoring (Pro+)"],
    tiers: "Full brand build in Hired & Known. Posting plan in every membership.",
    faqs: [
      { q: "Do I need to be an executive for this?", a: "No. Anyone who wants recruiters and hiring managers to find them benefits from a clean, current presence." },
      { q: "Can you guarantee a podcast or article placement?", a: "No one honestly can. We pitch for you and only charge for placements that are confirmed." },
    ],
  },
  {
    slug: "brag-reel",
    name: "Brag Reel video intro",
    stage: "Be found",
    short: "A 60-second 'meet me' video hiring managers actually watch.",
    headline: "Let them meet you before the interview",
    intro:
      "A short video intro does what a resume can't: it shows how you think and how you come across. We give you a script built from your strengths, a teleprompter, a setup checklist and feedback, then help you send it straight to the people doing the hiring.",
    problem:
      "Cold applications disappear. A friendly, focused video sent directly to a hiring manager on LinkedIn gets noticed.",
    steps: [
      "Get a 60 to 90 second script: who you are, proof you're good, what you're looking for.",
      "Record in the browser with the teleprompter and the light, framing and audio checklist.",
      "Get feedback on pace, filler words and energy, then re-record if you want.",
      "Send it with our outreach templates and see when it's watched.",
    ],
    youGet: ["Script built from your receipts", "In-browser recorder and teleprompter", "Delivery feedback", "Outreach message templates and view tracking"],
    tiers: "Included in every tier. Video feedback in Interview Ready; feedback and an edit in Hired & Known.",
    faqs: [
      { q: "I hate being on camera. Is this for me?", a: "Most people do at first. The script and the practice takes make it much easier, and you never have to send one you don't like." },
      { q: "Where do I send it?", a: "Directly to hiring managers and recruiters on LinkedIn or by email, and on your Brag Page." },
    ],
    image: "/images/recording-intro-video.webp",
  },
  {
    slug: "networking",
    name: "Networking that doesn't feel gross",
    stage: "Connect",
    short: "Scripts, events and a plan for the awkward parts.",
    headline: "Networking is awkward. Let's make it less awkward.",
    intro:
      "Knowing the right people can skip the whole application pile. We know networking feels uncomfortable, so we give you scripts for the hard moments, a weekly list of events worth your time, and a simple way to follow up without feeling pushy.",
    problem:
      "Most advice says 'just network.' Nobody tells you what to say when you walk up to a stranger holding a lukewarm drink.",
    steps: [
      "Pick from scripts for openers, the ask, informational interviews and follow-ups.",
      "Get a weekly email of networking events by city and industry.",
      "Track who you met and when to follow up.",
    ],
    youGet: ["Networking playbook and scripts", "Weekly curated events email", "Follow-up planner", "100-prompt job search guide"],
    tiers: "Included in every tier and every membership.",
    faqs: [
      { q: "I'm an introvert. Does this still work?", a: "Yes. Most of the playbook is built for introverts: small conversations, clear scripts and a plan for leaving gracefully." },
      { q: "What events do you list?", a: "Professional association meetups, industry events, career fairs and virtual sessions, curated by hand and checked before we send them." },
    ],
    image: "/images/networking-event.webp",
  },
  {
    slug: "interview-prep",
    name: "Interview Prep Pack",
    stage: "Win the room",
    short: "Predicted questions based on the job and your gaps.",
    headline: "Know the questions before they ask them",
    intro:
      "Hiring managers increasingly draft their questions with AI from the job description. We run that same analysis first, add your resume, and figure out where they'll push. You get a ranked list of likely questions, answer outlines from your own experience and smart questions to ask them.",
    problem:
      "People walk in unprepared for basic questions, with no questions of their own, and no idea where the interviewer will probe.",
    steps: [
      "Paste the job description and choose the format: 30-minute video screen or 60-minute onsite.",
      "See what the job needs, where your background is thin and what they'll likely ask about it.",
      "Practice answers built from your real accomplishments.",
      "Walk in with a one-page cheat sheet or a full study packet.",
    ],
    youGet: ["Predicted questions, ranked", "Gap map with answer strategies", "Questions to ask them", "Cheat sheet (screen) or study packet (onsite)"],
    tiers: "1 pack in Launch Kit, 5 in Interview Ready, unlimited for 6 months in Hired & Known.",
    faqs: [
      { q: "How accurate are the predicted questions?", a: "They're based on the job description and your gaps, which is where most interview questions come from. You'll still get surprises, but far fewer." },
      { q: "Does it work for panel interviews?", a: "Video screens and onsite interviews are supported now. Panel, case and presentation formats are coming." },
    ],
  },
  {
    slug: "company-dossier",
    name: "Company Dossier",
    stage: "Win the room",
    short: "Study the company in 20 minutes, through the lens of your role.",
    headline: "Never suggest something they already do",
    intro:
      "We read the company's website, social accounts, news and other job postings, then build a short study guide connected to your role. Marketing, operations, finance, sales or tech, you get talking points that fit your job, and every fact links to its source.",
    problem:
      "One candidate told a hiring manager to add an email signup to the website. There was one on every page. Research isn't optional.",
    steps: [
      "Name the company and the role.",
      "Get a dossier: what they sell, what changed recently, who leads it, what they already do.",
      "Read the talking points written for your function, plus smart questions to ask.",
    ],
    youGet: ["Company summary with sources", "Recent changes and leadership", "Role-specific talking points", "Questions to ask"],
    tiers: "Part of every Interview Prep Pack.",
    faqs: [
      { q: "Where does the information come from?", a: "Public pages only: the company's site, official social accounts, press and news, and public job postings. Every fact is linked and dated." },
      { q: "Is it tailored to my job?", a: "Yes. The same company reads differently for a marketer than for a finance lead, so the talking points change with your role." },
    ],
  },
  {
    slug: "practice-interviews",
    name: "Practice interviews",
    stage: "Win the room",
    short: "AI voice practice, with a real hiring manager reviewing the transcript.",
    headline: "Practice out loud. Get honest feedback.",
    intro:
      "Answer predicted questions out loud with our AI interviewer, by voice or by typing. It asks follow-ups like a real interviewer. Then a hiring manager can review your transcript and tell you what landed and what didn't.",
    problem:
      "Reading answers in your head isn't practice. Saying them out loud, with someone honest listening, is.",
    steps: [
      "Pick your interview and start a voice or text session.",
      "Answer questions and follow-ups at your own pace.",
      "Get an AI score right away, and a hiring manager's review within 48 hours if you add one.",
    ],
    youGet: ["Unlimited AI practice (Interview Ready and up)", "Transcript and AI notes", "Hiring-manager transcript review ($49 add-on, 2 included in Hired & Known)", "Debrief after your real interview"],
    tiers: "1 session in Launch Kit, unlimited in Interview Ready and Hired & Known.",
    faqs: [
      { q: "Can I upload a recording of my real interview?", a: "Only if everyone in the conversation agreed to be recorded. Many states, including Illinois, require it. Most members record a quick voice debrief right after instead." },
      { q: "Do you offer live mock interviews?", a: "Yes, as a $199 add-on: 30 minutes with a hiring manager." },
    ],
    image: "/images/video-interview.webp",
  },
  {
    slug: "brag-levels",
    name: "Brag Levels",
    stage: "Grow",
    short: "Level up as you add wins, skills and proof.",
    headline: "Your career, leveled up and on the record",
    intro:
      "Every accomplishment you add, skill you prove, course you finish and win you land earns points. Levels and badges show up on your Brag Page, and the weekly 'what did you win this week?' prompt means you'll never again stare at a blank resume.",
    problem:
      "People forget their wins. Then the next job search or annual review comes and they start from scratch.",
    steps: [
      "Add accomplishments with proof as they happen.",
      "Earn points for skills, courses, placements and real-world wins.",
      "Level up from Rookie to Legend, and turn the year's wins into your raise case.",
    ],
    youGet: ["Points, levels and badges", "Weekly win prompts", "Receipts vault", "Annual review and raise-case builder"],
    tiers: "Included in every tier and membership.",
    faqs: [
      { q: "Is this just a gimmick?", a: "The points are fun, but the real value is the record. A year of logged wins makes your next resume and your raise conversation easy." },
      { q: "Do I keep my levels if I cancel?", a: "Yes. Your levels and a read-only Brag Page stay with you." },
    ],
  },
];

export function getFeature(slug: string) {
  return features.find((f) => f.slug === slug);
}
