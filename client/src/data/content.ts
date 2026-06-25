/**
 * SINGLE SOURCE OF TRUTH — derived ONLY from Muhammad_resume.docx.
 * Reframed for cinematic storytelling. No fabricated facts.
 */

export const profile = {
  name: "Muhammad Arbi",
  firstName: "Muhammad",
  lastName: "Arbi",
  location: "Karachi, Pakistan",
  address: "7/3 Overseas Co-operative Housing Society, Alamgir Road, Karachi",
  email: "muhammadarbi2809@gmail.com",
  phone: "(0323) 228-6463",
  role: "Young Developer · Hifz Graduate · Curious Mind",
  tagline: "The youngest in the room. Rarely the quietest mind.",
};

export const philosophy = {
  eyebrow: "The Mindset",
  title: "I don't wait to be old enough. I build.",
  body: "Curiosity is my first language. From robotics blocks to lines of Python, I have treated every new tool as a doorway. The discipline of memorizing the Qur'an meets the playfulness of making games — and somewhere in between, an engineer is forming.",
  pillars: [
    { k: "Curiosity", v: "Every new tool is a doorway, not a wall." },
    { k: "Discipline", v: "Hifz taught me focus most adults never learn." },
    { k: "Craft", v: "Apps, games, web — built by hand, refined by repetition." },
    { k: "Growth", v: "Each award is a checkpoint, never a finish line." },
  ],
};

export type JourneyNode = {
  year: string;
  title: string;
  org?: string;
  note: string;
  highlight?: boolean;
};

export const journey: JourneyNode[] = [
  { year: "2016", title: "The Spark", org: "DSI Summer Camp", note: "Where the curiosity first caught fire." },
  { year: "2017", title: "First Robots", org: "Roboticslabs · Mini Bots", note: "Basic → Advance. Programming physical machines with Lego Education WeDo." },
  { year: "2019", title: "Discipline of the Body", org: "Fitnasium", note: "A one-month fitness course — sharpening focus beyond the screen." },
  { year: "2020", title: "Mind Like a Machine", org: "Mental Math · Levels 1–3", note: "Six months to mastery. Level 3: the youngest in the entire class.", highlight: true },
  { year: "2020", title: "Youngest Developer", org: "STEM Roboclub · App Studio", note: "Built Android apps with MIT App Inventor. Earned the Youngest Developer Award at Level 2.", highlight: true },
  { year: "2021", title: "Certified & Decorated", org: "Cisco · APMF", note: "Cisco Office Professional (1st), Web Designing with CSS (1st), Game Studio with Construct 2 (1st)." },
  { year: "2021–2024", title: "Hafiz", org: "Madrasa Khalid bin Waleed", note: "Graduated the Hifz program — the entire Qur'an, memorized.", highlight: true },
  { year: "2022", title: "Engineer's Foundation", org: "NED University", note: "Fundamentals of Python programming. The language of building, formalized." },
  { year: "2022", title: "Under Two Minutes", org: "Pakistan Rubik's Cube Competition", note: "Solving the cube faster than most can describe it." },
  { year: "2023", title: "On the Field", org: "AKU Sports Center", note: "Cricket coaching — discipline carried from desk to pitch." },
  { year: "2025", title: "Top of the Class", org: "AMI School · Grade VII", note: "8A* and 2A's. Excellence as a habit, not an event.", highlight: true },
];

export const process = [
  { n: "01", title: "Explore", body: "Pick up a tool no one expects me to — robotics, App Inventor, Construct, Python." },
  { n: "02", title: "Build", body: "Make something real and playable: an app, a game, a web page." },
  { n: "03", title: "Compete", body: "Test it against others. First positions and awards are the feedback loop." },
  { n: "04", title: "Master", body: "Refine speed and precision: mental math, 65+ wpm, the cube under two minutes." },
];

export type Work = {
  no: string;
  title: string;
  tool: string;
  context: string;
  outcome: string;
};

export const works: Work[] = [
  {
    no: "01",
    title: "Android Applications",
    tool: "MIT App Inventor",
    context: "As one of the youngest builders in the room, designed and assembled working Android apps across two studio levels at STEM Roboclub.",
    outcome: "Youngest Developer Award — App Studio Level 2.",
  },
  {
    no: "02",
    title: "Interactive Games",
    tool: "Construct 2",
    context: "Built playable games from scratch at APMF's Game Studio for Kids — logic, levels, and interaction designed by hand.",
    outcome: "1st Position.",
  },
  {
    no: "03",
    title: "Hand-Written Web",
    tool: "CSS · Web Programming",
    context: "First steps into the web at APMF — structuring and styling pages with hand-written CSS rather than templates.",
    outcome: "1st Position.",
  },
  {
    no: "04",
    title: "Physical Robotics",
    tool: "Lego Education WeDo",
    context: "Programmed real mini-bots at Roboticslabs, progressing from the Basic to the Advance curriculum.",
    outcome: "Basic → Advance progression.",
  },
  {
    no: "05",
    title: "Python Foundations",
    tool: "NED University",
    context: "Studied the fundamentals of Python programming through a university-conducted Software Engineering short course.",
    outcome: "Engineering groundwork laid.",
  },
];

export type Skill = { label: string; group: string };
export const skills: Skill[] = [
  { label: "Python", group: "Code" },
  { label: "CSS / Web", group: "Code" },
  { label: "MIT App Inventor", group: "Build" },
  { label: "Construct 2", group: "Build" },
  { label: "Lego WeDo Robotics", group: "Build" },
  { label: "Cisco Office Pro", group: "Tools" },
  { label: "Mental Math L1–L3", group: "Mind" },
  { label: "Rubik's Cube < 2 min", group: "Mind" },
  { label: "Typing 65+ wpm", group: "Mind" },
  { label: "Hifz · Qur'an", group: "Character" },
];

export type Achievement = { value: string; label: string; sub?: string };
export const achievements: Achievement[] = [
  { value: "8A*", label: "Grade VII Result", sub: "AMI School · 2025 (plus 2 A's)" },
  { value: "Youngest", label: "Developer Award", sub: "STEM Roboclub · App Studio L2" },
  { value: "< 2 min", label: "Rubik's Cube Solve", sub: "Pakistan Competition · 2022" },
  { value: "Hafiz", label: "Qur'an Memorized", sub: "Madrasa Khalid bin Waleed · 2024" },
  { value: "65+", label: "Words / Minute", sub: "Proficient typist" },
  { value: "4×", label: "First Positions", sub: "Web · Games · Cisco · Awards" },
];

export const otherHonors = [
  "Kangaroo Honorable Distinction — Bronze Medal: Grade 2 (English) & Grade 1 (Math)",
  "Youngest in the Class — Mental Math Level 3",
  "2nd Position — Amateur Swimming Competition, Karachi Club (2018)",
];

export const vision = {
  eyebrow: "What Comes Next",
  title: "Just getting started.",
  body: "Every award is a checkpoint, not a finish line. I want to keep building — apps, games, ideas — and grow into a developer who creates things people around the world will use. The youngest today; the most relentless tomorrow.",
};

export const sections = [
  { id: "hero", no: "01", label: "Arbi" },
  { id: "philosophy", no: "02", label: "Philosophy" },
  { id: "journey", no: "03", label: "Journey" },
  { id: "process", no: "04", label: "Process" },
  { id: "work", no: "05", label: "Work" },
  { id: "skills", no: "06", label: "Skills" },
  { id: "achievements", no: "07", label: "Impact" },
  { id: "vision", no: "08", label: "Vision" },
  { id: "contact", no: "09", label: "Contact" },
];
