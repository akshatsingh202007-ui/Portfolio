export interface ContestPoint {
  contestId: number;
  contestName: string;
  shortName: string;
  rank: number;
  oldRating: number;
  newRating: number;
  delta: number;
  date: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Web & Math' | 'Python & SQL' | 'Utilities';
  year: string;
  summary: string;
  highlights: string[];
  tags: string[];
  links: ProjectRepoLink[];
  equationHint: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: 'Intermediate' | 'Basic' | 'Learning' | 'Workflow';
  levelCode: string;
  summary: string;
  details: string[];
  relatedProjects: string[];
}

export const SITE = {
  name: 'Akshat Singh',
  initials: 'AS',
  tagline: "Just a guy who plays with no's.",
  role: 'First-Year CSE (AI & ML) Student',
  institution: 'Newton School of Technology',
  affiliation: 'in tie-up with S-VYASA University',
  location: 'Bengaluru, India',
  email: 'akshatsingh202007@gmail.com',
  github: 'https://github.com/akshatsingh202007-ui',
  githubHandle: 'akshatsingh202007-ui',
  codeforces: 'https://codeforces.com/profile/aaaakksshhaatttt',
  codeforcesHandle: 'aaaakksshhaatttt',
  linkedin: 'https://www.linkedin.com/in/akshat-singh-ba7a9127b/',
  linkedinHandle: 'in/akshat-singh-ba7a9127b',
  profileImagePath: '/images/profile.jpg',
  resumePath: '/Akshat_Singh_Resume.pdf',
  resumeFilename: 'Akshat_Singh_Resume.pdf',
} as const;

export const HERO_STATS = [
  {
    value: '999',
    label: 'Codeforces Rating',
    detail: 'Max 999 · 12 rated contests',
    href: SITE.codeforces,
  },
  {
    value: '253',
    label: 'Problems Solved',
    detail: '69-day longest streak',
    href: SITE.codeforces,
  },
  {
    value: 'aaaakksshhaatttt',
    label: 'Codeforces Handle',
    detail: 'Practicing in Python',
    href: SITE.codeforces,
    isHandle: true,
  },
  {
    value: '99.46',
    suffix: '%ile',
    label: 'JEE Main Mathematics',
    detail: '2026 Examination',
  },
];

// Actual contest rating history from Codeforces API (handle: aaaakksshhaatttt)
export const CODEFORCES_CONTESTS: ContestPoint[] = [
  {
    contestId: 2275,
    contestName: 'Codeforces Round 1125 (Div. 3)',
    shortName: 'R1125',
    rank: 15688,
    oldRating: 0,
    newRating: 378,
    delta: 378,
    date: 'Oct 2026',
  },
  {
    contestId: 2278,
    contestName: 'Codeforces Round 1131 (Div. 3)',
    shortName: 'R1131',
    rank: 11616,
    oldRating: 378,
    newRating: 626,
    delta: 248,
    date: 'Oct 2026',
  },
  {
    contestId: 2284,
    contestName: 'Codeforces Round 1132 (Div. 2)',
    shortName: 'R1132',
    rank: 7290,
    oldRating: 626,
    newRating: 797,
    delta: 171,
    date: 'Nov 2026',
  },
  {
    contestId: 2280,
    contestName: 'Codeforces Round 1133 (Div. 2)',
    shortName: 'R1133',
    rank: 6456,
    oldRating: 797,
    newRating: 854,
    delta: 57,
    date: 'Nov 2026',
  },
  {
    contestId: 2290,
    contestName: 'Codeforces Round 1134 (Div. 4)',
    shortName: 'R1134',
    rank: 9049,
    oldRating: 854,
    newRating: 945,
    delta: 91,
    date: 'Nov 2026',
  },
  {
    contestId: 2285,
    contestName: 'Codeforces Round 1135 (Div. 2)',
    shortName: 'R1135',
    rank: 6454,
    oldRating: 945,
    newRating: 937,
    delta: -8,
    date: 'Nov 2026',
  },
  {
    contestId: 2288,
    contestName: 'Codeforces Round 1136 (Div. 2)',
    shortName: 'R1136',
    rank: 4337,
    oldRating: 937,
    newRating: 927,
    delta: -10,
    date: 'Nov 2026',
  },
  {
    contestId: 2289,
    contestName: 'Codeforces Round 1137 (Div. 2)',
    shortName: 'R1137',
    rank: 3763,
    oldRating: 927,
    newRating: 883,
    delta: -44,
    date: 'Nov 2026',
  },
  {
    contestId: 2292,
    contestName: 'Codeforces Round 1138 (Div. 3)',
    shortName: 'R1138',
    rank: 4630,
    oldRating: 883,
    newRating: 956,
    delta: 73,
    date: 'Nov 2026',
  },
  {
    contestId: 2294,
    contestName: 'Codeforces Round 1139 (Div. 2)',
    shortName: 'R1139',
    rank: 4726,
    oldRating: 956,
    newRating: 994,
    delta: 38,
    date: 'Dec 2026',
  },
  {
    contestId: 2295,
    contestName: 'Codeforces Round 1140 (Div. 3)',
    shortName: 'R1140',
    rank: 9728,
    oldRating: 994,
    newRating: 954,
    delta: -40,
    date: 'Dec 2026',
  },
  {
    contestId: 2297,
    contestName: 'Codeforces Round 1141 (Div. 2)',
    shortName: 'R1141',
    rank: 5370,
    oldRating: 954,
    newRating: 999,
    delta: 45,
    date: 'Dec 2026',
  },
];

