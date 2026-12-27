export interface ProjectLinks {
  repo?: string;
  live?: string;
}

/** Amazon Associates tracking tag used for affiliate links to the tabletop
 * games these companion apps are built around. */
export const AMAZON_ASSOCIATE_TAG = "aworldchanger-20";

/** Builds an Amazon search URL tagged with our Associate ID. */
export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_ASSOCIATE_TAG}`;
}

/** Builds a clean Amazon product URL for an ASIN, tagged with our Associate ID. */
export function amazonProductUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_ASSOCIATE_TAG}`;
}

/** A physical game a companion app is built for, linked via Amazon Associates. */
export interface RelatedGame {
  name: string;
  amazonUrl: string;
}

/** How the v2 home page groups projects. */
export type ProjectCategory = "game" | "tabletop" | "app";

/** Display order and headings for the v2 project groups. */
export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "game", label: "Games & stories" },
  { id: "tabletop", label: "Tabletop companions" },
  { id: "app", label: "Apps & tools" },
];

export interface Project {
  slug: string;
  category: ProjectCategory;
  /** Year the project was started. */
  year: number;
  /** Path under public/ to a 3:4 portrait screenshot of the live site in use. */
  screenshot?: string;
  name: string;
  tagline: string;
  description: string;
  technicalDescription: string;
  tags: string[];
  techStack: string[];
  links: ProjectLinks;
  relatedGames?: RelatedGame[];
}

