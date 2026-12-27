export type TextBlock = {
  type: "text";
  content: string;
};

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** animated files are served as-is so they keep their frames */
  animated?: boolean;
};

export type ImageBlock = Picture & {
  type: "image";
  caption?: string;
  /** breaks out wider than the text column */
  fullWidth?: boolean;
  /** swapped in on small screens, for diagrams that don't shrink well */
  narrow?: Picture;
};

/** pictures side by side at a shared height, stacked on small screens */
export type GalleryBlock = {
  type: "gallery";
  items: Picture[];
  caption?: string;
};

export type YouTubeBlock = {
  type: "youtube";
  videoId: string;
  title: string;
  caption?: string;
};

export type ContentBlock = TextBlock | ImageBlock | GalleryBlock | YouTubeBlock;

export type Project = {
  title: string;
  /** shorter title used on cards, falls back to title */
  shortTitle?: string;
  subtitle: string;
  year: string;
  type: string;
  /** one-line description used on cards */
  summary: string;
  /** headline result shown on cards and link previews */
  stat?: string;
  tags: string[];
  image: string;
  /** image used on cards when it differs from the detail page */
  cardImage?: string;
  /** logos and wordmarks look better letterboxed than cropped */
  imageFit?: "cover" | "contain";
  contents: string[];
  descriptionBlocks: ContentBlock[];
  repoUrl?: string;
  demoUrl?: string;
};

