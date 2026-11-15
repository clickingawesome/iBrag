export type Post = {
  slug: string;
  title: string;
  description: string;
  shortAnswer: string;
  category: "Resumes" | "Networking" | "Workplace" | "Interviews" | "Career growth";
  author: "nicole" | "nick";
  date: string; // ISO
  updated?: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  body: string; // lightweight markdown: ## h2, ### h3, - bullets, 1. lists, **bold**, [text](url)
  faqs: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "how-hiring-managers-read-your-resume",
    title: "How hiring managers actually read your resume (it's a rubric, not a vibe)",
    description:
      "A hiring manager explains the rubric she builds from every job description, how she scores resumes against it, and how to make yours easy to say yes to.",
    shortAnswer:
      "Most good hiring managers turn the job description into a scoring rubric of must-haves, nice-to-haves and seniority signals, then scan your resume for proof of each. Make the must-haves easy to find, back every claim with a specific result, and keep the layout clean enough to read in under a minute.",
    category: "Resumes",
    author: "nicole",
    date: "2026-11-03",
    readMinutes: 6,
    image: "/images/blog/hiring-rubric.webp",
    imageAlt: "Illustration of a hand holding a pen beside a resume and a checklist",
    body: `I hire for my teams, and I'll be honest about something: I don't read your resume top to bottom the first time. I scan it against a rubric.

Before a role opens, I take the job description and turn it into a short scorecard. That rubric is the lens every resume goes through. If you know how it's built, you can write for it.

## What's on the rubric

Almost every rubric I build has three parts:

- **Must-haves.** The four to six things the person truly needs on day one. If I can't find them in a quick scan, the resume usually stops there.
- **Nice-to-haves.** Skills that would make someone great but can be learned.
- **Seniority signals.** Proof you've worked at the level of the role: budget owned, team size, scope of decisions, results you were accountable for.

I score each line quickly. Strong evidence, some evidence, or nothing. That's it.

## Why good people get passed over

The most common problem isn't a lack of experience. It's that the experience is hidden. Responsibilities are listed instead of results. The must-haves are buried in paragraph three of your second job. Or the resume is designed so beautifully that I can't find anything.

There's a newer problem too. With so many people using AI to write resumes, a lot of them now sound identical. Recruiters in one 2026 survey named AI-polished resumes their single biggest stressor ([Employ, via Yahoo](https://tech.yahoo.com/ai/articles/perfect-literally-identical-ai-polished-130000095.html)). Polish isn't the problem. Saying nothing specific is.

## How to write for the rubric

1. **Build the rubric yourself first.** Read the job description and list what it really needs. Be ruthless.
2. **Put the must-haves where I'll see them.** Your summary and your most recent role should hit them directly.
3. **Prove, don't claim.** "Led marketing" tells me nothing. "Grew qualified leads 40% in a year with a $1.2M budget" tells me a lot. I call these receipts.
4. **Show your level.** Name the budget, the team, the scope.
5. **Keep it readable.** One clean column, clear headings, no tiny fonts. If I have to work to find something, I won't.

## A quick self-test

Hand your resume and the job description to a friend. Give them 30 seconds. Ask them to name the three things you're best at and whether you fit. If their answer doesn't match the job, the rubric isn't being met yet.

That's exactly what our [Rubric Match](/features/rubric-match) does, from the hiring side of the desk. But you can start with a highlighter and a friend today.

You're not trying to trick a system. You're making it easy for a busy person to say yes to you.`,
    faqs: [
      { q: "How long do hiring managers spend on a resume?", a: "The first pass is usually a quick scan against the must-haves. If those are easy to find and backed by results, the resume gets a closer read." },
      { q: "Should I use the exact words from the job description?", a: "Use the job's language where it's true for you, so your proof is easy to match. Don't stuff keywords; a human still makes the call." },
    ],
  },
  {
    slug: "networking-when-its-awkward",
    title: "Networking is awkward. Here's how to do it anyway.",
    description:
      "Practical scripts for the most uncomfortable parts of networking: walking up to strangers, asking for help, and following up without feeling pushy.",
    shortAnswer:
      "Networking feels awkward for almost everyone. Make it easier by setting a tiny goal (two real conversations), opening with a simple question about the other person, asking for advice instead of a job, and following up within 48 hours with one specific thing you talked about.",
    category: "Networking",
    author: "nick",
    date: "2026-11-05",
    readMinutes: 5,
    image: "/images/blog/networking.webp",
    imageAlt: "Illustration of three people at a casual event, one giving a nervous wave",
    body: `Let's just say it: networking is awkward. You're holding a drink you don't want, scanning name tags, and trying to look busy on your phone. Everyone else seems to know someone.

Here's the thing. Most of them feel exactly the same way. And networking still works. Knowing the right person can get your resume read by a human, or skip the pile altogether. Employers in 2026 are leaning on referrals more as applications pile up ([Forbes](https://www.forbes.com/sites/gabrielalinzainescu/2026/08/25/ai-resumes-are-pushing-recruiters-back-to-referrals-and-live-tests/)).

So let's make it less painful.

## Set a tiny goal

Don't aim to "work the room." Aim for two real conversations. Then you're allowed to leave. That's a win.

## Open with a question about them

You don't need a pitch. You need a question.

- "What brought you here tonight?"
- "How do you know the host?"
- "What are you working on that you're excited about?"

People like talking about themselves. Let them.

## Have a short answer ready for "What do you do?"

Keep it to two sentences: what you do and what you're looking for. "I lead marketing ops for B2B software companies. I'm looking for my next director role, ideally somewhere growing fast." Done.

## Ask for advice, not a job

"Do you know of any openings?" puts people on the spot. "If you were in my shoes, who would you talk to?" invites them to help. Advice turns into introductions far more often than job asks do.

## Leave gracefully

"It was great talking to you. I'm going to grab some water, but can I connect with you on LinkedIn?" That's it. No one minds.

## Follow up within 48 hours

Send a short note that mentions one specific thing you talked about. "Thanks for the tip about the Chicago product marketing meetup. I'm going to check out the next one." Specific beats polished every time.

## Online counts too

Comment thoughtfully on someone's post before you message them. Send connection requests with a one-line reason. Share something useful before you ask for anything.

Networking will probably never feel natural. That's okay. It just has to feel doable. If you want a head start, our [networking playbook](/features/networking) has scripts for every awkward moment, plus a weekly list of events worth your time.`,
    faqs: [
      { q: "How do I network if I'm an introvert?", a: "Set a small goal like two conversations, prepare a few questions, and give yourself permission to leave. Smaller events and one-on-one coffees are often easier than big mixers." },
      { q: "What should I say in a LinkedIn connection request?", a: "One line on why you're reaching out and what you have in common. Skip the ask in the first message." },
    ],
  },
  {
    slug: "remote-hybrid-or-office",
    title: "Remote, hybrid or in-office: how to choose (and how to ask about it)",
    description:
      "The real tradeoffs of remote, hybrid and in-office work, how to figure out which fits you, and how to ask about it in an interview without hurting your chances.",
    shortAnswer:
      "Remote work trades visibility and spontaneous learning for focus and flexibility; in-office trades commute time for faster relationships and mentoring; hybrid tries to get both but depends on how well the team runs it. Ask about it in interviews by asking how the team actually works week to week, not just what the policy says.",
    category: "Workplace",
    author: "nicole",
    date: "2026-11-06",
    readMinutes: 5,
    image: "/images/blog/remote-hybrid-office.webp",
    imageAlt: "Illustration of a home desk, a commuter train and an office desk connected by a path",
    body: `"Remote, hybrid or in-office?" sounds like a simple preference. It isn't. It shapes how fast you learn, how visible you are, and how much of your life goes into commuting. Here's how I'd think about it.

## The honest tradeoffs

### Remote
- **Good:** focus time, no commute, more control over your day.
- **Harder:** being visible to leadership, learning by overhearing, building relationships with people you don't work with daily.
- **Best for:** people who are self-directed, already experienced in the role, and good at over-communicating.

### Hybrid
- **Good:** some flexibility plus real face time.
- **Harder:** it only works if the team coordinates. Showing up to an empty office on your "in" day is the worst of both worlds.
- **Best for:** people who want relationships and mentoring but value some focus days.

### In-office
- **Good:** fast trust, quick answers, easier mentoring and sponsorship.
- **Harder:** commute, less flexibility.
- **Best for:** people early in a role or a career, or anyone who learns best around others.

## Coming back to the office after years remote

If your company is asking you back, expect an adjustment. Plan your commute time as part of your workday, protect a few focus blocks, and use the in-person time for what's hard to do remotely: hallway questions, lunches, quick whiteboard sessions. It's also the easiest visibility you'll ever get.

## How to ask in an interview

Don't ask "Can I work from home?" in the first conversation. Ask how the team works:

- "How does the team usually work week to week? Who's in the office and when?"
- "How do people who are remote stay connected with leadership?"
- "What's changed about your setup in the past year?"

These questions show you care about doing the job well, and you'll learn far more than the official policy tells you.

## Not sure which fits you?

Take our free [work style quiz](/quizzes/work-style). It takes about two minutes, and you'll get a recommendation plus the questions to ask in your next interview.`,
    faqs: [
      { q: "Does working remotely hurt your chances of promotion?", a: "It can if you're less visible. Remote workers who over-communicate results, build relationships deliberately and show up for in-person moments close most of that gap." },
      { q: "When should I ask about remote work in the hiring process?", a: "Ask how the team works early, then negotiate specifics once there's mutual interest, usually around the offer stage." },
    ],
  },
  {
    slug: "working-across-generations",
    title: "My boss is a Boomer, my report is Gen Z: working across generations",
    description:
      "Practical, respectful ways to work well with managers and teammates from different generations, without leaning on stereotypes.",
    shortAnswer:
      "Generational differences are mostly differences in habits, not values: how people prefer to communicate, get feedback and show commitment. Ask each person how they like to work, match their channel for important things, explain the 'why' behind requests, and give feedback the way they can hear it.",
    category: "Workplace",
    author: "nicole",
    date: "2026-11-09",
    readMinutes: 5,
    image: "/images/blog/generations.webp",
    imageAlt: "Illustration of an older manager and a younger employee smiling across a table",
    body: `Most teams now span four generations. That's a strength, and it can also be a source of friction over things that look small: a text instead of a call, a one-word reply, a camera that stays off.

First, a caution. Generational labels are a starting point for curiosity, not a rule about any one person. Plenty of Boomers live in Slack and plenty of Gen Z folks love a phone call. The goal is to notice habits, not to stereotype.

## If your boss is from an older generation

- **Ask how they like updates.** Some want a short email summary on Friday. Some want a quick call. Asking once saves months of friction.
- **Show your thinking.** Experienced leaders often want to know you considered the risks. Lead with the recommendation, then the reasons.
- **Respect the history.** "We tried that in 2015" can be useful information. Ask what happened before pitching the new version.

## If your report is Gen Z or early in their career

- **Explain the why.** People early in their careers commit faster when they understand the purpose behind a task.
- **Give feedback often and in small doses.** A quick note right after a meeting lands better than a big review months later.
- **Be clear about norms.** Response times, when cameras are on, what "urgent" means. Unspoken rules are hard to follow.
- **Make room for their ideas.** Fresh eyes catch things the rest of the team stopped seeing years ago.

## For everyone

1. **Match the channel for anything important.** If your manager calls, don't answer a big question by text.
2. **Assume good intent.** A short reply usually means busy, not upset.
3. **Trade skills.** Someone who's newer can teach a tool; someone experienced can teach how to read a room. Both get better.

## Talking about this in an interview

Being asked about working with different kinds of people is common. Have one specific story about adapting how you communicate to someone different from you, and what it led to. That's what interviewers are listening for.

Our membership includes short courses on working across generations, from both directions. Because a good working relationship is worth more than being right about Slack versus email.`,
    faqs: [
      { q: "How do I manage someone older than me?", a: "Lead with respect for their experience, ask how they like to work, be clear about goals and decision rights, and ask for their input on the things they know best." },
      { q: "Is it okay to bring up generational differences at work?", a: "Talk about working preferences instead of generations. 'How do you like to get feedback?' is useful; labels usually aren't." },
    ],
  },
  {
    slug: "should-you-get-certified",
    title: "Should you get certified? A yes-or-no guide from a hiring manager",
    description:
      "When a professional certification actually helps you get hired or promoted, when it doesn't, and how to decide in five questions.",
    shortAnswer:
      "Get certified when the jobs you want list it as a requirement, when it helps you switch fields by proving a skill you can't show otherwise, or when your employer will pay. Skip it when it's a nice-to-have that experience already proves, or when the cost and time would be better spent building real work samples.",
    category: "Career growth",
    author: "nicole",
    date: "2026-11-10",
    readMinutes: 5,
    image: "/images/blog/certification.webp",
    imageAlt: "Illustration of a certificate balanced on a scale against coins and an hourglass",
    body: `"Should I get certified?" is one of the most common questions I hear from people trying to move up or switch fields. The honest answer is: sometimes. Here's how I'd decide.

## When a certification is worth it

- **The jobs you want require it.** If it's in the must-haves of most postings you're targeting, it's a gate. Get through it.
- **You're changing fields.** A respected certification can prove a skill your work history can't show yet.
- **It's tied to tools or compliance.** Some roles need proof you know a specific platform or regulation.
- **Someone else is paying.** Employer-funded learning is almost always worth taking.

## When it probably isn't

- **Your experience already proves the skill.** Ten years of running campaigns beats a certificate in running campaigns.
- **It's listed as "nice to have" and nothing more.** It won't move you up the rubric much.
- **The money or time would build better proof.** A real project, a portfolio piece or a measurable result often says more.
- **Nobody in your target companies mentions it.** Check LinkedIn profiles of people already in the role.

## Five questions to decide

1. How many of the last 20 postings I'd apply to list it, and as required or preferred?
2. Do people in the role I want have it?
3. What would it cost in money and hours?
4. Could I prove the same skill with a work sample instead?
5. Will it still matter in three years?

If you're getting mostly "yes, it's required and common," do it. If you're getting "nice to have, expensive, and I can show it another way," put the energy into proof instead.

## How to show it once you have it

List it near the top if it's a must-have for the role. Put it on your LinkedIn and your Brag Page. And be ready to explain what you can now do because of it, because that's what I'll ask.

Inside iBrag, this decision is part of our career-change and growth courses, with a calculator for whether a cert is worth it for your situation.`,
    faqs: [
      { q: "Do hiring managers care about certifications?", a: "When the role requires them, yes. Otherwise, proof of results and relevant work samples usually matter more." },
      { q: "Are certifications worth it for career changers?", a: "Often, because they help prove a skill your work history doesn't show yet. Choose ones that show up in real job postings for your target role." },
    ],
  },
  {
    slug: "make-your-numbers-add-up",
    title: "Your numbers have to add up: the interview mistake that ends conversations",
    description:
      "Why inconsistent numbers on a resume quietly kill interviews, and a 15-minute check to make sure every figure you claim holds up.",
    shortAnswer:
      "Interviewers ask about the numbers on your resume, and if your monthly, quarterly and yearly figures don't reconcile, your credibility drops for the rest of the conversation. Before each interview, list every number you claim, check that the math works, know the time period and your exact role in it, and practice explaining each one in a sentence.",
    category: "Interviews",
    author: "nicole",
    date: "2026-11-11",
    readMinutes: 4,
    image: "/images/blog/numbers.webp",
    imageAlt: "Illustration of a calculator, a bar chart and a resume with checkmarks",
    body: `Here's a moment I've lived more than once. A candidate is doing well. Then I ask about their budget. They describe a monthly figure that, multiplied by twelve, is nowhere near the annual number on their resume. They notice. I notice. The rest of the interview feels different.

Nobody was lying. They just hadn't checked their own math. But in an interview, numbers that don't add up read as exaggeration, and it's very hard to recover.

## Why numbers matter so much

Numbers are the receipts behind your claims. They're also the easiest thing for me to dig into. If you say you grew revenue 30%, I'll ask from what, over what period, and what you personally did. Hiring managers in 2026 say AI-polished resumes make skills harder to verify ([Robert Half, via The Interview Guys](https://blog.theinterviewguys.com/?p=11816)), so the numbers you can explain clearly carry even more weight.

## The 15-minute numbers check

1. **List every number on your resume.** Budgets, revenue, growth rates, team sizes, savings, timelines.
2. **Check the math.** Do monthly figures roll up to the annual ones? Do percentages match the starting and ending values?
3. **Know the time period.** "Grew pipeline 40%" over a quarter and over two years are different stories.
4. **Be clear on your part.** Did you own it, lead it, or contribute to it? Say so.
5. **Round honestly.** "About $1.2M" is fine. Precision you can't back up isn't.
6. **Practice one sentence per number.** "We started at 400 qualified leads a month and reached 560 within a year, mostly by rebuilding the nurture program."

## What to do if you're not sure

If you don't remember exactly, give a range and say how you know it. "Roughly $80,000 to $100,000 a month, based on our quarterly reviews." Confident and honest beats precise and shaky.

## If you get caught off guard

It happens. Say, "Let me make sure I'm giving you the right figure," and correct it. Owning a mistake calmly is far better than defending a number that doesn't work.

This is exactly why we built the [Numbers Check](/features/brag-sheet) into every iBrag plan. But a spreadsheet and fifteen minutes will get you most of the way there tonight.`,
    faqs: [
      { q: "What if I don't know my exact numbers from an old job?", a: "Use an honest range and explain how you know it. Interviewers respect clear, careful estimates far more than precise figures you can't back up." },
      { q: "Should I include numbers if they're small?", a: "Yes, if they show impact for the size of the role. Context matters more than the size of the number." },
    ],
  },
  {
    slug: "record-a-meet-me-video",
    title: "How to record a 'meet me' video hiring managers will actually watch",
    description:
      "A simple 60-second script, a setup checklist and a sending plan for a short video intro you can send directly to hiring managers on LinkedIn.",
    shortAnswer:
      "Keep it 60 to 90 seconds: who you are, one or two specific results, and what you're looking for. Film at eye level with light in front of you and clear audio, speak like you're talking to one person, and send it directly to the hiring manager with a two-line message and a link.",
    category: "Career growth",
    author: "nick",
    date: "2026-11-12",
    readMinutes: 5,
    image: "/images/blog/video-intro.webp",
    imageAlt: "Illustration of a phone on a tripod facing a person who is waving",
    body: `A resume tells someone what you've done. A short video shows them who you are. In a pile of applications that all sound the same, a friendly 60-second intro sent directly to the right person gets noticed.

Yes, it's uncomfortable. Almost everyone hates seeing themselves on camera. Do it anyway. Your fifth take will be good.

## The 60-second script

**1. Hello and who you are (10 seconds).**
"Hi, I'm Jordan. I'm a customer success leader who's spent eight years helping SaaS companies keep their best customers."

**2. Proof (30 seconds).** One or two specific results.
"At my last company, I rebuilt our onboarding program and cut first-year churn from 18% to 11%."

**3. What you're looking for and why them (15 seconds).**
"I saw you're growing your CS team, and I'd love to talk about how I could help."

**4. Thank you (5 seconds).**
"Thanks for watching. My details are in the message."

Use your real numbers, checked and true.

## The setup checklist

- **Light in front of you,** like a window you're facing. Never behind you.
- **Camera at eye level.** Stack books under your laptop or use a small tripod for your phone.
- **Quiet room and a simple background.**
- **Look at the camera,** not at yourself on the screen.
- **Dress like you would for the interview.**
- **Do three takes,** then pick the best one. Don't aim for perfect; aim for warm and clear.

## Where to send it

1. Find the hiring manager on LinkedIn (often the role's future boss, not the recruiter).
2. Send a connection request with a short note.
3. Once connected, send two lines and your link: "I applied for the Senior CS Manager role and recorded a quick intro. I'd love to hear what you think."
4. Follow up once, a week later, if you don't hear back. Then let it go.

## Make it easy to find

Put the video on your personal site and your LinkedIn featured section too. Our [Brag Reel](/features/brag-reel) tool gives you the script, a teleprompter, feedback on your delivery and a link that tells you when it's been watched.`,
    faqs: [
      { q: "How long should a video introduction be?", a: "Between 60 and 90 seconds. Long enough for one or two real results, short enough that a busy person watches to the end." },
      { q: "Is it weird to send a video to a hiring manager?", a: "Not when it's short, specific and respectful. It's a simple way to stand out from a stack of similar applications." },
    ],
  },
  {
    slug: "how-to-ask-for-a-raise",
    title: "How to ask for a raise (from someone who's been asked a lot)",
    description:
      "A manager's guide to asking for a raise: when to ask, what to bring, the words to use, and what to do if the answer is 'not yet.'",
    shortAnswer:
      "Ask for a raise when you can show results from the past year, ideally before budgets are set. Bring a short list of specific wins with numbers, market pay data for your role, and a clear number you're asking for. Ask in a dedicated conversation, and if the answer is 'not yet,' ask exactly what would need to be true and when you'll revisit it.",
    category: "Career growth",
    author: "nicole",
    date: "2026-11-13",
    readMinutes: 5,
    image: "/images/blog/raise.webp",
    imageAlt: "Illustration of a person climbing steps toward a flag with another person offering a hand",
    body: `As a manager, I'd rather you ask for a raise than quietly start looking for another job. Most managers feel the same way. But how you ask makes a big difference.

## When to ask

- **Before budgets are set,** often a few months before the end of the fiscal year. Once the budget is locked, even a yes can turn into "next year."
- **After a clear win,** while it's fresh.
- **In a dedicated meeting,** not tacked onto a status update.

## What to bring

1. **Your wins, with numbers.** Three to five specific results from the past year. Not your job description, your results.
2. **How your role has grown.** New responsibilities, bigger scope, people you now lead.
3. **Market data.** What similar roles pay in your area, from a couple of reputable salary sources.
4. **A number.** A specific figure or range. "I'd like to discuss a raise" is vague; "I'm asking for $105,000" gives us something to work with.

If you've been logging wins all year, this takes an hour. If you haven't, it takes a weekend of digging through old emails. (That's why we built [Brag Levels](/features/brag-levels) and the weekly win prompt.)

## What to say

Keep it simple and calm:

"I'd like to talk about my compensation. Over the past year I've taken on X, delivered Y and Z, and my role has grown to include W. Based on that and what similar roles pay, I'm asking for [number]. What do you think?"

Then stop talking. Let your manager respond.

## If the answer is "not yet"

That's information, not a failure. Ask:

- "What would need to be true for this to be a yes?"
- "Can we agree on those goals and a date to revisit?"
- "Is there anything else we can discuss now, like title, scope or development budget?"

Then write down what you agreed and send a short follow-up email. It keeps everyone honest.

## The quiet truth

Managers can usually advocate harder for someone who makes their case easy. Bring the receipts, ask clearly, and you've done most of my work for me.`,
    faqs: [
      { q: "How much of a raise should I ask for?", a: "Base it on your results and current market pay for your role and location, and ask for a specific number or range rather than a vague increase." },
      { q: "What if my manager says the budget is frozen?", a: "Ask what would need to be true and when you can revisit, and explore non-salary options like title, scope or training budget." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const sortedPosts = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