export const projects: Project[] = [
  {
    slug: "find-me",
    category: "game",
    year: 2026,
    screenshot: "/screenshots/find-me.jpg",
    name: "Find Me",
    tagline:
      "Race your friends to spot the shape hidden in a painting and match it to the example",
    description:
      "An image-seek game you can race your friends on. A small shape — a snowflake, a key, a crescent — is tucked somewhere in a famous painting, and you have to find it, then pan, zoom, and rotate until it sits at the same size and angle as the example in the corner. The painting changes weekly, but what you're looking for, and how hard it is to find, change daily. Can you find it and match it faster than your friends? There's only one way to know.",
    technicalDescription:
      "The whole game is one similarity transform mapping image space to screen, with every gesture folded in as a scale/rotation about a pivot plus a pan. Hidden shapes aren't painted into the images — each puzzle declares a few numbers and the shape is drawn in at run time — and an offline pipeline measures each shape's camouflage against the local paint texture to tune a Monday-to-Sunday difficulty ramp aimed at a target time-to-find.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Canvas",
      "GitHub Pages",
      "Browser Game",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "HTML Canvas 2D",
      "Vitest",
      "Playwright (browser smoke tests)",
      "oxlint",
      "sharp (image resize pipeline)",
      "Node tuning scripts (puzzle planning, camouflage solving)",
      "GitHub Pages + GitHub Actions",
    ],
    links: {
      live: "https://findme.ryangano.com/",
    },
  },
  {
    slug: "ai-mysteries",
    category: "game",
    year: 2026,
    screenshot: "/screenshots/ai-mysteries.jpg",
    name: "AI Mysteries",
    tagline:
      "A growing library of interactive mystery stories with multiple endings",
    description:
      "A growing library of AI-generated mystery short stories, each readable online from start to finish. Every mystery has several possible endings that change from read to read, with clues that tie back to their earlier foreshadowing — and a rare special ending waiting for anyone who looks closely enough.",
    technicalDescription:
      "Every book is entirely data-driven with no book-specific content in the code, so new stories ship without a redeploy, backed by an author-facing tooling pipeline that syncs local content into Cosmos DB.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      "Azure Cosmos DB",
      "Azure Static Web Apps",
      "Serverless",
      "Content-Driven",
      "Books & Publishing",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      ".NET 10 minimal API",
      "Azure Cosmos DB",
      "Azure Static Web Apps",
      "Azure App Service",
      "Managed identity (passwordless auth)",
      "Custom .NET console tooling for content sync/seed/diff",
    ],
    links: {
      repo: "https://github.com/RyanGano/ai-mysteries",
      live: "https://ai-mysteries.ryangano.com/",
    },
  },
  {
    slug: "goal-reacher",
    category: "app",
    year: 2023,
    screenshot: "/screenshots/goal-reacher.jpg",
    name: "Goal Reacher",
    tagline: "Financial tracking with shared household budgets and receipt OCR",
    description:
      "A personal finance app for managing bank accounts, savings goals, spending categories, and recurring or scheduled bills. Supports shared household access for multiple people, forecasting charts to see where your money is headed, snapping a photo of a receipt to log it automatically, and a no-login 'Try It Out' mode so visitors can explore before creating an account.",
    technicalDescription:
      "Receipt photos are parsed via Azure Document Intelligence, data lives in Cosmos DB, and shared household access is secured through Microsoft Entra ID.",
    tags: [
      "React",
      "TypeScript",
      "ASP.NET Core",
      "Entity Framework Core",
      "Azure Cosmos DB",
      "Microsoft Entra ID",
      "Fintech",
      "AI/OCR",
    ],
    techStack: [
      "React 18",
      "TypeScript",
      "Bootstrap 5",
      "Recharts",
      "Axios",
      "Decimal.js for money math",
      "ASP.NET Core minimal API",
      "Entity Framework Core",
      "Azure Cosmos DB",
      "Microsoft Entra ID (MSAL / JWT auth)",
      "Azure Key Vault",
      "Azure Document Intelligence (receipt OCR)",
      "Azure Static Web Apps + App Service",
    ],
    links: {
      live: "https://goalreacher.app/",
    },
  },
  {
    slug: "route-weather-tracker",
    category: "app",
    year: 2026,
    screenshot: "/screenshots/route-weather-tracker.jpg",
    name: "When to Drive",
    tagline: "Live road and weather conditions for a specific mountain drive",
    description:
      "A travel-planning utility that shows live road and weather conditions, webcams, and forecasts for the mountain passes along a chosen driving route, so you can decide when it's actually a good time to hit the road.",
    technicalDescription:
      "Aggregates state DOT traffic data and weather APIs into a single real-time dashboard, orchestrated with .NET Aspire.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      ".NET Aspire",
      "Azure Key Vault",
      "Weather API",
      "Travel & Utility",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 7",
      "React Bootstrap",
      "React Router v7",
      "Axios",
      ".NET 10 Web API",
      ".NET Aspire (AppHost / ServiceDefaults orchestration)",
      "Azure Key Vault (DefaultAzureCredential)",
      "WSDOT Traffic API",
      "OpenWeatherMap API",
      "xUnit tests",
    ],
    links: {
      repo: "https://github.com/RyanGano/route-weather-tracker",
      live: "https://www.whentodrive.com/",
    },
  },
  {
    slug: "skull-king",
    category: "tabletop",
    year: 2024,
    screenshot: "/screenshots/skull-king.jpg",
    name: "Skull King Scorer",
    tagline: "Digital scorekeeper for the Skull King card game",
    description:
      "A digital scoring companion for the physical Skull King card game. Tracks players, bids, tricks, and scores across the game's fixed 10-round structure, with support for the expansion pack, difficulty options, and a random-bid mode. Everyone at the table sees score updates on their own device in near real time.",
    technicalDescription:
      "Multiple players stay in sync via short polling with hash-based change detection, without needing a persistent backend connection.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      "Game Companion",
      "Multiplayer",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      ".NET 10 minimal API",
      "Entity Framework Core (in-memory, intentionally ephemeral)",
      "Azure Static Web Apps + App Service",
      "xUnit unit + integration tests (WebApplicationFactory)",
    ],
    links: {
      repo: "https://github.com/RyanGano/skull-king",
      live: "https://skullk.ing/",
    },
    relatedGames: [
      {
        name: "Skull King",
        amazonUrl: amazonProductUrl("B00CK1EJG8"),
      },
      {
        name: "Skull King Expansion",
        amazonUrl: amazonProductUrl("B0FTBPFLQK"),
      },
    ],
  },
  {
    slug: "code-review-trainer",
    category: "app",
    year: 2025,
    screenshot: "/screenshots/code-review-trainer.jpg",
    name: "Code Review Trainer",
    tagline: "AI-generated code samples for practicing code review skills",
    description:
      "A training tool for practicing code review. AI generates code samples with intentionally hidden issues for you to review, then evaluates your review and gives feedback on what you caught and what you missed.",
    technicalDescription:
      "Azure OpenAI both generates the flawed code samples and evaluates the quality of submitted reviews.",
    tags: [
      "React",
      "TypeScript",
      ".NET",
      "Azure OpenAI",
      "AI/LLM",
      "Developer Tools",
    ],
    techStack: [
      "React",
      "TypeScript",
      "C# .NET minimal API",
      "Azure OpenAI",
      "Azure Static Web Apps",
    ],
    links: {
      repo: "https://github.com/RyanGano/code-review-trainer",
      live: "https://codereviewtrainer.com/",
    },
  },
  {
    slug: "catandomizer",
    category: "tabletop",
    year: 2022,
    screenshot: "/screenshots/catandomizer.jpg",
    name: "Catandomizer",
    tagline: "Generates random, valid board layouts for Settlers of Catan",
    description:
      "A companion tool for the Settlers of Catan tabletop game that builds a randomized but valid board layout, including harbors and number tokens, so players don't have to shuffle tiles by hand. Layouts can be recalculated on demand, reproduced later from a shareable ID, or reset to the game's standard beginner layout.",
    technicalDescription:
      "A Blazor WebAssembly frontend renders the hex board client-side from JSON returned by a separate ASP.NET Core minimal API, which owns the board generation and validation logic.",
    tags: [".NET", "Blazor", "Azure App Service", "Game Companion"],
    techStack: [
      "Blazor WebAssembly",
      "ASP.NET Core minimal API",
      "Azure App Service",
    ],
    links: {
      repo: "https://github.com/RyanGano/Catandomizer",
      live: "https://catandomizer.azurewebsites.net/",
    },
    relatedGames: [
      {
        name: "CATAN (Settlers of Catan)",
        amazonUrl: amazonSearchUrl("Catan board game"),
      },
    ],
  },
  {
    slug: "score-keeper",
    category: "tabletop",
    year: 2023,
    screenshot: "/screenshots/score-keeper.jpg",
    name: "Score Keeper",
    tagline: "A multi-game digital scorekeeper for tabletop board games",
    description:
      "A companion app for keeping score across several tabletop board games from one place, currently supporting Skull King and Roll Through the Ages. Players are added once and remembered between sessions, and each game gets its own tailored scoring UI for that game's specific rules.",
    technicalDescription:
      "Built as a create-react-app single-page app with no backend; the active player roster persists client-side via cookies, and each game's scoring logic lives in its own self-contained module under src/games.",
    tags: ["React", "TypeScript", "Azure Static Web Apps", "Game Companion"],
    techStack: [
      "React 18",
      "TypeScript",
      "Create React App",
      "React Bootstrap",
      "React Router",
      "react-cookie",
      "styled-components",
      "Azure Static Web Apps",
    ],
    links: {
      repo: "https://github.com/RyanGano/score-keeper",
      live: "https://scorekeeper.ryangano.com/",
    },
    relatedGames: [
      {
        name: "Roll Through the Ages",
        amazonUrl: amazonSearchUrl("Roll Through the Ages board game"),
      },
      {
        name: "Skull King",
        amazonUrl: amazonProductUrl("B00CK1EJG8"),
      },
    ],
  },
  {
    slug: "make-it-pour",
    category: "game",
    year: 2026,
    screenshot: "/screenshots/make-it-pour.jpg",
    name: "Make it Pour",
    tagline:
      "A fast, touch-friendly arcade game: drag the bottle, hold to pour, fill the cups before the clock runs dry",
    description:
      "A fast, touch-friendly arcade game for phones and desktop. Drag the bottle, hold to pour, and fill the sliding cups before the 60-second clock runs out. Every filled cup raises a combo multiplier and adds a little time back, so a good streak keeps the round alive; golden cups pay triple and add even more. Cups get faster, thirstier, and more numerous as the round goes on, and your best score is saved in the browser.",
    technicalDescription:
      "One self-contained index.html with no build step, no dependencies, and no network calls — the whole game runs on a single device-pixel-ratio-aware canvas. Pointer Events unify mouse and multi-touch aiming, sound effects are synthesized on the fly with the Web Audio API, and the high score persists in localStorage.",
    tags: ["Vanilla JS", "Canvas", "Browser Game", "GitHub Pages"],
    techStack: [
      "Vanilla HTML / CSS / JavaScript",
      "HTML Canvas 2D (device-pixel-ratio aware)",
      "Pointer Events (unified mouse + multi-touch input)",
      "Web Audio API (procedural sound effects)",
      "localStorage (persistent high score)",
      "No build step, no dependencies",
      "GitHub Pages",
    ],
    links: {
      repo: "https://github.com/RyanGano/make-it-pour",
      live: "https://ryangano.github.io/make-it-pour",
    },
  },
  {
    slug: "legendary-picker",
    category: "tabletop",
    year: 2026,
    screenshot: "/screenshots/legendary-picker.jpg",
    name: "LegendaryPicker",
    tagline:
      "Builds a random, legal setup for the Marvel Legendary deck-building game",
    description:
      "A setup generator for the Marvel Legendary deck-building game. Choose how many people are playing and which base games and expansions to include, then get a random legal setup with a checklist of the cards and supplies to lay out. It supports First Edition, Villainous, and Revised rule editions, including compatible combinations of boxes.",
    technicalDescription:
      "A React frontend lets players select boxes, player count, and rules edition, while a .NET 10 Minimal API loads sourced box catalogs and generates a legal draw with its required setup components. The API returns the setup for the browser to render as a checklist; the catalog and game rules are stored as JSON data and covered by service tests.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      "Azure App Service",
      "Game Companion",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "ASP.NET Core .NET 10 Minimal API",
      "JSON-based game catalog and setup rules",
      "Azure App Service",
      "GitHub Pages",
      "xUnit tests",
    ],
    links: {
      repo: "https://github.com/RyanGano/LegendaryPicker",
      live: "https://legendary.ryangano.com",
    },
  },
  {
    slug: "prayers-needed",
    category: "app",
    year: 2026,
    screenshot: "/screenshots/prayers-needed.jpg",
    name: "Prayers Needed",
    tagline: "Ask for prayer, pray for someone, and see that people prayed",
    description:
      "A quiet place to ask for prayer or to pray for someone else, with no account needed for either. Tap the prayer hands and a counter goes up, so the person who asked can see that people prayed, and the next prayer appears straight away. Each request gets a private link for posting updates, marking it answered, or removing it, and every request is reviewed before it appears publicly.",
    technicalDescription:
      "A React site on GitHub Pages talks to a .NET 10 minimal API backed by Postgres, with the whole thing built to stay on free tiers. There are no accounts, so ownership rests on a random private link kept in the URL fragment and stored only as a hash. Every write passes through one normalization module and text stays plain text, while IP addresses are never stored.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      "PostgreSQL",
      "Microsoft Entra ID",
      "Azure App Service",
      "GitHub Pages",
      "Community",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router",
      "ASP.NET Core .NET 10 minimal API",
      "Dapper + Npgsql",
      "Neon Postgres",
      "Microsoft Entra ID (MSAL / JWT auth for moderators)",
      "Vitest",
      "Playwright (browser tests)",
      "xUnit integration tests against real Postgres",
      "oxlint",
      "Azure App Service",
      "GitHub Pages + GitHub Actions",
    ],
    links: {
      live: "https://prayersneeded.ryangano.com",
    },
  },
  {
    slug: "push-n-pull-trivia",
    category: "game",
    year: 2026,
    screenshot: "/screenshots/push-n-pull-trivia.jpg",
    name: "Push-n-Pull Trivia",
    tagline:
      "A trivia tug of war you play one turn at a time with a friend or a stranger",
    description:
      "A flag sits in the middle of a rope. On your turn you answer three questions, picking easy, medium or hard before each one, and every right answer pulls the flag toward you: one notch, two or three. Then your opponent takes a turn and pulls it back. Drag the flag ten notches to your end and you win. Send a friend a five-letter code or get matched with someone new, turn on notifications to hear when it's your move, and take your turn whenever you like. There's no account, just a name.",
    technicalDescription:
      "A React site on GitHub Pages talks to a .NET 10 minimal API on Azure's free tier, with SQLite on the App Service's disk. The server is the only judge: the browser never sees an answer before it's given, the server's clock decides the 20 seconds, and asking again returns the same question, so a reload can't swap a hard one out. Turn alerts go out through Web Push, and the questions mix a bundled set with a monthly copy of Open Trivia DB.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      ".NET",
      "SQLite",
      "Azure App Service",
      "GitHub Pages",
      "Browser Game",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router",
      "zod",
      "ASP.NET Core .NET 10 minimal API",
      "Dapper + SQLite",
      "Web Push (VAPID)",
      "Microsoft Entra ID (admin stats)",
      "Vitest + Testing Library",
      "xUnit integration tests",
      "oxlint",
      "Azure App Service (Free F1)",
      "GitHub Pages + GitHub Actions",
    ],
    links: {
      live: "https://trivia.ryangano.com",
    },
  },
  {
    slug: "gano-family-recipes",
    category: "app",
    year: 2026,
    screenshot: "/screenshots/gano-family-recipes.jpg",
    name: "Gano Family Recipe Box",
    tagline: "Family recipes, made easy to cook from a phone",
    description:
      'The Gano family\'s recipes as index cards in a wooden box, searchable by name or ingredient and sorted under category tabs. Each card has a batch scaler and ingredients you can tick off, and cook mode walks through one big step per screen with that step\'s amounts. You can move between steps hands-free by saying "next" or "back", have each step read aloud, and start timers that keep running between steps and survive a reload. The screen stays awake while you cook.',
    technicalDescription:
      "A React single-page app with no backend: each recipe is a typed TypeScript module, and the app reaches them only through one API file so a real database could replace them later. Cook mode is built on browser APIs: Web Speech for voice commands and read-aloud, the Screen Wake Lock API to keep the phone awake, Web Audio for timer chimes, and localStorage so timers and your place in a recipe survive a reload.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "GitHub Pages",
      "Web Speech API",
      "Cooking",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "Web Speech API (voice commands and read-aloud)",
      "Screen Wake Lock API",
      "Web Audio API (timer chimes)",
      "localStorage (timers and cook-mode progress)",
      "Vitest (recipe consistency checks + unit tests)",
      "GitHub Pages + GitHub Actions",
    ],
    links: {
      repo: "https://github.com/RyanGano/gano-family-recipes",
      live: "https://recipes.ryangano.com/",
    },
  },
  {
    slug: "game-chooser",
    category: "tabletop",
    year: 2026,
    screenshot: "/screenshots/game-chooser.jpg",
    name: "Game Chooser",
    tagline: "Find the right board game on our shelf for tonight",
    description:
      "Our family's board game collection, about 300 games, in one searchable list. Narrow it down by how many people are playing, the youngest player's age, how much time you have, difficulty, style, genre or theme, then browse what's left or let it pick one for you. Each game has a short description and a link to how-to-play videos, and a shelf map shows which cubby the box is in.",
    technicalDescription:
      "A static site with no framework, dependencies or build step: the whole catalog is one JSON file, filtered and grouped in the browser. Node.js scripts add new games, pull covers and box sizes from BoardGameGeek, and use those sizes to work out which cubby on the real shelf has room. Open pages compare their files with the live ones and offer a refresh when the catalog changes.",
    tags: ["Vanilla JS", "GitHub Pages", "Game Companion"],
    techStack: [
      "Vanilla HTML / CSS / JavaScript",
      "JSON-based game catalog and shelf plan",
      "Node.js scripts (BoardGameGeek covers and box sizes, shelf planning)",
      "No build step, no dependencies",
      "GitHub Pages",
    ],
    links: {
      repo: "https://github.com/RyanGano/game-chooser",
      live: "https://games.ryangano.com/",
    },
  },
  {
    slug: "make-your-way",
    category: "game",
    year: 2026,
    screenshot: "/screenshots/make-your-way.jpg",
    name: "Make Your Way",
    tagline: "Illustrated stories where you choose what happens next",
    description:
      "A small library of illustrated branching stories, from a lighthouse mystery to a research station under the ice of Europa. Read a passage, pick what happens next, and keep going until you reach one of the 20 or more endings in each story. You can also type an action in your own words or talk to the characters you meet. A map fills in with the places you've been, so you can go back and choose differently.",
    technicalDescription:
      "A static site with no framework or build step: each story is a plain text file, and a script checks it for broken links, loops, dead ends and reading time. The optional storyteller is a Cloudflare Worker running Llama 3.1 8B on Workers AI. It matches typed actions to the choices already written and never invents new branches. If it can't be reached, the stories still work with their buttons alone. The line drawings are generated with FLUX.",
    tags: ["Vanilla JS", "GitHub Pages", "Books & Publishing", "Browser Game"],
    techStack: [
      "Vanilla HTML / CSS / JavaScript",
      "Plain-text story format with a Node.js checker",
      "Cloudflare Workers + Workers AI (Llama 3.1 8B)",
      "FLUX schnell (line-art illustrations)",
      "localStorage (reading progress and endings found)",
      "No build step, no dependencies",
      "GitHub Pages",
    ],
    links: {
      repo: "https://github.com/RyanGano/make-your-way",
      live: "https://make-your-way.ryangano.com/",
    },
  },
];