// Strictly verified from inspected GitHub repositories
export const PROJECTS: ProjectItem[] = [
  {
    id: 'scientific-calculator',
    index: '01',
    title: 'Scientific Calculator',
    subtitle: 'Symbolic Flask + SymPy Web Calculator',
    category: 'Web & Math',
    year: '2026',
    summary:
      'A Flask and SymPy calculator supporting exact and approximate results, calculus and algebra operations, implicit multiplication, and calculation history — parsed by a custom recursive-descent parser without eval or sympify.',
    highlights: [
      'Custom recursive-descent parser in calculator.py — user input never touches eval() or sympify()',
      'Isolated worker processes (runner.py) with configurable timeout (CALC_TIMEOUT) and memory cap so slow expressions can be terminated safely',
      'Supports evaluate, differentiate, integrate, definite_integrate, simplify, expand, factor, and solve',
      'Handles implicit multiplication (2π, 3x), exact rational literals, roots, constants, degree mode for evaluation, and pytest coverage (test_api.py, test_calculator.py)',
    ],
    tags: ['Python', 'Flask', 'SymPy', 'pytest', 'HTML/CSS/JS'],
    links: [
      {
        label: 'View Repository',
        url: 'https://github.com/akshatsingh202007-ui/scientific-calculator',
      },
    ],
    equationHint: '∫ f(x) dx',
  },
  {
    id: 'library-management',
    index: '02',
    title: 'Library Management System',
    subtitle: 'Class 12 CS Python + MySQL Backend',
    category: 'Python & SQL',
    year: '2025',
    summary:
      'A menu-driven Python and MySQL backend built for managing books, members, issuing/returning workflows, and automatic late-fine calculation using relational queries.',
    highlights: [
      'Full book CRUD operations: add, display, search by title or author, update, and delete',
      'Tracks members and issued books using parameterized SQL queries and JOINs via mysql.connector',
      'Updates book availability status on issue and return transactions',
      'Calculates late fines automatically at Rs. 5 per day beyond a 14-day borrowing window',
    ],
    tags: ['Python', 'MySQL', 'SQL', 'CLI'],
    links: [
      {
        label: 'View Repository',
        url: 'https://github.com/akshatsingh202007-ui/Library-Management',
      },
    ],
    equationHint: 'R ⋈ S',
  },
  {
    id: 'divide-pdf',
    index: '03',
    title: 'Divide PDF',
    subtitle: 'Double-Sided Printing Utility',
    category: 'Utilities',
    year: '2026',
    summary:
      'A lightweight Tkinter and PyPDF2 desktop tool that splits a PDF into odd pages and reversed even pages so documents can be printed double-sided on a single-sided printer.',
    highlights: [
      'Accepts page trim counts for both the start and end of the source document',
      'Reindexes the remaining page range and separates odd and even pages cleanly',
      'Reverses the even-page sequence for proper manual duplex feeding order',
      'Exports two ready-to-print files: <name>_odd.pdf and <name>_even_reversed.pdf',
    ],
    tags: ['Python', 'PyPDF2', 'Tkinter'],
    links: [
      {
        label: 'View Repository',
        url: 'https://github.com/akshatsingh202007-ui/Divide_Pdf',
      },
    ],
    equationHint: '2k-1 | 2k ↓',
  },
  {
    id: 'instagram-utilities',
    index: '04',
    title: 'Instagram Utilities',
    subtitle: 'Follower & Request Management Scripts',
    category: 'Utilities',
    year: '2026',
    summary:
      'Two focused Python desktop scripts built with Tkinter and Selenium that work from Instagram JSON data exports to review non-followers and process older pending follow requests.',
    highlights: [
      'Unfollow_Nonfollowers: diffs followers.json and following.json to list non-followers and open selected profiles in Chrome',
      'Cancel_Requests: parses exported follow-request JSON sorted oldest-first and filters by a configurable age threshold (DAYS_THRESHOLD)',
      'Uses webdriver-manager with Chrome, paced batch pauses, countdown timers, and stop/skip controls in a Tkinter interface',
    ],
    tags: ['Python', 'Selenium', 'Tkinter', 'JSON'],
    links: [
      {
        label: 'Unfollow_Nonfollowers',
        url: 'https://github.com/akshatsingh202007-ui/Unfollow_Nonfollowers',
      },
      {
        label: 'Cancel_Requests',
        url: 'https://github.com/akshatsingh202007-ui/Cancel_Requests',
      },
    ],
    equationHint: 'F \\ G',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    level: 'Intermediate',
    levelCode: 'LVL 03 / PRIMARY',
    summary:
      'Primary language for competitive programming, mathematical tooling, Flask backends, scripting, and desktop utilities.',
    details: [
      '253+ Codeforces problems solved primarily in Python',
      'Recursive-descent parsing and symbolic math with SymPy & Flask',
      'Supporting libraries used in practice: NumPy, Matplotlib, PyPDF2, Tkinter, Selenium, pytest',
    ],
    relatedProjects: [
      'Scientific Calculator',
      'Library Management System',
      'Divide PDF',
      'Instagram Utilities',
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    level: 'Basic',
    levelCode: 'LVL 02 / FOUNDATIONAL',
    summary:
      'Comfortable with core relational database concepts, table operations, parameterized queries, and straightforward joins.',
    details: [
      'CRUD queries, filtering with LIKE, and multi-table JOINs',
      'Python integration using mysql.connector with transaction commits',
      'Applied in the Class 12 Library Management System backend',
    ],
    relatedProjects: ['Library Management System'],
  },
  {
    id: 'cpp',
    name: 'C++',
    level: 'Learning',
    levelCode: 'LVL 01 / IN PROGRESS',
    summary:
      'Actively learning C++ syntax, memory intuition, and standard library foundations to expand beyond Python for algorithms.',
    details: [
      'Building familiarity with types, loops, functions, and core STL containers',
      'Transitioning problem-solving patterns learned through Python competitive programming',
    ],
    relatedProjects: [],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    level: 'Workflow',
    levelCode: 'TOOLING / DAILY',
    summary:
      'Practical version control workflow for organizing personal repositories, publishing code, and collaborating through forks.',
    details: [
      'Maintaining clean repositories and commit histories on GitHub',
      'Forking, syncing, and exploring open coursework repositories',
    ],
    relatedProjects: [
      'Scientific Calculator',
      'Library Management System',
      'Divide PDF',
      'Instagram Utilities',
    ],
  },
  {
    id: 'ai-dev',
    name: 'AI-Assisted Development',
    level: 'Workflow',
    levelCode: 'TOOLING / ANTIGRAVITY',
    summary:
      'Using Antigravity and AI-assisted workflows intentionally to speed up iteration, inspect edge cases, and build cleaner software while learning underlying fundamentals.',
    details: [
      'Breaking problems into clear specifications before generating or editing code',
      'Reviewing, testing, and verifying outputs rather than blindly accepting them',
      'Exploring AI fundamentals in parallel: tokens, embeddings, transformers, and LLMs',
    ],
    relatedProjects: ['Scientific Calculator'],
  },
];

export const CURRENTLY_LEARNING = [
  {
    title: 'AI & ML Fundamentals',
    detail: 'Tokens, embeddings, attention, transformers, and how LLMs work under the hood.',
    symbol: 'σ(QKᵀ / √d)',
  },
  {
    title: 'Algorithmic Problem Solving',
    detail: 'Number theory, greedy intuition, bit manipulation, implementation, strings, and math on Codeforces.',
    symbol: 'gcd(a, b)',
  },
  {
    title: 'C++ & Systems Fluency',
    detail: 'Strengthening lower-level language intuition alongside Python for competitive programming.',
    symbol: 'O(n log n)',
  },
];

export const TIMELINE = [
  {
    period: 'Dec 2025',
    title: 'Library Management System',
    description:
      'Built the Class 12 CS backend in Python and MySQL with relational book, member, issuing, and fine-calculation workflows.',
  },
  {
    period: 'Feb – Jun 2026',
    title: 'Practical Python Utilities',
    description:
      'Published Divide PDF (PyPDF2 + Tkinter) for duplex printing and Instagram follower/request utilities using JSON exports and Selenium.',
  },
  {
    period: '2026',
    title: 'JEE Main Mathematics — 99.46%ile',
    description:
      'Achieved 99.46 percentile in Mathematics, reinforcing a love for finding structure in difficult problems.',
  },
  {
    period: '2026',
    title: 'Newton School of Technology (S-VYASA)',
    description:
      'Started first year in B.Tech CSE (AI & ML) in Bengaluru, combining mathematics, computer science, and AI fundamentals.',
  },
  {
    period: 'Oct – Dec 2026',
    title: 'Codeforces & Scientific Calculator',
    description:
      'Built a 69-day solving streak, reached 253 problems solved and 999 rating over 12 contests, and created a Flask + SymPy calculator with a custom parser.',
  },
];

export const NAV_ITEMS = [
  { label: 'Home', path: '/', index: '01' },
  { label: 'Projects', path: '/projects', index: '02' },
  { label: 'Skills', path: '/skills', index: '03' },
  { label: 'About', path: '/about', index: '04' },
  { label: 'Contact', path: '/contact', index: '05' },
] as const;

export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Akshat Singh — Mathematics, Algorithms & Software',
    description:
      "Just a guy who plays with no's. Akshat Singh — First-year CSE (AI & ML) student at Newton School of Technology (S-VYASA), Bengaluru.",
  },
  '/projects': {
    title: 'Projects — Akshat Singh',
    description:
      'Inspect Akshat Singh’s real GitHub projects: Scientific Calculator, Library Management System, Divide PDF, and Instagram Utilities.',
  },
  '/skills': {
    title: 'Skills — Akshat Singh',
    description:
      'Honest technical profile: Python (intermediate), MySQL (basic), C++ (learning), Git/GitHub, and AI-assisted development with Antigravity.',
  },
  '/about': {
    title: 'About — Akshat Singh',
    description:
      'Education at Newton School of Technology (in tie-up with S-VYASA University), mathematics, competitive programming, and software engineering.',
  },
  '/contact': {
    title: 'Contact — Akshat Singh',
    description:
      'Get in touch with Akshat Singh via email, GitHub, Codeforces, or LinkedIn.',
  },
};
