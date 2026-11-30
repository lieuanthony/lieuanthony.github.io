import type { CaseStudy } from "../CaseStudy";

/** Floont (first shipped as Fluently): a speaking-practice web app. Written as a case study; facts match the shipped app. */
export const floont: CaseStudy = {
    lead:
        "A web app that helps people speak without filler words. You answer a question out loud, and it shows every \"um\", every pause in the middle of a sentence, and every phrase you repeat, then scores the answer. It also prepares people for interviews, from behavioral stories to coding and system design talked through out loud. Speech is turned into text inside your browser, so your audio stays on your own device unless you choose to save it.",

    liveLink: "https://floont.com",
    codeNote: "The GitHub repository is private.",

    glance: [
        { term: "Role", text: "Solo" },
        { term: "Status", text: "Live, in active development" },
        { term: "Pricing", text: "Free, or $5 or $10 a month" },
    ],

    sections: [
        {
            id: "overview",
            title: "Overview",
            blocks: [
                {
                    p: "Fillers like \"um\", \"like\", and \"you know\" make a speaker sound less sure of themselves, and they are hard to notice in your own speech. The usual fix is to record yourself and listen back. That takes time, and most people never do it.",
                },
                {
                    p: "Floont makes that loop take seconds. Pick a question, press Start talking, and answer. When you stop, you see your answer as a transcript and on a timeline, with each mistake marked and a score out of 100. You can play back the exact moment of any mistake, then try the same question again or move on to the next one.",
                },
                {
                    p: "It started as a personal project called Fluently. As it grew into a real product, I renamed it, moved it to its own domain, and added accounts, billing, and email.",
                },
                {
                    figure: {
                        src: "/assets/images/floont_landing.png",
                        alt: "Floont landing page with the headline Speak with confidence and, beside Floo the Raccoon, a sample answer with fillers, a pause, and a repeat marked",
                        caption: "The landing page. The sample answer on the right marks each kind of mistake Floont checks for.",
                    },
                },
            ],
        },
        {
            id: "problem",
            title: "The problem",
            blocks: [
                { p: "I set four requirements before writing any code:" },
                {
                    list: [
                        { term: "Instant feedback.", text: "Results within seconds of finishing an answer, with the mistakes marked on what you said." },
                        { term: "Private by default.", text: "Practice recordings are personal. Audio should not leave the device unless the user asks for that." },
                        { term: "Useful for free, cheap to run.", text: "The core checks had to work for everyone without a subscription, and without paid speech or AI services behind them." },
                        { term: "Fair judgment.", text: "\"Like\" is a filler in \"it was, like, fine\" but not in \"I like pizza\". A tool that flags both gets ignored quickly." },
                    ],
                },
                {
                    p: "The last two pull against each other. Cloud speech and language APIs are the easy way to get accurate results, but they cost money and send audio to someone else's servers. Most of the design work went into getting good results without them.",
                },
            ],
        },
        {
            id: "features",
            title: "What it does",
            blocks: [
                {
                    list: [
                        { term: "Three checks.", text: "Filler words; pace, which separates pauses between thoughts (good) from pauses in the middle of a phrase (a mistake); and redundancy, which catches repeated hedges like \"I think\", crutch words like \"basically\", and phrases that say the same thing twice." },
                        { term: "1,500 questions, picked for you.", text: "Behavioral, technical, meeting, presentation, casual, and storytelling questions across 19 fields, from software engineering and information systems to law and healthcare. Every field has practice beyond interviews. Your role picks your field, and some questions are worded for it, for example \"Why do you want to work as an ICU nurse?\" Users can tag which companies asked a question, and a tag shows only once three people agree." },
                        { term: "Delivery, not just words.", text: "Pitch and loudness are measured for every word, in the browser, and weighed against what was said: a key number said flat, a point rushed or trailing off, a statement that rises like a question, or stress on a small word like \"the\"." },
                        { term: "Fitted to your career level.", text: "Early-career, mid-level, senior, and manager questions go only to people at that level. Software engineers also get system design, concepts like object-oriented programming, and coding problems to talk through." },
                        { term: "Your own questions.", text: "Add questions you want to practice, or paste a job description to get suggestions from it." },
                        { term: "Learns your habits.", text: "Questions you answer come up more, and ones you skip come up less. A question that would get much the same answer as the last one is held back. Names you correct in a transcript are fed back to the speech engine so it spells them right next time." },
                        { term: "13 drills and mock interviews.", text: "A filler-free streak that ends at your first filler, reading a passage with marked pauses, STAR stories, 45-second elevator pitches, tough questions with three seconds to prepare, and a five-question mock interview that, in tech fields, ends with a coding or system design round picked for your level." },
                        { term: "Community exercises.", text: "Users can publish their own question sets for others to practice, with reporting and automatic hiding of reported sets." },
                    ],
                },
                {
                    figure: {
                        src: "/assets/images/floont_practice.png",
                        alt: "Practice page showing a question, a question type menu, focus toggles for fillers, pace, and redundancy, Floo the Raccoon, and a Start talking button",
                        caption: "Practice. Choose a kind of question and the checks you want scored, then answer out loud.",
                    },
                },
            ],
        },
        {
            id: "interviews",
            title: "Interview practice",
            blocks: [
                {
                    p: "Most people who practice speaking are preparing for an interview, so Floont grew a room for each technical round and a way to work on whatever feels hardest.",
                },
                {
                    list: [
                        { term: "Coding interviews.", text: "249 coding problems, talked through out loud for up to 45 minutes, transcribed in pieces while you speak. An optional editor runs Python, JavaScript, Java, or C++ on the problem's examples, entirely in the browser. The score counts the steps an interviewer listens for: restating the problem, edge cases, approaches, complexity, and trade-offs." },
                        { term: "System design.", text: "12 design questions answered while drawing boxes and arrows on a canvas I built for it. The diagram is stored as text, never as an image, so it can be redrawn on the results page and read by Gemini." },
                        { term: "A focus and its method.", text: "In onboarding, people pick what feels hardest, from the options that fit what they practice for: behavioral questions, thinking on the spot, or getting to the point. The daily path, the question sets, and the drills all work on it, and the results page checks the method, for example whether the first sentence gave the answer." },
                        { term: "A story bank.", text: "For behavioral questions, people write down a few real moments once and tag what each can show: leading, a mistake, a disagreement, a hard call. Under a question, the story that fits shows with its notes and the part to tell. The form coaches as you write, asking for the situation, what you did, and how it ended, because a story without those doesn't answer anything." },
                    ],
                },
                {
                    figure: {
                        src: "/assets/images/floont_coding.png",
                        alt: "Coding interview room for Two Sum, with the eight steps to talk through, the problem and its examples on the left, and a Python solution on the right that passed both examples",
                        caption: "The coding room. Talk it through out loud, and optionally run your code on the examples. Here Python runs in the browser through WebAssembly.",
                    },
                },
                {
                    figure: {
                        src: "/assets/images/floont_stories.png",
                        alt: "Story bank with five stories as cards, chips showing which kinds of question they can answer, and one thin story marked as still needing the situation, what you did and how it ended",
                        caption: "The story bank, with sample stories. The chips show which kinds of question the stories cover, and a thin story says what it still needs.",
                    },
                },
            ],
        },
        {
            id: "results",
            title: "The results page",
            blocks: [
                {
                    p: "The results page answers three questions in order: how did I do, where did it go wrong, and what did I actually say.",
                },
                {
                    list: [
                        { term: "Score.", text: "Every answer starts at 100, and each mistake costs 5 points. The list under the score shows each deduction and when it happened." },
                        { term: "What to try next.", text: "One line under the score names the thing to work on first, worked out on the device from that answer alone, such as which filler made up most of the slips." },
                        { term: "Timeline.", text: "The whole answer as one strip, with each filler, pause, and repeat marked where it happened. It is also the audio player: click a mark to hear that moment, or drag along the strip to scrub." },
                        { term: "Transcript.", text: "Each tab marks its own kind of mistake in the text. Words the analyzer is unsure about get a dashed outline, and you decide whether they count." },
                        { term: "Fix it yourself.", text: "If the speech engine misheard a word, you can edit the transcript and the score updates." },
                        { term: "Delivery notes.", text: "Notes on how the voice fit the words, with the good moments too, like a key word that stood out. They never change the score." },
                    ],
                },
                {
                    figure: {
                        src: "/assets/images/floont_results.png",
                        alt: "Results page with a score of 70 out of 100, a list of deductions, a tip for next time, a timeline of marks, and the transcript with fillers highlighted",
                        caption: "Results for a sample answer: the score and deductions, what to try next, the timeline, and the transcript with fillers marked. A dashed outline means Floont is not sure.",
                    },
                },
            ],
        },
        {
            id: "architecture",
            title: "How it works",
            blocks: [
                { p: "Everything that touches audio runs in the browser. The server only stores what the user chooses to save." },
                {
                    steps: [
                        { term: "Record.", text: "The browser records the answer with the MediaRecorder API." },
                        { term: "Transcribe.", text: "OpenAI's Whisper model (base.en) runs on the device through transformers.js, in a Web Worker so the page stays responsive. The model downloads once and is cached: about 80 MB on phones, and up to 290 MB where the graphics card runs it. It returns each word with a start and end time." },
                        { term: "Analyze.", text: "Rule-based analyzers in TypeScript read those words. Fillers are judged with part-of-speech tags from the compromise library, so the verb \"like\" is not flagged. Pace is judged from the gaps between word timestamps. Redundancy is judged from repeated phrases over a time window. Pitch is found with the YIN algorithm on the decoded audio, word by word." },
                        { term: "Score and save.", text: "The score is computed on the device. If the user is signed in, the transcript and results are saved to their account." },
                    ],
                },
                {
                    list: [
                        { term: "Frontend.", text: "React 19, TypeScript, and Vite, hosted on Cloudflare Pages." },
                        { term: "Backend.", text: "Supabase: Postgres, auth (email and Google), file storage for opt-in recordings, scheduled jobs, and Deno Edge Functions for the AI check, billing, reminder emails, and account deletion." },
                        { term: "Speech.", text: "Whisper base.en through transformers.js, with a prompt that keeps fillers in the transcript; by default Whisper tends to clean them out." },
                        { term: "Code and camera.", text: "Code runs in Web Workers: Python through Pyodide, Java through javac and TeaVM, and C++ through clang, all compiled to WebAssembly. Eye contact, a Pro feature, uses MediaPipe's face model, served by Floont itself." },
                        { term: "Payments and email.", text: "Stripe for subscriptions and Resend for email, with their secret keys kept only on the server." },
                    ],
                },
            ],
        },
        {
            id: "privacy",
            title: "Privacy and security",
            blocks: [
                { p: "Privacy shaped the architecture, not only the settings page." },
                {
                    list: [
                        { term: "Audio stays local.", text: "Recordings are uploaded only if a paying user turns on saving recordings, which is off by default. They go to a private storage bucket, one folder per user, can all be deleted from Settings, and are deleted on their own 90 days after a paid plan ends." },
                        { term: "Camera never leaves the device.", text: "The eye-contact check reads the camera in the browser a few times a second. Video and face measurements are never recorded or sent anywhere; only where the speaker looked each second is kept." },
                        { term: "Row Level Security on every table and bucket.", text: "A SQL test signs in as two users and checks that neither can read or change the other's data. It is extended whenever a table is added." },
                        { term: "Strict Content Security Policy.", text: "No inline scripts or styles. Transcripts are rendered as plain text, never as HTML, so nothing a user says can inject markup." },
                        { term: "Adults only.", text: "Each account answers a one-time age and country check. Only whether the person is 18 or older is stored, never the birth date." },
                        { term: "Abuse limits.", text: "Sign-up is protected by Cloudflare Turnstile, and AI requests are rate-limited per user in the database." },
                        { term: "Plain-language policies.", text: "I wrote the Privacy Policy and Terms of Use to match exactly what the code does, with a summary at the top of each." },
                    ],
                },
            ],
        },
        {
            id: "ai",
            title: "Optional AI feedback",
            blocks: [
                {
                    p: "Rules can tell how you spoke, but not whether what you said was any good. So I added an optional second opinion from Google's Gemini. It is off by default. When it is on, only the transcript and the question are sent, never the audio.",
                },
                {
                    list: [
                        { term: "Content feedback.", text: "Whether the answer fits the question, is correct, is well structured, specific, and complete, with what worked, what to fix, and an outline of a stronger answer. It names the subject itself: on a coding question, the data structure, edge cases, and time and space complexity." },
                        { term: "Talking in circles.", text: "Gemini reads for meaning, so the same request also finds where a speaker says an idea again without adding anything. These are listed with the other repeats but cost no points." },
                        { term: "Never trusted blindly.", text: "Every quote Gemini returns is matched against the real transcript in the browser before it is shown, and nothing Gemini says changes the score." },
                        { term: "Built to fail plainly.", text: "Fillers, pace, and repeats are always judged by the browser's rules, so results never wait on Gemini. If the main model is busy or rate-limited, a second model takes over. After three tries on one answer, the app says Gemini is unavailable instead of spending more of the quota." },
                    ],
                },
                {
                    figure: {
                        src: "/assets/images/floont_content.png",
                        alt: "Content tab with a one-line summary, verdicts for on topic, structure, specific, and complete, what worked, what to fix, and an outline of a stronger answer",
                        caption: "The Content tab for a sample answer: a verdict for each criterion, what worked, what to fix, and an outline of a stronger answer.",
                    },
                },
            ],
        },
        {
            id: "product",
            title: "Turning it into a product",
            blocks: [
                {
                    p: "The checks that run in the browser cost nothing per user, so they stay free. Gemini is the one feature with a real per-use limit, which made it the natural line between the free plan and a paid one.",
                },
                {
                    list: [
                        { term: "Three plans.", text: "Everything to practice is free. Plus ($5 a month) adds 300 Gemini credits, reviews of coding and design interviews, saved recordings, progress reports, and habits across answers. Pro ($10) doubles the credits and adds the eye-contact check. Stripe Checkout takes the payment, a webhook keeps each subscription in step, and the plan is only ever checked on the server." },
                        { term: "Costs that can't run away.", text: "A Gemini request takes all its credits or none, and gets them back if Gemini gives no answer. A hidden monthly cap keeps each plan's Gemini spending under half its price. Recordings are saved at 32 kbps, cached in the browser after the first play, and playback is metered, so storage and bandwidth stay inside the free tiers." },
                        { term: "One trial per card.", text: "Only a keyed hash of the card's fingerprint is stored, never the card, so a second trial on the same card is cancelled before any charge." },
                        { term: "Creator referrals.", text: "Creators get a link, code, and QR code that give their audience a 3-day trial. An admin page shows sign-ups and conversions per creator as counts only, never who signed up." },
                        { term: "Reminder emails.", text: "An hourly job can email someone when a streak of three days or more is about to end, or when their weekly goal is slipping. They are opt-in and off by default, sent in the user's own evening, with a one-click unsubscribe." },
                    ],
                },
            ],
        },
        {
            id: "engagement",
            title: "Building a habit",
            blocks: [
                {
                    p: "A practice tool only helps if people come back to it. The home page turns each day into a short path: a warm-up, two focused answers, one answer with everything checked, and a drill. Its first practice step and its drill work on what the speaker said feels hardest, and every other day the warm-up brings back one of their weakest answers from a few days before. Points, streaks, daily quests, and leaderboards give a light reason to return. Leaderboards show first name and last initial only, and users can opt out. The day's drill rotates through the ones aimed at the speaker's weakest skill, and Floo the Raccoon, the app's mascot, guides the way and sits thinking while an answer is analyzed.",
                },
                {
                    figure: {
                        src: "/assets/images/floont_home.png",
                        alt: "Home page with Floo the Raccoon, a daily path of five steps, a streak and points card, a leaderboard, daily quests, and the week's progress",
                        caption: "Home, with sample data: today's path on the left, and the streak, points, leaderboard, quests, and activity on the right.",
                    },
                },
                {
                    figure: {
                        src: "/assets/images/floont_history.png",
                        alt: "History page with filters on the left, totals, a line chart of score rising over twelve answers, and a list of past answers",
                        caption: "History, with sample data: score over time, with past answers to search, filter, and reopen.",
                    },
                },
                {
                    figure: {
                        src: "/assets/images/floont_exercises.png",
                        alt: "Exercises page with search, focus, progress, and sort controls above sideways rows of drills grouped by fillers and pace",
                        caption: "Drills that target one habit at a time, in sideways rows by skill, plus a Community tab for exercises other users publish.",
                    },
                },
            ],
        },
        {
            id: "challenges",
            title: "Challenges",
            blocks: [
                {
                    list: [
                        { term: "Telling a filler from a real word.", text: "\"Like\", \"so\", and \"just\" are fillers only some of the time. The analyzer marks a word as certain only when the grammar settles it; otherwise it marks it as possible and the speaker decides. Those decisions are remembered, and after two of the same call Floont makes it for them." },
                        { term: "A large model in a browser tab.", text: "Running Whisper on the device meant a one-time download of up to 290 MB, a Web Worker to keep the page responsive, and a progress bar that follows the real bytes so the first wait is clear." },
                        { term: "Browser quirks.", text: "Chrome saves recordings without a duration, which breaks seeking in the audio player. The player works around it by seeking past the end once so the browser computes the duration, then jumping back." },
                        { term: "AI on a free tier.", text: "Free-tier requests are limited per day, and failed ones still count. I cut each answer to one request by leaving delivery to the browser's rules and folding talking in circles into the content check, waited longer before giving up on a slow reply, and capped each answer at three tries." },
                        { term: "Counting credits fairly.", text: "Credits are claimed in one database call that takes all of a request's credits or none, under a lock, so simultaneous requests can't overspend, and a request Gemini never answers gives its credits back." },
                        { term: "Compilers in a browser tab.", text: "Running Java and C++ without a server meant loading javac and clang as WebAssembly, about 4 MB and 18 MB, on first use. The runner reads each method's declared types to build the test inputs, stops code that runs longer than six seconds, and turns errors like calling a method as a function into plain advice." },
                        { term: "Judging delivery fairly.", text: "Rising pitch or a slow pace isn't a mistake on its own; it depends on whether the sentence carries a point. The delivery notes find the key words first (numbers, strong words, the point after \"but\") and only then judge the voice against them." },
                        { term: "Stories that actually fit.", text: "Matching stories to questions by keywords offered a coding-puzzle story for \"a time you made a page faster\". Now each of the 60 story questions has its theme set by hand, a question that names no theme offers no story, and the form asks for what a story needs before it is worth matching." },
                        { term: "Moving hosts to take payments.", text: "Vercel's free plan doesn't allow a site that takes payments, so I moved to Cloudflare Pages. Its 25 MiB limit per file ruled out a 25.6 MiB speech engine file, which turned out to be an unused copy, so the build now drops it." },
                    ],
                },
            ],
        },
        {
            id: "practices",
            title: "How I built it",
            blocks: [
                {
                    list: [
                        { term: "Small pull requests.", text: "Every change goes through a feature branch and a pull request. GitHub Actions run tests, linting, and a production build, and Cloudflare Pages builds a preview of each one." },
                        { term: "Real transcripts as tests.", text: "When the analyzer gets a real recording wrong, that exact transcript becomes a regression test before the rule is fixed." },
                        { term: "Pure logic, tested.", text: "Scoring, question picking, pause classification, and filler rules are pure functions, separate from the UI, covered by about 1,500 unit tests." },
                        { term: "Notes alongside the code.", text: "Decisions, module notes, and status are kept in a linked notes vault, so the reasons behind a choice are written down." },
                    ],
                },
            ],
        },
        {
            id: "next",
            title: "What's next",
            blocks: [
                {
                    list: [
                        "Offering Gemini in the EEA, Switzerland, and the UK, which its free tier doesn't allow.",
                        "Tuning the browser's rules, including the new delivery notes, against more real recordings.",
                        "Testing the story bank and the focus methods with real users, and coaching stories further as they're written.",
                    ],
                },
            ],
        },
    ],
};
