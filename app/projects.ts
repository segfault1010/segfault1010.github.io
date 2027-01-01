export const projects = {
  repomind: {
    name: "RepoMind",
    repo: "RepoMind",
    demo: "https://getrepomind.pages.dev/demo",
    intro:
      "AI code search with answers you can trace to the exact lines in a repository.",
    tools: ["Python", "FastAPI", "pgvector", "Next.js"],
    question: "How do you keep a citation useful after the code changes?",
    problem:
      "A link to line 42 on the main branch can point to entirely different code tomorrow. I built RepoMind to tie every result to a file, a line range and the specific commit that was searched.",
    flow: [
      "Git commit",
      "Tree-sitter",
      "BGE embeddings",
      "pgvector",
      "Source lines",
    ],
    design:
      "In the local stack, FastAPI queues imports in Redis. A worker splits files into searchable chunks with Tree-sitter and stores their embeddings in PostgreSQL. A search compares the question with those chunks and returns matching source ranges.",
    challenge: "Reindexing without interrupting search",
    solution:
      "I kept the last complete snapshot available while the worker built a new one. Failed imports can retry without exposing a partial index. Unchanged chunks reuse their embeddings, so editing one function doesn’t require embedding the whole repository again.",
    results: [
      [
        "519 → 42 ms",
        "Median indexing time across three local trials with one changed function in 24 files. The worker reused 95 of 96 embeddings.",
      ],
      [
        "13 of 17",
        "Answerable test questions with relevant code in the first five results across Flask, Requests and Click. This measures retrieval, not answer accuracy.",
      ],
    ],
    check:
      "In the public demo, choose a sample repository, ask a question and open a citation. Check whether the linked lines support the answer. The hosted demo uses Cloudflare infrastructure.",
  },
  auctionhub: {
    name: "AuctionHub",
    repo: "AuctionHub",
    demo: "https://auctionhub-iota.vercel.app/",
    intro:
      "Live multiplayer cricket auctions with real-time bidding and tournament simulations.",
    tools: ["TypeScript", "React", "Node.js", "Supabase"],
    question: "What happens when two managers bid at once?",
    problem:
      "In a private auction, ten franchise managers can see the same price. Two can act on it before either sees the other’s bid. I needed a single source of truth for the winning bid, the clock and each team’s remaining budget.",
    flow: [
      "Bid + version",
      "Node.js API",
      "Validate bid",
      "PostgreSQL",
      "Updated room",
    ],
    design:
      "The server checks a bid against the room state and saves the update in one database transaction. Simultaneous requests for the same room share a read within a server instance to reduce duplicate database work.",
    challenge: "Preventing a stale bid from overwriting a newer one",
    solution:
      "I used optimistic concurrency control. If two managers bid against version 12, the first successful write advances the room to version 13. The second write still expects 12, so the database rejects it. The manager can bid again at the current price.",
    results: [
      [
        "30,345",
        "IPL deliveries used to model the probabilities of scoring runs and losing a wicket.",
      ],
      [
        "2,000",
        "Seasons simulated per tournament to compare the squads assembled in the auction.",
      ],
    ],
    check:
      "Create a room and invite a second manager. Claim different franchises and bid on the same player. Playwright tests cover desktop and mobile bidding, restart recovery and tournament simulation.",
  },
  pagepilot: {
    name: "PagePilot",
    repo: "PagePilot",
    demo: "https://pagepilot-audit.vercel.app/",
    intro:
      "Landing page audits that pair HTML checks with AI suggestions for improving the user experience.",
    tools: ["React", "Express", "Gemini", "Supabase"],
    question: "What should you fix first on a landing page?",
    problem:
      "A score alone doesn’t tell a designer why a visitor might miss the next step. I built PagePilot to turn a public URL into a short list of issues, quick wins and recommendations.",
    flow: [
      "Public URL",
      "HTML extraction",
      "Page checks",
      "Gemini review",
      "Scored report",
    ],
    design:
      "An Express API retrieves the page and extracts signals from its HTML. The audit engine combines these measurements with a structured Gemini review. The server calculates scores and sends the report to the React interface.",
    challenge: "Separating measurements from judgment",
    solution:
      "A program can check for a heading. Deciding whether it explains the product takes context. PagePilot keeps the HTML checks separate from the model’s assessment and applies scoring rules on the server. A deeper audit can use browser screenshots to check visual hierarchy.",
    results: [
      [
        "7 categories",
        "The report breaks down the overall score so you can see which parts of the experience need attention.",
      ],
      [
        "Repeat audits",
        "Saved projects support scheduled checks and alerts, so teams can track changes after a redesign.",
      ],
    ],
    check:
      "Enter a public landing page URL. Pick one recommendation, compare it with the original page and decide which change you would test first.",
  },
  civiclens: {
    name: "CivicLens Bengaluru",
    repo: "civiclens-bengaluru",
    demo: "https://civiclens-bengaluru.vercel.app/",
    intro:
      "A civic reporting app for Bengaluru where residents can report issues and verify repairs.",
    tools: ["Next.js", "Gemini", "PostGIS", "Supabase"],
    question: "If a complaint is closed, was the problem fixed?",
    problem:
      "A closed ticket tells residents very little about a pothole outside their home. At the Forge ’26 Gen AI Buildathon, I teamed up with R Saravanan and Karthikeyan R S to build CivicLens around evidence of repairs.",
    flow: [
      "Photo or voice",
      "Gemini triage",
      "Officer review",
      "Repair photo",
      "Resident check",
    ],
    design:
      "A resident marks a location and adds a photo or voice note. Next.js routes send the evidence to Gemini for classification and severity assessment. PostgreSQL and PostGIS store the report and its location. Officers see cases assigned to their authority.",
    challenge: "Giving residents the final check",
    solution:
      "An officer must attach a repair photo before requesting closure. Only the person who submitted the report can confirm the repair or reopen the case. The public dashboard distinguishes confirmed repairs from administrative updates.",
    results: [
      [
        "5,000",
        "Bengaluru complaints from the public Sahaaya archive shown on the Complaint Wall, one square per record.",
      ],
      [
        "1,573",
        "Records marked closed in that sample. The archive did not show whether someone checked the repair afterward.",
      ],
    ],
    check:
      "Explore the Complaint Wall and compare the archive’s closure figures with the evidence required to confirm a repair in CivicLens.",
  },
};