export const projectsData: Record<string, Project> = {
  shopify: {
    title: "SWE @ Shopify",
    shortTitle: "swe @ shopify",
    subtitle: "making sure the money adds up",
    year: "2026",
    type: "internship",
    summary: "building tax infra merchants trust with their money",
    stat: "$1.3M saved for customers annually",
    tags: ["billing", "tax", "distributed systems", "financial infrastructure", "shadow traffic", "load testing"],
    image: "/shopify-wordmark-dark.webp",
    contents: [
      "distributed tax pipeline fix",
      "global billing infrastructure",
      "shadow traffic & cutover controls",
      "load testing before launch",
      "financial infrastructure at scale",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "currently a software engineer at shopify in toronto, working on the financial infrastructure side of things: tax, billing, and all the plumbing that makes sure merchants get charged the right amount at the right time. it's the kind of work where nobody notices when it's right and everybody notices when it's wrong, which honestly makes it pretty fun.",
      },
      {
        type: "image",
        src: "/shopify-office.webp",
        alt: "Shopify's Toronto office looking out at the CN Tower",
        width: 1280,
        height: 853,
        caption: "not a bad view from the toronto office",
      },
      {
        type: "text",
        content:
          "one of the first things i got to work on was a bug in a distributed tax pipeline that was hitting 10,000+ orders a month. i caught it, tracked it down across the pipeline, and shipped the fix. that one change ends up saving customers around $1.3M a year, which is a pretty wild number to attach to a single pr.",
      },
      {
        type: "text",
        content:
          "i've also been building out billing infrastructure across global markets. moving money systems around isn't something you want to yolo, so the rollout leaned on shadow traffic (running the new path alongside the old one and comparing the results), cutover controls so markets could be flipped over gradually, and a lot of load testing before anything went live. the end result is 99.99%+ billing accuracy.",
      },
      {
        type: "image",
        src: "/shopify-globe.webp",
        alt: "Shopify logo beside a globe of commerce traffic across North America",
        width: 2000,
        height: 1050,
      },
      {
        type: "text",
        content:
          "on the scaling side, i work on financial infrastructure that supports 69.5% of us transactions and 79,700+ annualized filings. working at that scale has taught me a ton about designing for correctness first, and about how much care goes into systems people trust with their money.",
      },
    ],
  },
  watched: {
    title: "watched.earth",
    subtitle: "every satellite that passed over you this week",
    year: "2026",
    type: "project",
    summary: "see every public satellite image of earth",
    stat: "3M+ users · 500+ points on hacker news",
    tags: ["typescript", "react", "three.js", "webgl", "web workers", "cloudflare workers", "durable objects", "supabase"],
    image: "/watched-hero.jpg",
    repoUrl: "https://github.com/dev-Armaan/satellites",
    demoUrl: "https://www.watched.earth",
    contents: [
      "3,000,000+ users, 1,000,000 in the first week",
      "500+ points on hacker news",
      "a pass search that can't skip a pass",
      "17,000 satellites animated on the gpu",
      "orbit maths runs in your browser",
      "time-lapses back to 1984",
      "20 languages",
      "open source, 400+ github stars",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "watched.earth does one thing: you give it any place on earth, and it shows you every satellite that passed over it in the last 7 days, plus the actual pictures they took. it's free, there's no sign-up, and the orbit maths runs in your browser.",
      },
      {
        type: "image",
        src: "/watched-landing.jpg",
        alt: "The watched.earth landing page: the headline 'Something watched you this week' beside a globe wrapped in a halo of about 17,000 satellites",
        width: 1600,
        height: 1000,
        caption: "every dot around the globe is a real satellite, roughly where it is right now",
        fullWidth: true,
      },
      {
        type: "text",
        content:
          "i built it solo and open sourced the whole thing. it picked up 500+ points on hacker news and crossed 1,000,000 users in its first week, then cbc, fox news, deutsche welle and la nación wrote about it. it has now passed 3,000,000, which is still a little hard to wrap my head around.",
      },
      {
        type: "text",
        content:
          "the hard part is not missing anything. a narrow camera sweeps past a place in a few seconds, so checking the week at fixed intervals either skips passes or takes forever. instead, the search works out the fastest a satellite could possibly be closing in on your spot and never steps further than that, so a pass can't fall between two samples. then it pins the closest approach to a tenth of a second. i ran it against a one-second brute force on the nastiest cases i could come up with (both poles, the antimeridian, null island) and it missed nothing. a full week for all ~400 satellites it tracks takes 1.3 seconds on one thread.",
      },
      {
        type: "gallery",
        items: [
          {
            src: "/watched-reveal.webp",
            alt: "A pass replay: a scan line moves along the satellite's track and uncovers a Sentinel-2 photo of Palm Jumeirah line by line",
            width: 710,
            height: 710,
            animated: true,
          },
          {
            src: "/watched-timelapse.webp",
            alt: "A time-lapse of the Dubai coast from 1984 to 2026: open sea and desert until 2002, when the outline of Palm Jumeirah appears in the water, then the finished island with the city filling in behind it",
            width: 640,
            height: 640,
            animated: true,
          },
        ],
        caption:
          "a pass replayed the way the camera recorded it, and palm jumeirah showing up in the sea, 1984 to 2026. landsat: usgs, and modified copernicus sentinel data",
      },
      {
        type: "text",
        content:
          "the newest part is going back in time. search a place and, where the archive has enough clear photos, you get it then and now, side by side, and a time-lapse running back to the 1980s: a clear look about every three years, always the same 15 km square, in the same season. no single satellite has been up that long, so the loop starts on landsat 5 and hands over to sentinel-2. that meant matching the colours of cameras built decades apart, and telling a cloud from a city that wasn't there last time.",
      },
      {
        type: "text",
        content:
          "finding the passes is half of it. the other half is matching each one to a real photo in the public archives: sentinel-2, landsat, sentinel-1 radar, and nasa's and eumetsat's weather imagery. that's trickier than it sounds, because an archive's timestamp isn't when the satellite was over you, it's when it started recording the strip, up to 7 minutes earlier. every photo also gets cut on the same grid in the satellite's own pixels, so nothing is warped, and the yearly time-lapse since 2015 lines up with no alignment step.",
      },
      {
        type: "text",
        content:
          "the globe draws all ~17,000 active satellites at once. a vertex shader solves kepler's equation for every one of them, every frame, so the whole swarm lives on the gpu. the sun is placed to about a hundredth of a degree, which means the day/night line and the city lights are where they really are right now.",
      },
      {
        type: "image",
        src: "/watched-pipeline.svg",
        alt: "Diagram of one lookup: place, passes, photos, pixels, and share all run in the browser, each backed by one outside service",
        width: 960,
        height: 428,
        caption: "what runs where for a single lookup. almost all of it is your browser",
        fullWidth: true,
        narrow: {
          src: "/watched-pipeline-narrow.svg",
          alt: "Diagram of one lookup: place, passes, photos, pixels, and share all run in the browser, each backed by one outside service",
          width: 360,
          height: 746,
        },
      },
      {
        type: "text",
        content:
          "doing the heavy lifting on your device also means the backend gets to stay tiny: a few small functions on a cloudflare worker and a locked-down supabase database. that's a nice property to have when a million people show up in a week. usage events wait in a durable object and get written in batches every ten seconds, so a spike doesn't land on the database all at once. it has been through 2,000+ searches a minute, and 99.6% of its 3,000,000+ searches have worked. searches are stored as 10 km cells and raw events are gone after about 48 hours, because a site about being watched probably shouldn't be watching you.",
      },
      {
        type: "text",
        content:
          "people showed up from everywhere, so it now speaks 20 languages, from arabic to thai to vietnamese. each one has its own style guide, and the type is tuned per script instead of borrowed from english. it's all static files, so nothing gets translated while you wait.",
      },
      {
        type: "gallery",
        items: [
          {
            src: "/watched-phone.jpg",
            alt: "watched.earth on a phone: results for Palm Jumeirah, and the time-lapse player with a year slider",
            width: 1536,
            height: 1208,
          },
          {
            src: "/watched-card.jpg",
            alt: "The share card for a pass: a Sentinel-2 photo of Palm Jumeirah beside '260 satellites watched Palm Jumeirah' with altitude, off-nadir angle, and pixel size",
            width: 1200,
            height: 630,
          },
        ],
        caption: "on a phone, and the card every shared link unfurls into",
      },
      {
        type: "text",
        content:
          "the thing i care about most is that it never overclaims. every pass gets one of four labels, and only \"watched\" means there's a real published image of your spot from that pass. the photos are 10 m a pixel at best, so nobody can be made out in them, and the site tells you exactly that.",
      },
    ],
  },
  cagefantasy: {
    title: "CageFantasy",
    subtitle: "fight-week picks, scorecards, and standings",
    year: "2026",
    type: "project",
    summary: "the number one ufc fantasy app",
    stat: "#1 ufc fantasy app on the app store",
    tags: ["next.js", "expo", "react native", "supabase", "postgres", "drizzle", "tanstack query"],
    image: "/cagefantasy-hero.png",
    demoUrl: "https://cagefantasy.com",
    contents: [
      "mma-native fantasy pick'em",
      "fight intelligence & market context",
      "split card locks & scored results",
      "private leagues & live fantasy",
      "native ios app + responsive web",
    ],
    descriptionBlocks: [
      {
        type: "youtube",
        videoId: "detDSuDXrR4",
        title: "CageFantasy iOS demo",
        caption: "a walkthrough of the CageFantasy iOS experience",
      },
      {
        type: "text",
        content:
          "cagefantasy is a skill-based mma fantasy app built around a simple idea: every fight, every pick, one board. instead of treating a fight card like a generic sports slate, it gives fans a full fight-week desk for making calls, following the card, and seeing exactly how their reads stack up. users can pick winners, optionally call the method and finishing round, lock in one Double Down fight, and track detailed results after the final bell.",
      },
      {
        type: "image",
        src: "/cagefantasy-features.png",
        alt: "CageFantasy iOS screens for live odds, fight intelligence, and private leagues",
        width: 1920,
        height: 1080,
        caption: "live card context, fighter intel, and a social league layer in one native flow",
        fullWidth: true,
      },
      {
        type: "text",
        content:
          "the product is designed around the way mma fans actually follow cards: main card, prelims, early prelims, all of it. picks can be made across the full card, while segment-aware locks keep the experience fair: prelim and full-card selections freeze at the first fight, then main-card selections stay open until the main card begins. once the relevant scope locks, other users' picks become visible and the receipts are on the board.",
      },
      {
        type: "text",
        content:
          "scoring rewards conviction and precision without turning the experience into wagering. a correct winner is the foundation, then method, round, decision calls, card sweeps, and the Double Down decision add meaningful strategy. CageFantasy also brings in normalized, two-sided implied probability context from mapped Polymarket markets, making underdog reads visible through the Super Dog mechanic while keeping the product centered on fantasy skill and transparent scorekeeping.",
      },
      {
        type: "image",
        src: "/cagefantasy-ecosystem.png",
        alt: "CageFantasy product ecosystem with live fight data and market context",
        width: 1920,
        height: 1080,
        caption: "an mma-native fantasy layer built around event data, fighter context, and live card momentum",
        fullWidth: true,
      },
      {
        type: "text",
        content:
          "private leagues make the app personal. fans can create invite-only groups, choose main-card or full-card standings, and either share their global picks or create league-specific sheets before lock. commissioners control membership and invite codes, while standings retain every point breakdown so a week of trash talk can always be checked against the scorecard.",
      },
      {
        type: "text",
        content:
          "for Live Fantasy leagues, winner picks can be switched during an active fight when market context is available. the system records each valid switch with its timestamp, odds, fight status, and selection; it also clears any stale method or round call and blocks switches for Double Down fights or effectively settled markets. that audit trail matters: it makes a fast-moving live feature feel intentional, legible, and fair.",
      },
      {
        type: "text",
        content:
          "under the hood, the web product uses next.js, react, typescript, tailwind, tanstack query, supabase auth, postgres, and drizzle. ESPN competition data anchors the event schedule, card order, fighter metadata, live status, and official results, while protected sync and scoring jobs keep the experience current. the active mobile direction is a standalone expo/react native app with native authentication, secure session storage, and dedicated screens for the dashboard, events, picks, leagues, leaderboard, and profile.",
      },
      {
        type: "text",
        content:
          "the response has been wild: cagefantasy became the #1 ufc fantasy app on the app store and picked up 2,000+ users in under two weeks. i solo-engineered the live fantasy mode, which as far as i know is the first of its kind, letting users adjust picks mid-fight off prediction market odds with sub-100ms accuracy.",
      },
    ],
  },
  arxivisual: {
    title: "arXivisual",
    subtitle: "transforming research papers into visual stories",
    year: "2026",
    type: "project",
    summary: "won tartanhacks turning papers into 3blue1brown videos",
    stat: "10M+ views · 1M+ users",
    tags: ["next.js", "fastapi", "claude", "manim", "modal.com", "elevenlabs", "dedalus sdk"],
    image: "/arxivisual-attention.webp",
    repoUrl: "https://github.com/rajshah6/arXivisual",
    demoUrl: "https://arxivisual.org",
    contents: [
      "tartanhacks '26 winner",
      "multi-agent ai pipeline",
      "3blue1brown-style animations",
      "serverless manim rendering",
      "interactive scrollytelling ui",
      "real-time documentation via dedalus sdk",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "built arXivisual at tartanhacks '26 to solve a problem i've personally felt: academic papers are incredibly dense and hard to parse. we won the hackathon by creating a full-stack system that automatically transforms arxiv research papers into interactive visual stories with 3blue1brown-style animated explanations. paste any arxiv url, and within minutes you get a scrollytelling interface where manim animations play inline as you read through the paper. the goal was simple: make cutting-edge research accessible to everyone through animation + narration.",
      },
      {
        type: "text",
        content:
          "the technical architecture is split into a next.js 16 frontend with react 19 and a python fastapi backend orchestrating a sophisticated multi-agent ai pipeline. when you submit a paper, the backend fetches it from arxiv, parses sections using pymupdf4llm or ar5iv html, then runs a sequence of 7 specialized ai agents built with anthropic claude. the sectionanalyzer identifies visualizable concepts, the visualizationplanner creates storyboards with scene breakdowns, and the manimgenerator writes executable python code using manim (3blue1brown's animation library).",
      },
      {
        type: "image",
        src: "/arxiv.png",
        alt: "arXiv paper ingestion and processing",
        width: 2000,
        height: 1111,
        fullWidth: true,
      },
      {
        type: "text",
        content:
          "what made this project especially interesting was implementing a 4-stage quality pipeline with retry logic. code goes through syntactic validation (ast parsing), spatial validation (checking if elements are off-screen), voiceover quality scoring (using both heuristics and llm judges), and render testing before we actually spin up a serverless modal.com container to render the video. this multi-gate approach took our success rate from ~60% on first attempt to ~98% by attempt 3. each failure provides detailed feedback to the code generator, creating a tight feedback loop.",
      },
      {
        type: "text",
        content:
          "one of the coolest parts was integrating the dedalus sdk with context7 mcp for live documentation retrieval. manim's api changes frequently, so instead of relying on static docs that go stale, the manimgenerator agent fetches real-time api references from context7 as it writes code. this was our entry for the 'best use of tool calling' track and it genuinely improved code quality since the agent always had access to current manim syntax. if mcp fails, we fall back to cached docs, but the live approach works remarkably well.",
      },
      {
        type: "youtube",
        videoId: "2PncIouibG8",
        title: "arXivisual demo - TartanHacks '26",
      },
      {
        type: "text",
        content:
          "the voiceover quality validator was critical for maintaining educational standards. we banned phrases like 'now we display...' or 'watch as...' because those are meta-commentary about the animation, not actual explanations of the concept. narration needed to teach, not describe. the validator uses dual scoring: heuristic rules check for banned phrases and concept alignment, while an llm judge evaluates pedagogical quality (like explaining to a high schooler). if scores fall below thresholds, we regenerate with targeted feedback. this strictness paid off as the final narrations actually explain the math and intuition.",
      },
      {
        type: "text",
        content:
          "rendering happens serverlessly on modal.com, where we spin up isolated containers with all the manim dependencies (ffmpeg, cairo, pango, latex). each visualization takes 30-60 seconds to render, and we use elevenlabs for high-quality tts voiceovers synced to the animations. videos get uploaded to cloudflare r2 (s3-compatible storage), and the frontend displays them in a beautiful scrollytelling interface. as you scroll through the paper, sections transform from cards to full-screen, with videos playing inline next to the relevant text. we even render latex equations with katex so the math flows naturally with the prose.",
      },
      {
        type: "image",
        src: "/loading.png",
        alt: "arXivisual processing pipeline with real-time progress",
        width: 2000,
        height: 1295,
      },
      {
        type: "text",
        content:
          "the frontend was built with next.js 16 (app router), react 19, tailwindcss 4, and framer motion for smooth animations. the landing page has this glassmorphic ui with floating shards and a mosaic background that looks pretty sick. we implemented real-time progress tracking with estimated completion times, and added a demo mode where pre-processed papers (like 'attention is all you need') load instantly with a 5-second simulated processing animation for that instant gratification.",
      },
      {
        type: "text",
        content:
          "backend wise, we used python 3.11 with fastapi, sqlalchemy 2.0 async for database operations (sqlite for dev, postgresql for prod), and structured everything around clear separation of concerns. the ingestion system handles both ar5iv html parsing (preferred) and pdf parsing (fallback), extracting sections, equations, figures, and tables while preserving hierarchical structure. the agent orchestrator runs visualizations sequentially with configurable retry counts and failure policies.",
      },
      {
        type: "image",
        src: "/manim.png",
        alt: "3Blue1Brown-style Manim animations generated by AI",
        width: 2000,
        height: 1295,
      },
      {
        type: "text",
        content:
          "performance was interesting to optimize. processing a paper takes 3-6 minutes: a few seconds for arxiv fetching, 5-10s for parsing, 5-10s for parallel section analysis, then 45-150s for visualization generation across 3-5 visualizations, and 90-300s for rendering. the bottlenecks are llm calls (manimgenerator generates 8k tokens) and rendering (modal cold starts + manim execution). we parallelized section analysis and implemented static validation before expensive rendering to minimize compute costs.",
      },
      {
        type: "text",
        content:
          "winning tartanhacks '26 with this was incredible validation that the problem we were solving actually mattered. academic papers shouldn't be gatekeepers of knowledge when we have the tools to make them intuitive and visual. the tech stack came together beautifully: typescript frontend, python backend, claude for agents, elevenlabs for voice, modal for serverless rendering, manim for animations, and dedalus+context7 for live docs. it's a production-grade system that's technically ambitious, pedagogically sound, and genuinely useful.",
      },
      {
        type: "image",
        src: "/tartan.JPG",
        alt: "TartanHacks '26 winning team",
        width: 2000,
        height: 2667,
      },
      {
        type: "text",
        content:
          "building arXivisual with this incredible team made all the difference. the collaborative energy during the hackathon, the late nights debugging modal.com containers, and the rush of seeing our first successful manim render all came together into something we're genuinely proud of. definitely one of the projects i'm most proud of, both technically and personally.",
      },
      {
        type: "text",
        content:
          "it didn't stop at the hackathon either. arxivisual has since grown to 10,000,000+ views and 1,000,000+ users, and the dual-ingestion, 7-agent pipeline now parses 98% of the 10,000+ unique papers people have thrown at it.",
      },
    ],
  },
  ford: {
    title: "SWE @ Ford",
    subtitle: "handling a lot of data",
    year: "2026",
    type: "internship",
    shortTitle: "swe @ ford",
    summary: "made 60 percent of order ops run themselves",
    stat: "60%+ of manual operations automated",
    tags: ["c++", "docker", "java", "spring boot", "kafka", "datadog", "kubernetes"],
    image: "/ford.jpg",
    contents: [
      "automated order validation & persistence",
      "distributed systems instrumentation",
      "datadog apm integration",
      "pipeline architecture & design",
      "performance optimization & monitoring",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "from january to april 2026 i was a software engineer at ford motor company in toronto, building backend infrastructure and automation systems for critical order processing workflows in automotive manufacturing. my work focused on designing scalable distributed systems, implementing observability tooling, and eliminating manual processes through intelligent automation.",
      },
      {
        type: "image",
        src: "/ready-ford.jpg",
        alt: "Ready Set Ford graphic over a race car",
        width: 1850,
        height: 1042,
      },
      {
        type: "text",
        content:
          "one of my primary contributions was owning the design of automated validation and persistence pipelines for order ingestion, built in c++ and shipped with docker. i architected end-to-end pipelines that validate incoming orders against business rules, handle edge cases, and persist data to downstream services without human oversight. this eliminated manual order ingestion paths and reduced human intervention by over 60%, significantly improving throughput and reducing processing errors. the pipeline includes comprehensive validation logic, intelligent retry strategies with exponential backoff, and dead letter queues for orders requiring manual review.",
      },
      {
        type: "text",
        content:
          "i instrumented distributed services across the order processing stack with datadog apm, implementing distributed tracing, custom metrics, and proactive alerting. this gave the team real-time visibility into service health, request latencies, and error rates across microservices. with distributed tracing, we could track individual orders through the entire pipeline, pinpointing bottlenecks and failures with precision. the custom dashboards and alerting system i built drastically reduced mean time to detection and resolution for incidents, enabling low-latency debugging and proactive performance regression detection.",
      },
      {
        type: "image",
        src: "/ford-electric.jpg",
        alt: "Ford's electric lineup under the words go electric",
        width: 1640,
        height: 720,
      },
      {
        type: "text",
        content:
          "working with c++ and docker for the ingest pipelines, alongside java spring boot, kafka for event streaming, postgresql for persistence, and kubernetes for orchestration, gave me deep exposure to enterprise-grade distributed systems architecture. this role was an incredible learning experience in large-scale systems, modern observability practices, and the complexities of automotive software engineering.",
      },
    ],
  },
  baba: {
    title: "Member of Technical Staff @ Baba",
    subtitle: "building the future of american healthcare",
    year: "2025 – 2026",
    type: "internship",
    shortTitle: "mts @ baba",
    summary: "one of the first engineers before they raised 47m",
    stat: "early engineer · $47M+ in funding",
    tags: ["full-stack", "ai integration", "healthcare", "product development"],
    image: "/baba-logo.webp",
    contents: [
      "care-center search platform",
      "prescription intelligence engine",
      "programmatic seo & geospatial queries",
      "sqlalchemy & supabase",
      "core infrastructure",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "baba is the american healthcare company. they connect older adults and their families with dedicated advocates (nurses and social workers) who coordinate their care and navigate the complexities of the medical system. i joined as one of the first engineers, working alongside an incredibly ambitious team of former founders to build the core infrastructure leading up to their public launch. baba has since raised $47m+ in funding.",
      },
      {
        type: "image",
        src: "/baba-website.png",
        alt: "Baba website homepage",
        width: 2000,
        height: 937,
      },
      {
        type: "text",
        content:
          "one of my biggest projects was engineering the most comprehensive care-center search platform in the country. looking at existing options, i realized they were all lacking: terrible ui design, no proximity search features, and no way to directly compare facilities. to fix this, i ingested massive datasets from cms care compare, aggregating and normalizing metrics across 40,000+ nursing homes and assisted living facilities.",
      },
      {
        type: "text",
        content:
          "to enable actual proximity search, i wrote backend logic that converted the raw zip codes provided by cms into precise latitude and longitude coordinates. by leveraging spatial queries within the supabase database, the platform accurately approximates distances and returns relevant results near the user in milliseconds. on the frontend, i built an intuitive ui that lets users select and side-by-side compare up to 5 nursing homes at once across dozens of quality metrics. i also engineered a programmatic seo pipeline, dynamically generating highly optimized landing pages for every city, county, and state to drive organic traffic. the launch was massively successful, generating over 10,000 visits within weeks.",
      },
      {
        type: "image",
        src: "/nursing-search.png",
        alt: "Baba nursing home search platform",
        width: 2000,
        height: 1109,
      },
      {
        type: "text",
        content:
          "i also built a prescription intelligence engine to help patients find lower-cost medications and generic alternatives. to get the foundational data, i built pipelines to ingest the fda's orange book database, effectively cataloging every single approved prescription drug in the usa. then, i integrated pricing data from mark cuban cost plus drug company and cross-referenced it against official cms datasets (like the national average drug acquisition cost) and public insurance formularies.",
      },
      {
        type: "text",
        content:
          "using sqlalchemy and supabase, i architected the backend to intelligently match a user's expensive brand-name prescription to its generic equivalent, query the cost plus drugs pricing, and compare it against the bloated cms averages. this allowed the product to definitively calculate and display the exact out-of-pocket savings for the patient. by relying on reliable apis and free open data sources, i ensured high data accuracy while completely eliminating the need for expensive third-party healthcare licensing costs.",
      },
      {
        type: "youtube",
        videoId: "_Rugn6zsFDs",
        title: "Baba Demo",
      },
      {
        type: "text",
        content:
          "working at baba was chaotic and uncertain, but never dull. there's something sacred about pushing yourself to the limits in the company of other committed people trying to solve a massive societal problem. i'm really proud of the infrastructure i built to help their advocates act as the connective tissue that makes people healthier, saves money, and reduces fraud.",
      },
    ],
  },
  assembl3d: {
    title: "assembl3D",
    subtitle: "copilot for furniture assembly",
    year: "2025",
    type: "project",
    summary: "furniture manuals you can actually follow",
    tags: ["gemini ai", "reka ai", "three.js", "bright data", "next.js", "typescript"],
    image: "/a3D_homepage.png",
    repoUrl: "https://github.com/rajshah6/assembl3D",
    demoUrl: "https://devpost.com/software/assembl3d",
    contents: [
      "intelligent pdf scraping & processing",
      "ai vision analysis with gemini",
      "interactive 3d visualization",
      "real-time assembly chatbot",
      "50+ product library",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "assembl3d is basically a copilot for putting together ikea furniture (or any furniture really). i built this at cal hacks 12.0 with my team because we were tired of staring at confusing 2d assembly manuals that look like hieroglyphics. the idea was simple: take any furniture manual pdf, use ai to understand what's going on, and render the steps in interactive 3d so you can actually see what you're supposed to be doing.",
      },
      {
        type: "text",
        content:
          "the first part was getting the manuals themselves. i used bright data's apis to automatically scrape product info from ikea. their serp api searches google for products, web unlocker downloads protected pdfs, and we cached everything to avoid re-downloading. we ended up with a library of 50+ popular ikea products that you can browse through, or you can just paste any product url and the system will grab it for you.",
      },
      {
        type: "text",
        content:
          "the harder part was making sense of the pdfs. assembly manuals are almost entirely visual with tiny diagrams with arrows and numbers everywhere. we tried text extraction at first but it was basically useless. the pivot was converting each pdf page into a high-res image and feeding it to google gemini. with some careful prompting, gemini could actually parse out the assembly steps, parts list, quantities, tools needed, and even spatial positioning. getting the ai to understand complex ikea diagrams and spit out structured json was probably the biggest technical win of the project.",
      },
      {
        type: "image",
        src: "/a3D_demo.png",
        alt: "assembl3D 3d visualization interface",
        width: 2000,
        height: 1109,
      },
      {
        type: "text",
        content:
          "once we had the structured data, i built the 3d visualization using react three fiber. instead of using pre-made 3d models (which would've limited us to specific products), we generate geometric primitives procedurally based on the dimensions gemini extracts. so you can render any part type on the fly like screws, wooden slabs, brackets, whatever. the viewer lets you step through the assembly process, rotate the camera around with orbit controls, and see exactly how each part fits together.",
      },
      {
        type: "text",
        content:
          "i also added a reka ai chatbot that answers questions about the current step. like if you're confused about which screw to use or how a part should be oriented, you can just ask and it'll help you out. it has context about the entire assembly process and the specific step you're on, so the answers are actually relevant.",
      },
      {
        type: "text",
        content:
          "performance was a real challenge. rendering 50+ parts in 3d got laggy fast, so i spent time optimizing with low-poly primitives, frustum culling, and lazy loading. also had to deal with coordinate system conversions as pdf coordinates don't map directly to three.js 3d space (y-up vs z-up), which was annoying to figure out.",
      },
      {
        type: "youtube",
        videoId: "c-3XQTTbKns",
        title: "assembl3D demo video",
      },
      {
        type: "text",
        content:
          "rate limits were another pain point. gemini has a 60 requests/minute limit and bright data charges per request, so i implemented 500ms delays between api calls and md5-based caching to avoid reprocessing the same files. definitely learned a lot about managing api costs and optimizing scraping workflows.",
      },
      {
        type: "text",
        content:
          "the final product looks pretty polished with smooth animations, responsive design, and it actually works well across devices. built the whole stack with typescript, next.js, and tailwind for the frontend, express and node for the backend, and integrated gemini and reka for the ai stuff. won some recognition at cal hacks which was cool. honestly just proud we built something that actually solves a real problem instead of yet another generic chatbot.",
      },
    ],
  },
  traffic: {
    title: "real time traffic analysis",
    subtitle: "cnn model for real-time traffic analysis",
    year: "2025",
    type: "project",
    shortTitle: "real-time traffic analysis",
    summary: "clocks every car on the highway from live video",
    tags: ["opencv", "ultralytics", "numpy", "supervision", "python"],
    image: "/vtracker.png",
    repoUrl: "https://github.com/dev-Armaan/vehicle-tracker",
    demoUrl: "https://youtu.be/S-3mQ_zNbvw",
    contents: [
      "object detection & tracking",
      "speed estimation",
      "vehicle classification",
      "customizable configuration",
      "video processing & analytics",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "this model estimates vehicle speed by leveraging object detection, tracking, and perspective transformation. it begins by using yolov8 to detect vehicles in each frame of a video. yolo provides bounding boxes around detected objects, along with confidence scores and class labels, allowing the model to differentiate between cars and trucks. vehicles classified as cars are displayed with peach-colored annotations, while trucks and semis are shown in green. once a vehicle is detected, the model assigns it a unique tracker id using bytetrack, ensuring consistent identification even as the vehicle moves across multiple frames.",
      },
      {
        type: "image",
        src: "/vtracker.png",
        alt: "Highway footage with each vehicle boxed and labelled with its estimated speed",
        width: 2000,
        height: 1126,
      },
      {
        type: "text",
        content:
          "to calculate speed, the model records the vertical position of each tracked vehicle over time. since cameras often capture footage from an elevated or angled perspective, the raw pixel displacement of a vehicle may not directly correlate to real-world movement. to address this, the model applies a perspective transformation using a predefined mapping between a source polygon (representing the detected region in the original frame) and a target rectangle (representing a standardized measurement plane). this transformation ensures that movements in the frame correspond proportionally to real-world distances, allowing the model to calculate speed accurately regardless of the camera angle.",
      },
      {
        type: "text",
        content:
          "the model maintains a history of tracked positions for each vehicle, storing them in a time-sequenced queue. when a vehicle has been tracked for long enough, the system calculates its displacement over a known time interval by comparing its initial and final transformed positions. since the frame rate of the video is known, the time elapsed between position updates can be precisely determined. the model then applies a simple kinematic formula, converting the displacement and time into speed, expressed in kilometers per hour.",
      },
      {
        type: "youtube",
        videoId: "S-3mQ_zNbvw",
        title: "Raw vs Processed Footage",
      },
      {
        type: "text",
        content:
          "this approach allows the system to work across different camera angles because the transformation matrix is adjustable. by defining a new source-target mapping specific to each camera setup, the model can adapt to various perspectives while maintaining accurate speed estimation. additionally, because vehicle classification is handled by yolo's object detection network, it remains robust to changes in lighting, background, and road conditions, ensuring reliable classification of different vehicle types in diverse environments.",
      },
    ],
  },
  watonomous: {
    title: "Software Engineer @ WATonomous",
    subtitle: "cloud computing & infrastructure internship",
    year: "2025",
    type: "internship",
    shortTitle: "swe @ watonomous",
    summary: "300 percent more simulation throughput for self driving cars",
    stat: "300% higher simulation throughput",
    tags: ["docker", "kubernetes", "slurm", "cloud-native apis", "microservices", "hpc"],
    image: "/wato.png",
    contents: [
      "automated power outage notification system",
      "cloud-native apis & automation scripts",
      "slurm & kubernetes integration",
      "containerized microservices",
      "hpc cluster deployment",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "in 2025 i was a software engineer at watonomous, university of waterloo's autonomous vehicle research team, focused on developing and maintaining cloud infrastructure and computing solutions to support autonomous vehicle development and testing, with a particular emphasis on building robust, scalable systems that enhance operational efficiency.",
      },
      {
        type: "text",
        content:
          "one of my key achievements was building an automated power outage notification system that leverages cloud-based services and containerized microservices with docker. this system reduced manual reporting delays by 80%, significantly improving response times and operational reliability for the autonomous vehicle testing infrastructure.",
      },
      {
        type: "image",
        src: "/watcloud_machines.png",
        alt: "WATonomous cloud infrastructure architecture",
        width: 2000,
        height: 1106,
      },
      {
        type: "text",
        content:
          "i developed cloud-native apis and automation scripts to integrate with slurm and kubernetes, enabling parallel execution of simulation jobs and increasing throughput by 300%. this integration allowed for efficient resource management and job scheduling across distributed computing environments, supporting the complex computational requirements of autonomous vehicle simulation and testing.",
      },
      {
        type: "text",
        content:
          "my work involved developing and containerizing backend services with docker, deploying them to both cloud and hpc clusters via kubernetes. this approach ensured consistent deployment environments, improved scalability, and enhanced resource utilization across different computing platforms. the containerized architecture enabled seamless scaling and management of services as the team's computational needs grow.",
      },
      {
        type: "image",
        src: "/watcloud_cluster.jpg",
        alt: "WATcloud cluster",
        width: 2000,
        height: 1500,
      },
      {
        type: "text",
        content:
          "working at watonomous gave me invaluable experience in cloud computing, containerization, and distributed systems while contributing to cutting-edge autonomous vehicle research. this role strengthened my skills in cloud infrastructure, devops practices, and high-performance computing while supporting innovative research that advances autonomous vehicle technology.",
      },
    ],
  },
  govcanada: {
    title: "Software engineer @ environment Canada",
    subtitle: "climate reanalysis & data visualization",
    year: "2025",
    type: "internship",
    shortTitle: "swe @ environment canada",
    summary: "sharpened federal climate data by 35 percent",
    stat: "35% better spatial resolution",
    tags: ["python", "pytorch", "scikit-learn", "pandas", "d3.js", "docker", "ci/cd"],
    cardImage: "/gov-dark.webp",
    imageFit: "contain",
    image: "/gov2.png",
    contents: [
      "climate reanalysis model pipeline",
      "ml-based interpolation techniques",
      "interactive web tool development",
      "data visualization & exploration",
      "automated deployments & ci/cd",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "as a software engineer at environment and climate change canada (eccc), i worked in the numerical terrestrial environment prediction section, focusing on developing innovative solutions for climate data analysis and visualization. my role involved building robust systems that helped canadians access and understand decades of environmental data through cutting-edge technology.",
      },
      {
        type: "text",
        content:
          "one of my key contributions was developing a comprehensive climate reanalysis model pipeline that integrated machine learning-based interpolation techniques using scikit-learn and pytorch. this system significantly improved the spatial resolution of missing environmental data by 35%, enabling more accurate climate modeling and analysis. the pipeline processed vast amounts of historical climate data, filling gaps and enhancing data quality for researchers and policymakers.",
      },
      {
        type: "image",
        src: "/govcan_pipeline.png",
        alt: "Environment Canada data pipeline architecture",
        width: 1732,
        height: 907,
      },
      {
        type: "text",
        content:
          "to make this valuable data accessible to the public, i built an interactive web tool that allowed users to explore over 40 years of climate data across 50+ weather stations and 16 different datasets. the tool was developed using python, pandas for data processing, and d3.js for dynamic visualizations, providing canadians with unprecedented access to novel reanalysis datasets. this democratization of climate data helped researchers, students, and the general public better understand environmental trends and changes.",
      },
      {
        type: "text",
        content:
          "throughout my internship, i implemented robust software engineering practices by automating deployments and establishing comprehensive version control using git, docker, and ci/cd internal practices across multiple projects. this ensured reliable, scalable, and maintainable systems that could handle the complex requirements of climate data processing and visualization.",
      },
      {
        type: "image",
        src: "/govcan_weather.jpeg",
        alt: "Climate change extremes",
        width: 2000,
        height: 984,
      },
      {
        type: "text",
        content:
          "working at environment canada provided me with invaluable experience in applying machine learning to real-world environmental challenges, developing user-friendly data visualization tools, and implementing enterprise-level software engineering practices. this role strengthened my skills in data science, web development, and cloud infrastructure while contributing to important climate research that benefited all canadians.",
      },
    ],
  },
  asd: {
    title: "ASD Prediction Model",
    subtitle: "machine learning prediction model",
    year: "2025",
    type: "project",
    summary: "beat professional teams at diagnosing autism",
    stat: "93% diagnostic accuracy",
    tags: ["python", "pandas", "sklearn", "numpy", "matplotlib"],
    cardImage: "/asd2.png",
    image: "/asd.png",
    repoUrl: "https://github.com/dev-Armaan/autism-prediction",
    contents: [
      "dataset tuning",
      "data visualization",
      "supervised learning",
      "hyperparameter tuning",
      "model evaluation",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "more than 75,000,000 people worldwide have been diagnosed with autism spectrum disorder (asd), yet accurate diagnosis remains a challenge. a recent study by the journal of the american medical association found that medical teams could correctly diagnose asd in children only 60-89% of the time. given the scale of the condition, this means millions of individuals may be misdiagnosed or remain undiagnosed, leading to delayed interventions and inadequate support. this is where my model comes in, leveraging machine learning to enhance diagnostic accuracy and provide a data-driven approach to autism prediction.",
      },
      {
        type: "image",
        src: "/kdata.png",
        alt: "Preview of the Kaggle training dataset",
        width: 2000,
        height: 1221,
      },
      {
        type: "text",
        content:
          "the dataset used for training and testing originates from a kaggle community prediction competition. before building the model, i refined the dataset by removing irrelevant or incomplete columns, ensuring the data was clean, consistent, and optimized for machine learning. data visualization techniques, such as correlation heatmaps, were applied to identify relationships between different features, highlighting the most influential parameters contributing to asd prediction.",
      },
      {
        type: "image",
        src: "/asd.png",
        alt: "Correlation heatmap of the ASD dataset features",
        width: 2000,
        height: 1492,
      },
      {
        type: "text",
        content:
          "this project employs supervised learning algorithms, specifically the decision tree classifier and random forest classifier, to predict the likelihood of asd based on approximately 20 related parameters. decision trees are well-suited for this task as they can capture complex, nonlinear relationships in the data, while random forests, being an ensemble of multiple decision trees, enhance generalization and reduce the risk of overfitting.",
      },
      {
        type: "text",
        content:
          "to further improve model performance, i conducted hyperparameter tuning using grid search, systematically testing different parameter combinations to optimize accuracy. additionally, smote (synthetic minority over-sampling technique) was applied to address class imbalance, preventing the model from disproportionately favoring the majority class. class imbalance is a critical issue in medical datasets, where cases of a condition are often far fewer than non-cases, leading to biased predictions. smote generates synthetic examples for the minority class, ensuring a more balanced and fair learning process.",
      },
      {
        type: "image",
        src: "/asd-hyper.png",
        alt: "Hyperparameter grids for the decision tree and random forest search",
        width: 908,
        height: 684,
      },
      {
        type: "text",
        content:
          "to rigorously evaluate the model's effectiveness, i implemented cross-validation, splitting the dataset into multiple subsets to assess performance across different test scenarios. the final model achieved a 93% cross-validation accuracy, surpassing the reported medical diagnosis accuracy range. this indicates that the model has strong potential for assisting healthcare professionals by offering an additional layer of decision support in asd diagnosis.",
      },
      {
        type: "text",
        content:
          "by carefully curating the dataset, applying advanced machine learning techniques, and optimizing hyperparameters, this model provides a reliable, efficient, and scalable approach to asd prediction. improving early detection can lead to timely interventions, personalized support, and better long-term outcomes for individuals with autism.",
      },
    ],
  },
  preppal: {
    title: "PrepPal",
    subtitle: "ai-powered interview prep bot",
    year: "2025",
    type: "project",
    summary: "ai mock interviews that track your eye contact",
    stat: "100+ users in two weeks",
    tags: ["react", "flask", "gcp", "mongodb", "sql"],
    image: "/preppal.png",
    repoUrl: "https://github.com/dev-Armaan/ai-interviewer",
    demoUrl: "https://preppal.work",
    contents: [
      "genai questions",
      "eye tracking",
      "progress dashboard",
      "24/7 accessibility",
      "genai feedback & analytics",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "preppal is an ai-powered interview preparation assistant designed to help users excel in various interview scenarios, whether technical, behavioral, or industry-specific. the platform simulates realistic mock interview sessions, providing personalized and interactive experiences tailored to each user's needs. with preppal, candidates can practice anytime, anywhere, gaining valuable insights to improve their responses and boost confidence before the big day.",
      },
      {
        type: "image",
        src: "/pfeedback.png",
        alt: "PrepPal feedback screen with an overall grade, tone, eye contact, and filler word counts",
        width: 2000,
        height: 1082,
      },
      {
        type: "text",
        content:
          "the core of preppal lies in its dynamic question-and-answer sessions. it offers users the ability to choose between different question sets, such as technical, behavioral, or domain-specific, ensuring a well-rounded preparation. after each session, the ai provides detailed feedback, highlighting strengths and areas for improvement, helping users to focus their efforts on what matters most. this feedback, combined with the system's advanced analytics, enables users to track their progress over time, making continuous improvements in their interview skills.",
      },
      {
        type: "text",
        content:
          "an added feature includes a progress dashboard, which gives users an overview of their performance across different sessions, showing trends and offering suggestions for further practice. the system also integrates eye tracking using opencv to analyze and provide feedback on non-verbal cues during interviews, offering a comprehensive approach to interview preparation.",
      },
      {
        type: "text",
        content:
          "later, preppal integrated the gcp speech-to-text api, which allows users to practice their responses aloud and get instant transcriptions. this feature has significantly boosted user readiness by 40%, as users can review their spoken answers, refine their communication skills, and gain valuable insights into their verbal performance. this integration has been particularly popular, contributing to preppal gaining 100+ active users within just two weeks.",
      },
      {
        type: "youtube",
        videoId: "0uulnpFgpyc",
        title: "preppal demo",
      },
      {
        type: "text",
        content:
          "built with a robust tech stack, preppal combines frontend technologies like react.js and tailwind css with a flask-powered backend, integrating apis from openai and cohere for intelligent question generation and feedback. mysql and mongodb handle the data storage needs, while opencv and recharts provide additional functionality and data visualizations for the user interface.",
      },
      {
        type: "text",
        content:
          "preppal is available 24/7, offering flexibility to users who can practice at their own pace, whenever it suits them. whether you're preparing for a job interview or just sharpening your skills, preppal is here to help take your interview preparation to the next level.",
      },
    ],
  },
  v2world: {
    title: "Armaan's World [v2]",
    subtitle: "my portfolio, cut out of magazines",
    year: "2025 – 2026",
    type: "project",
    summary: "the site you are on right now",
    tags: ["react", "next.js", "typescript", "tailwind", "framer motion", "cloudflare"],
    repoUrl: "https://github.com/dev-Armaan/armaans-world-v2",
    image: "/aworld-collage.jpg",
    contents: [
      "ransom-note intro, 41 typefaces",
      "every project in its own brand's type",
      "⌘k command menu",
      "fully static, no server",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "you're on it right now! in december 2026 i rebuilt this site as a cut-paper collage. the intro is a nod to the loki title sequence: my name flickers through 41 typefaces and scraps of paper, one letter at a time, until it lands on the same clippings as my github readme.",
      },
      {
        type: "text",
        content:
          "every project gets its brand's colours and, where i could match it, the font from its logo. if the real one isn't free, it gets the closest open-licence match. there's also a ⌘k menu for jumping anywhere.",
      },
      {
        type: "image",
        src: "/aworld3.png",
        alt: "The previous design of Armaan's World v2",
        width: 2000,
        height: 1299,
        caption: "what it looked like before the scissors",
      },
      {
        type: "text",
        content:
          "under the hood it's next.js exported to plain files and served by cloudflare, so there's no server to run. fonts are self-hosted, and the intro plays once per visit, or not at all if you've asked your device for less motion.",
      },
    ],
  },
  landingx: {
    title: "Founder @ LandingX",
    subtitle: "created a web dev company for business and personal purposes",
    year: "2024",
    type: "job",
    summary: "started a web studio shipping sites for clients",
    tags: ["react", "next.js", "typescript", "aws", "npm"],
    image: "/landingx.png",
    contents: [
      "app development",
      "client & team communication",
      "performance optimization",
      "cross-device compatibility",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "as the ceo and founder of landingx, i focused on building modern, responsive web applications that met client needs through tailored, cutting-edge solutions. for each project, i first took the time to understand the specific requirements and objectives of the client, gathering insights into their target audience and business goals. using technologies like react.js and node.js, i created dynamic user interfaces and scalable backends to ensure the applications were not only functional but also aesthetically appealing.",
      },
      {
        type: "text",
        content:
          "i used three.js for interactive 3d visuals when the project demanded a more immersive user experience. leveraging tailwind css, i was able to quickly implement customizable styles while ensuring a consistent look and feel across devices, achieving seamless cross-device compatibility. to further ensure quality, i continuously tested applications on various screen sizes and browsers.",
      },
      {
        type: "image",
        src: "/lxinsta.png",
        alt: "LandingX Instagram profile",
        width: 2000,
        height: 432,
      },
      {
        type: "text",
        content:
          "on the deployment side, i utilized vercel and aws to host applications, optimizing performance through content delivery networks (cdns) and fine-tuning load times by up to 30%. in doing so, i ensured a smooth and fast user experience, even with high traffic.",
      },
      {
        type: "text",
        content:
          "my role also involved direct communication with clients, where i translated their needs into technical solutions, ensuring alignment between business objectives and the development process. i worked closely with team members, iterating on designs and implementing features based on feedback. my focus on client satisfaction led to a 95% client retention rate.",
      },
      {
        type: "image",
        src: "/lxdemo.png",
        alt: "FAQ and call-to-action section from a LandingX client site",
        width: 2000,
        height: 1180,
      },
      {
        type: "text",
        content:
          "by managing the full-stack development workflow using vite, npm, and git, i ensured seamless collaboration, version control, and deployment pipelines, which made the development process more efficient and streamlined. this allowed me to scale the business and deliver high-quality web applications to clients.",
      },
    ],
  },
  codeninjas: {
    title: "sensei @ code ninjas",
    subtitle: "developed curriculum & taught students",
    year: "2024",
    type: "job",
    summary: "taught kids to code games in roblox",
    tags: ["lua", "scripting apis", "edtech", "game development"],
    cardImage: "/cninjas-dark.webp",
    image: "/cninjas2.png",
    contents: [
      "curriculum development",
      "game development",
      "code reviews",
      "collaboration with cross-functional teams",
      "edtech integration",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "during my time at code ninjas, i was responsible for developing an engaging programming curriculum for both beginners and intermediate learners. i focused on integrating lua, game development concepts, and computational thinking into the lessons to help students build a strong foundation in coding while keeping them engaged through interactive tutorials and games.",
      },
      {
        type: "text",
        content:
          "i designed and optimized educational games using lua and roblox studio, ensuring that students could apply what they learned in real-time through hands-on projects. by leveraging scripting apis, i enhanced game mechanics and interactivity, which increased student engagement and retention by 30%.",
      },
      {
        type: "image",
        src: "/cninjas3.png",
        alt: "Students coding on laptops at Code Ninjas",
        width: 1120,
        height: 747,
      },
      {
        type: "text",
        content:
          "working closely with a cross-functional team, including designers and educators, i ensured the curriculum met industry standards and aligned with the latest trends in educational technology (edtech). i also conducted code reviews, providing feedback to learners to improve their coding skills and problem-solving abilities. this experience gave me a strong foundation in edtech integration, game development, and fostering a collaborative environment for effective learning.",
      },
    ],
  },
  v1world: {
    title: "Armaan's World [v1]",
    subtitle: "first iteration of my personal website",
    year: "2024",
    type: "project",
    summary: "the original with interactive 3d models",
    tags: ["3d modelling", "aws", "react", "next.js", "tailwind"],
    cardImage: "/v1aworld.png",
    image: "/v1aworld2.png",
    repoUrl: "https://github.com/dev-Armaan/armaans-world",
    contents: [
      "interactive 3d models",
      "modern ui",
      "vite tool",
      "email functionality",
      "aws amplify deployment",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "this project is a personal portfolio website built with a clean and modern ui, featuring interactive 3d models that enhance the user experience. leveraging technologies like javascript, html/css, react, node.js, tailwind css, three.js, emailjs, and vite, i created a visually engaging site that showcases my skills, past experiences, and projects. the website includes links to my socials, resume, and a tech stack display, all presented with an intuitive layout.",
      },
      {
        type: "text",
        content:
          "one of the standout features of the site is the interactive 3d models, such as a customizable pc setup, floating tech stack balls, and a rotating globe, providing a dynamic and engaging browsing experience. the project is deployed using aws amplify, ensuring fast load times and reliable performance across devices.",
      },
      {
        type: "image",
        src: "/v1aworld.png",
        alt: "Contact page of Armaan's World v1 with a 3D globe",
        width: 2000,
        height: 1106,
      },
      {
        type: "text",
        content:
          "email functionality was integrated using emailjs, allowing visitors to contact me directly through the website. the use of vite as a build tool ensures fast load times and an efficient development process. this portfolio demonstrates both my front-end development skills and my ability to integrate creative and interactive elements into web design.",
      },
    ],
  },
  tks: {
    title: "AI INNOVATOR @ TKS",
    subtitle: "9-month human accelerator program",
    year: "2023 – 2024",
    type: "program",
    summary: "consulted for mastercard foundation and cibc",
    tags: ["neural networks", "nlp", "mobile app development", "git"],
    image: "/tks.png",
    repoUrl: "https://tks.life/profile/armaan.gupta#portfolio",
    contents: [
      "deep learning research",
      "cnn development & optimization",
      "technical competitions",
      "cibc & mastercard consulting",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "during my time at tks, i had the opportunity to work on some exciting, cutting-edge ai projects with a focus on leveraging machine learning to address real-world business challenges. one of the key projects i led was a comprehensive 8-year strategy for cibc to attract and retain genz customers. this strategy involved extensive research into customer behavior and preferences, and i used this data to design a mobile app prototype that integrated react, node.js, and aws for a scalable, efficient backend. the app included automation features to streamline the user experience and enhance personalization for genz users. this work required me to balance technical considerations with business needs, ensuring the solution aligned with cibc's long-term goals.",
      },
      {
        type: "image",
        src: "/mnist.png",
        alt: "Grid of handwritten digits with their predicted labels",
        width: 796,
        height: 690,
      },
      {
        type: "text",
        content:
          "in addition to my work with cibc, i dedicated significant time to advancing my knowledge of deep learning, particularly in the areas of natural language processing (nlp) and computer vision (cv). my r&d work focused on optimizing cnn architectures, which led to breakthroughs like improving a text recognition model to 99.5% accuracy, while also enhancing its speed by 27%. i also applied these improvements to other classification tasks, boosting their performance by 15%. these results were a direct outcome of my experimentation with new techniques, such as incorporating attention mechanisms into the cnn, as well as my implementation of advanced data augmentation methods to address overfitting.",
      },
      {
        type: "image",
        src: "/tksmc.png",
        alt: "TKS and Mastercard Foundation title slide: reimagining Uganda's rainfed agriculture system",
        width: 1920,
        height: 1078,
      },
      {
        type: "text",
        content:
          "my efforts were recognized when i won separate technical competitions hosted by the mastercard foundation and cibc, which further cemented my understanding of how emerging technologies can be integrated into business operations. these wins opened doors for me to consult directly with executives at both organizations, where i provided insights into the future integration of ai and machine learning into their systems. through these consultations, i gained invaluable experience working with senior leaders to translate technical ideas into actionable business strategies, ensuring the seamless adoption of new technologies that drive innovation and competitive advantage.",
      },
    ],
  },
  hippocampus: {
    title: "curriculum dev @ hippocampus",
    subtitle: "developed programming curriculum",
    year: "2022",
    type: "job",
    summary: "wrote the coding curriculum for grades 1 to 8",
    tags: ["scratch", "python", "ms office", "google suite"],
    cardImage: "/hcampus-dark.webp",
    image: "/hcampus2.jpg",
    contents: [
      "interactive learning",
      "consumer-focused modules",
      "cross-team collaboration",
      "code reviews",
    ],
    descriptionBlocks: [
      {
        type: "text",
        content:
          "at hippocampus learning, i played a key role in developing engaging, educational programming curriculums for beginner and intermediate students. collaborating closely with a cross-functional team, i helped create summer camp modules that balanced learning outcomes with fun, interactive content. using block-based programming platforms and robotics applications, i designed lesson plans that were both accessible and challenging, ensuring students developed key computational thinking skills while staying engaged.",
      },
      {
        type: "image",
        src: "/hcampus5.jpg",
        alt: "Students gathered around a robotics lesson at Hippocampus",
        width: 1360,
        height: 1020,
      },
      {
        type: "text",
        content:
          "through regular communication with my superiors and team members, i ensured that each module aligned with the needs of the learners, while also pushing their boundaries in terms of programming concepts and problem-solving. one of my main responsibilities was to assess the educational materials and adapt them as needed to make sure they resonated with the students.",
      },
      {
        type: "image",
        src: "/hcampus4.jpg",
        alt: "A student steering a robot along a taped track",
        width: 1360,
        height: 1020,
      },
      {
        type: "text",
        content:
          "i also participated in code reviews, providing constructive feedback to young programmers on how they could improve their code, learn new techniques, and deepen their understanding of programming concepts. this experience helped me foster an environment of continuous learning, where students felt motivated to improve and were encouraged to take risks in their coding journey. overall, my work at hippocampus learning was a fulfilling opportunity to contribute to the next generation of coders while refining my skills in curriculum development, interactive learning, and teamwork.",
      },
    ],
  },
};

