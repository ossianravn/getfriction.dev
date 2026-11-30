export const installCommand = "npm install --global @ossianravn/friction";
export const setupExample = "friction setup claude-code";

export const productLinks = {
  github: "https://github.com/ossianravn/Friction",
  npm: "https://www.npmjs.com/package/@ossianravn/friction",
  releases: "https://github.com/ossianravn/Friction/releases",
} as const;

/** Where the fix for a note belongs; agents start every note with one of these. */
export type Owner = "repo" | "rules" | "tool";

export const ownerLabels: Record<Owner, string> = {
  repo: "Repository",
  rules: "Agent rules",
  tool: "Tool",
};

/** The label on a note card says what the owner tag means: where the fix goes. */
export const ownerTags: Record<Owner, string> = {
  repo: "Fix: repository",
  rules: "Fix: agent rules",
  tool: "Fix: tool",
};

export type ExampleNote = {
  id: string;
  owner: Owner;
  repository: string;
  branch: string;
  time: string;
  body: string;
};

/** The note the hero shows and "How it works" follows to its fix. */
export const heroNote: ExampleNote = {
  id: "fr_7e2c4a0d1b5f6c8e9a4d0f2b6c1e3a5d",
  owner: "repo",
  repository: "acme-api",
  branch: "main",
  time: "2026-11-24 14:25 UTC",
  body: "Ran the test suite as the README says. 14 tests failed until a local Postgres was running, and the README never mentions it. Cost: a full test run and 10 minutes of searching. Fix: add the database step to the Setup section of the README.",
};

export const exampleNotes: ExampleNote[] = [
  {
    id: "fr_3a91c0e2d84b4f17a6c2e95b0d1f7c38",
    owner: "repo",
    repository: "storefront",
    branch: "feature/checkout",
    time: "2026-11-26 09:12 UTC",
    body: "Followed CONTRIBUTING.md to start the dev server. The `npm run serve` script it names was removed in March; the current one is `npm run dev`. Cost: reading package.json and two old commits to be sure. Fix: update CONTRIBUTING.md.",
  },
  {
    id: "fr_c47e0b9a1d3f4e6b8a20c5d9e7f1b36a",
    owner: "rules",
    repository: "design-system",
    branch: "main",
    time: "2026-11-25 16:40 UTC",
    body: "Wrote a JSON config file through a Bash heredoc. The shell changed the quotes and backslashes, and the file failed to parse. Cost: one failed edit and a rewrite with the file tool. Fix: an agent rule to write files with the file tool, never through the shell.",
  },
  {
    id: "fr_5d02f8c6a3b14e9d97c1a0e4b6d8f253",
    owner: "repo",
    repository: "data-pipeline",
    branch: "main",
    time: "2026-11-25 11:03 UTC",
    body: "`make test` printed “All tests passed” although the database container never started; the target skips the integration suite without saying so. Cost: a wrong conclusion, caught only by reading the Makefile. Fix: make the target fail when the container is down.",
  },
  {
    id: "fr_9b6e1d4c7a2f40b8e3d5c1a9f0e2b74d",
    owner: "tool",
    repository: "mobile-app",
    branch: "release/2.4",
    time: "2026-11-24 18:27 UTC",
    body: "Ran `npx expo prebuild` inside the sandbox. npx could not write its cache in the home folder, so the command needed an approved retry outside the sandbox. Cost: one failed command and a wait for approval.",
  },
  {
    id: "fr_e18a5c3b9d0f42c7a6e4b2d8c0f1a95e",
    owner: "repo",
    repository: "billing-service",
    branch: "main",
    time: "2026-11-24 10:51 UTC",
    body: "Renamed `amount` to `amountCents` in `OrderSummary`. The type check passed, but a second copy of the type in src/legacy/ kept the old name, and the invoice test failed at runtime. Cost: a revert and a second pass. Fix: import the one type everywhere.",
  },
  {
    id: "fr_2c7f0a8e5b3d41d69e1c4a7b0d2f8e16",
    owner: "rules",
    repository: "notes-app",
    branch: "main",
    time: "2026-11-23 15:36 UTC",
    body: "Ran a Python script that prints Danish text. On Windows, Python wrote output in the old code page and crashed on “æ”. Cost: one failed run. Fix: an agent rule to set UTF-8 output at the top of every script.",
  },
  {
    id: "fr_8d4b2e6f1a0c47a3b9e5d7c2f0a1e64b",
    owner: "repo",
    repository: "storefront",
    branch: "main",
    time: "2026-11-22 13:18 UTC",
    body: "Changing the shipping fee took edits in three places: config/fees.json, the checkout component and an end-to-end test fixture. Nothing says the three must match. Cost: one failing end-to-end run. Fix: read the fee from one place.",
  },
  {
    id: "fr_f0a3c9e7b2d5486c1e8a4b0d6f2c9e37",
    owner: "tool",
    repository: "notes-app",
    branch: "feature/layout",
    time: "2026-11-21 17:02 UTC",
    body: "Checked the new layout in the browser pane, but the pane was hidden and its screenshot was stale. Cost: a wrong report that the fix worked, corrected after measuring the page instead. Workaround: confirm the pane is visible before trusting a screenshot.",
  },
  {
    id: "fr_6e9c1b3d0a7f4e28b5c2d9a1e4f7b03c",
    owner: "repo",
    repository: "mobile-app",
    branch: "main",
    time: "2026-11-20 08:44 UTC",
    body: "Three modules are called `session` (auth, analytics and player), so it was unclear which one owns playback state. Cost: reading all three before a two-line change. Fix: name each module after what it holds.",
  },
  {
    id: "fr_4f8a2c6e0b1d43e9a7c5b3d1f9e2a68c",
    owner: "rules",
    repository: "storefront",
    branch: "feature/search",
    time: "2026-11-18 16:21 UTC",
    body: "Started the dev server while another project's server already held port 3000. The new one quietly moved to 3001, and the browser kept showing the other app. Cost: 20 minutes debugging the wrong app. Fix: an agent rule to check which project a port serves before testing.",
  },
  {
    id: "fr_d3b7e1a9c5f240d8b6e2a4c0f8d1b37e",
    owner: "tool",
    repository: "billing-service",
    branch: "fix/rounding",
    time: "2026-11-18 10:37 UTC",
    body: "The terminal tool cut a long test log at 30,000 characters, and the failing test's name was in the part it dropped. Cost: a full rerun. Workaround: write long output to a file and read its end.",
  },
  {
    id: "fr_1b5d8f2a6c0e43b7d9a1c4e8b2f6d05a",
    owner: "repo",
    repository: "analytics-dashboard",
    branch: "main",
    time: "2026-11-19 14:09 UTC",
    body: "npm 11 skipped esbuild's install script because the project never approved it, so the build failed with “binary not found”. Cost: 15 minutes to trace the message to the install step. Fix: approve esbuild's install script in package.json.",
  },
];