// Helper function to get all project slugs
export function getProjectSlugs(): string[] {
  return Object.keys(projectsData);
}

// Helper function to get a project by slug
export function getProject(slug: string): Project | undefined {
  return projectsData[slug];
}

export type ProjectEntry = Project & { slug: string };

// Display order, newest and most notable first
const experienceOrder = [
  "shopify",
  "watched",
  "ford",
  "arxivisual",
  "cagefantasy",
  "baba",
  "watonomous",
  "govcanada",
  "assembl3d",
  "asd",
  "traffic",
  "preppal",
  "v2world",
  "landingx",
  "codeninjas",
  "v1world",
  "tks",
  "hippocampus",
];

// Anything missing from experienceOrder still shows up, at the end, so the
// experiences page and previous/next links always cover every project
const orderedSlugs = [
  ...experienceOrder,
  ...Object.keys(projectsData).filter((slug) => !experienceOrder.includes(slug)),
];

const featuredSlugs = ["watched", "shopify", "arxivisual", "cagefantasy", "ford", "baba"];

const toEntry = (slug: string): ProjectEntry => ({ slug, ...projectsData[slug] });

export function getExperiences(): ProjectEntry[] {
  return orderedSlugs.map(toEntry);
}

export function getFeaturedProjects(): ProjectEntry[] {
  return featuredSlugs.map(toEntry);
}

// "2025 – 2026" groups under its starting year
export function getStartYear(project: Project): number {
  return parseInt(project.year, 10);
}

// Neighbours in display order; the first and last experiences have no previous/next
export function getAdjacentProjects(slug: string) {
  const index = orderedSlugs.indexOf(slug);
  const at = (i: number) => (index >= 0 && i >= 0 && i < orderedSlugs.length ? toEntry(orderedSlugs[i]) : null);
  return { previous: at(index - 1), next: at(index + 1) };
}