export const reviewRows = [
  {
    cause: "Tests need a local Postgres that the README never mentions",
    notes: "6 notes over 4 days",
    owner: "This repository",
    checked: "Confirmed in README.md",
  },
  {
    cause: "Two copies of the OrderSummary type drift apart",
    notes: "4 notes",
    owner: "This repository",
    checked: "Confirmed in src/legacy/order.ts",
  },
  {
    cause: "Bash heredocs change quotes in written files",
    notes: "3 notes",
    owner: "Your agent rules",
    checked: "Reproduced",
  },
] as const;

type Agent = { name: string; command: string; detail?: string; status: string };

export const agents: Agent[] = [
  { name: "Codex", command: "friction setup codex --apply", status: "Tested" },
  { name: "Claude Code", command: "friction setup claude-code --apply", status: "Tested" },
  { name: "OpenCode", command: "friction setup opencode --apply", status: "Not yet tested" },
  { name: "Pi", command: "friction setup pi --apply", status: "Not yet tested" },
  {
    name: "Warp",
    command: "friction setup warp --scope repo --apply",
    detail: "Sets up one repository. For all projects, you add one rule in Warp's settings.",
    status: "Not yet tested",
  },
  {
    name: "OpenClaw",
    command: "friction setup openclaw --workspace <path> --apply",
    detail: "Run once for each agent workspace.",
    status: "Being tested",
  },
  {
    name: "Hermes Agent",
    command: "friction setup hermes --workspace <path> --apply",
    detail: "Run once for each agent workspace.",
    status: "Being tested",
  },
  {
    name: "Any other agent",
    command: "friction setup generic",
    detail: "Prints the instruction for you to add to your agent.",
    status: "Manual",
  },
];

export const privacyFacts = [
  "Each note is a file in a private folder on your computer. There is no account and no server.",
  "Friction removes passwords, tokens and keys from a note before it saves it.",
  "Nothing runs in the background. Your agent runs `friction` once for each note, and the command exits.",
  "Friction never reads your agent's transcripts. The CLI makes no network calls and runs no AI model; your agent does the reasoning.",
  "To share notes, `friction publish` writes the ones you choose, cleaned of private details, to a file in the repository. It shows a preview first and never commits.",
  "Agents in a container or on another machine need Friction installed there. Notes are never copied between machines.",
  "This website uses Google Analytics. The Friction CLI sends nothing.",
] as const;
