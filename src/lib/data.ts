import type {
  AiMessage,
  AppWindowConfig,
  CalendarEvent,
  FileAsset,
  Integration,
  Note,
  Notification,
  PortfolioProject,
  Task,
  Transaction,
} from "@/lib/types";

export const appWindows: AppWindowConfig[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    description: "Live mission control for creator work.",
    shortcut: "D",
    accent: "#ff334e",
    x: 30,
    y: 76,
    width: 680,
    height: 520,
  },
  {
    id: "tasks",
    title: "Tasks",
    description: "Kanban, table, calendar, and launch timeline.",
    shortcut: "T",
    accent: "#56f0a3",
    x: 134,
    y: 104,
    width: 760,
    height: 570,
  },
  {
    id: "calendar",
    title: "Calendar",
    description: "Month, week, agenda, and sync architecture.",
    shortcut: "C",
    accent: "#39d7ff",
    x: 290,
    y: 86,
    width: 680,
    height: 540,
  },
  {
    id: "ai",
    title: "AI",
    description: "Streaming chat, memory, files, prompts.",
    shortcut: "A",
    accent: "#ffca5c",
    x: 188,
    y: 54,
    width: 720,
    height: 600,
  },
  {
    id: "notes",
    title: "Notes",
    description: "Markdown, rich text, code, summaries.",
    shortcut: "N",
    accent: "#a78bfa",
    x: 72,
    y: 132,
    width: 720,
    height: 560,
  },
  {
    id: "portfolio",
    title: "Portfolio",
    description: "Portfolio and resume builder.",
    shortcut: "P",
    accent: "#ff6b9d",
    x: 230,
    y: 124,
    width: 760,
    height: 560,
  },
  {
    id: "files",
    title: "Files",
    description: "Folders, uploads, previews, storage.",
    shortcut: "F",
    accent: "#5eead4",
    x: 340,
    y: 126,
    width: 700,
    height: 520,
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Revenue, heatmaps, growth, and content signals.",
    shortcut: "Y",
    accent: "#c084fc",
    x: 116,
    y: 100,
    width: 740,
    height: 548,
  },
  {
    id: "finance",
    title: "Finance",
    description: "Income, expenses, invoices, subscriptions.",
    shortcut: "M",
    accent: "#facc15",
    x: 268,
    y: 80,
    width: 720,
    height: 560,
  },
  {
    id: "github",
    title: "GitHub",
    description: "Repos, issues, PRs, and release readiness.",
    shortcut: "G",
    accent: "#f87171",
    x: 116,
    y: 78,
    width: 700,
    height: 532,
  },
  {
    id: "settings",
    title: "Settings",
    description: "Theme, auth, workspace, and integrations.",
    shortcut: "S",
    accent: "#fb7185",
    x: 380,
    y: 84,
    width: 640,
    height: 560,
  },
  {
    id: "ide",
    title: "IDE",
    description: "Built-in editor, terminal, and code runner.",
    shortcut: "I",
    accent: "#38bdf8",
    x: 84,
    y: 62,
    width: 900,
    height: 640,
  },
];

export const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "Launch cinematic product trailer",
    description: "Finalize edit, captions, thumbnail, and launch thread.",
    status: "progress",
    priority: "urgent",
    tags: ["launch", "video"],
    due: "2026-07-03",
    owner: "Maya",
    estimate: "6h",
    subtasks: [
      { title: "Color pass", done: true },
      { title: "Captions", done: false },
      { title: "YouTube description", done: false },
    ],
  },
  {
    id: "task-2",
    title: "Design pricing experiment",
    description: "Three plan test with creator studio and agency tiers.",
    status: "backlog",
    priority: "high",
    tags: ["pricing", "growth"],
    due: "2026-07-06",
    owner: "Alex",
    estimate: "4h",
    subtasks: [
      { title: "Competitor scan", done: true },
      { title: "Stripe products", done: false },
    ],
  },
  {
    id: "task-3",
    title: "Review sponsor contract",
    description: "Pull redlines into the finance workspace and flag risks.",
    status: "review",
    priority: "medium",
    tags: ["legal", "finance"],
    due: "2026-07-01",
    owner: "Sam",
    estimate: "2h",
    subtasks: [
      { title: "Extract deliverables", done: true },
      { title: "Approval notes", done: true },
    ],
  },
  {
    id: "task-4",
    title: "Publish public portfolio refresh",
    description: "Ship case study cards, resume export, and custom domain.",
    status: "done",
    priority: "high",
    tags: ["portfolio", "web"],
    due: "2026-06-28",
    owner: "Maya",
    estimate: "8h",
    subtasks: [
      { title: "Case study hero", done: true },
      { title: "PDF export", done: true },
      { title: "SEO metadata", done: true },
    ],
  },
  {
    id: "task-5",
    title: "Batch AI prompt library",
    description: "Curate reusable prompts for scripts, briefs, and summaries.",
    status: "progress",
    priority: "medium",
    tags: ["ai", "ops"],
    due: "2026-07-08",
    owner: "Jules",
    estimate: "5h",
    subtasks: [
      { title: "Research prompts", done: true },
      { title: "Create slash commands", done: false },
    ],
  },
  {
    id: "task-6",
    title: "Connect Google Calendar sync",
    description: "Map OAuth scopes and event import workflow for Supabase.",
    status: "backlog",
    priority: "low",
    tags: ["integration", "calendar"],
    due: "2026-07-12",
    owner: "Alex",
    estimate: "6h",
    subtasks: [
      { title: "Scope list", done: true },
      { title: "Sync jobs", done: false },
    ],
  },
];

export const initialNotes: Note[] = [
  {
    id: "note-1",
    title: "Creator OS strategy",
    folder: "Strategy",
    updatedAt: "Today",
    summary: "Position BuildSpace OS as a premium cockpit for creators.",
    tags: ["strategy", "launch"],
    content: `# Creator OS strategy

BuildSpace OS should feel like a calm command center for creative work.

## Narrative

- Own the day from briefing to publishing.
- Keep finances and portfolio assets close to the work.
- Let AI operate with context instead of empty prompts.

\`\`\`ts
type CreatorLoop = "plan" | "produce" | "publish" | "measure";
\`\`\`
`,
  },
  {
    id: "note-2",
    title: "Launch FAQ",
    folder: "Marketing",
    updatedAt: "Yesterday",
    summary: "Answers for pricing, data ownership, and integrations.",
    tags: ["faq", "pricing"],
    content: `# Launch FAQ

**Who is this for?** Independent creators, studios, and operators building content-led businesses.

**Can I bring my stack?** Yes. GitHub, Google Calendar, Drive, Slack, Discord, Spotify, and Stripe are planned around token-scoped integrations.
`,
  },
  {
    id: "note-3",
    title: "AI memory design",
    folder: "Product",
    updatedAt: "Jun 27",
    summary: "Memory is scoped by workspace, project, and explicit user pins.",
    tags: ["ai", "architecture"],
    content: `# AI memory design

Memory should be inspectable and reversible.

1. User pins stable preferences.
2. Project memory stores goals, files, and decisions.
3. Assistant cites the memory entries it uses.
`,
  },
];

export const initialFiles: FileAsset[] = [
  {
    id: "file-1",
    name: "Launch assets",
    type: "folder",
    size: "24 items",
    folder: "Workspace",
    updatedAt: "Today",
  },
  {
    id: "file-2",
    name: "hero-frame.png",
    type: "image",
    size: "4.8 MB",
    folder: "Launch assets",
    updatedAt: "Today",
    preview:
      "data:image/svg+xml,%3Csvg width='900' height='540' viewBox='0 0 900 540' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' x2='1' y1='0' y2='1'%3E%3Cstop stop-color='%23ff334e'/%3E%3Cstop offset='.48' stop-color='%2317171b'/%3E%3Cstop offset='1' stop-color='%2339d7ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='900' height='540' fill='%23060607'/%3E%3Cpath d='M0 470C180 340 260 420 420 294C574 172 686 180 900 68V540H0Z' fill='url(%23g)' opacity='.85'/%3E%3Crect x='92' y='78' width='716' height='388' rx='38' fill='white' opacity='.08' stroke='white' stroke-opacity='.22'/%3E%3C/svg%3E",
  },
  {
    id: "file-3",
    name: "sponsor-contract.pdf",
    type: "pdf",
    size: "1.2 MB",
    folder: "Finance",
    updatedAt: "Jun 26",
  },
  {
    id: "file-4",
    name: "portfolio-copy.md",
    type: "document",
    size: "38 KB",
    folder: "Portfolio",
    updatedAt: "Jun 25",
  },
  {
    id: "file-5",
    name: "studio-tour.mov",
    type: "video",
    size: "612 MB",
    folder: "Launch assets",
    updatedAt: "Jun 24",
  },
];

export const initialCalendar: CalendarEvent[] = [
  {
    id: "event-1",
    title: "Launch review",
    start: "09:00",
    end: "10:00",
    type: "launch",
    location: "Studio",
  },
  {
    id: "event-2",
    title: "Sponsor call",
    start: "11:30",
    end: "12:00",
    type: "call",
    location: "Meet",
  },
  {
    id: "event-3",
    title: "Deep work block",
    start: "13:00",
    end: "15:30",
    type: "focus",
    location: "Focus room",
  },
  {
    id: "event-4",
    title: "Revenue close",
    start: "16:00",
    end: "16:45",
    type: "finance",
    location: "Finance",
  },
  {
    id: "event-5",
    title: "Script batch",
    start: "18:00",
    end: "19:00",
    type: "content",
    location: "AI desk",
  },
];

export const initialMessages: AiMessage[] = [
  {
    id: "msg-1",
    role: "system",
    createdAt: "09:00",
    content:
      "BuildSpace AI is scoped to this workspace. Attach files, reference notes, and ask for summaries, rewrites, launch plans, or finance analysis.",
  },
  {
    id: "msg-2",
    role: "assistant",
    createdAt: "09:01",
    content:
      "I reviewed the launch board. The highest leverage move is finishing captions before the sponsor review because it unblocks three downstream publishing tasks.",
  },
];

export const initialProjects: PortfolioProject[] = [
  {
    id: "project-1",
    title: "Studio Launch System",
    role: "Product designer and engineer",
    impact: "+42% sponsor conversion after packaging the workflow as a public case study.",
    stack: ["Next.js", "Framer Motion", "Supabase"],
    status: "published",
  },
  {
    id: "project-2",
    title: "Creator Revenue Dashboard",
    role: "Full-stack engineer",
    impact: "Reduced monthly finance review from 4 hours to 28 minutes.",
    stack: ["Stripe", "Recharts", "Postgres"],
    status: "review",
  },
  {
    id: "project-3",
    title: "AI Content Room",
    role: "Creative technologist",
    impact: "Cut research and outline time by 63% with reusable prompt workflows.",
    stack: ["OpenAI", "React", "Zustand"],
    status: "draft",
  },
];

export const initialTransactions: Transaction[] = [
  {
    id: "tx-1",
    label: "Sponsor retainer",
    amount: 12400,
    kind: "income",
    category: "Sponsors",
    date: "2026-06-27",
  },
  {
    id: "tx-2",
    label: "Course launch",
    amount: 8700,
    kind: "income",
    category: "Products",
    date: "2026-06-24",
  },
  {
    id: "tx-3",
    label: "Editor contractor",
    amount: -1850,
    kind: "expense",
    category: "Production",
    date: "2026-06-22",
  },
  {
    id: "tx-4",
    label: "Software subscriptions",
    amount: -422,
    kind: "subscription",
    category: "Tools",
    date: "2026-06-20",
  },
  {
    id: "tx-5",
    label: "Affiliate payout",
    amount: 2180,
    kind: "income",
    category: "Affiliate",
    date: "2026-06-18",
  },
];

export const integrations: Integration[] = [
  {
    id: "github",
    name: "GitHub",
    description: "Repository, PR, issue, and release intelligence.",
    status: "ready",
    scopes: ["repo:read", "issues", "pull_requests"],
  },
  {
    id: "googleCalendar",
    name: "Google Calendar",
    description: "User-authorized calendar sync and focus block protection.",
    status: "ready",
    scopes: ["calendar.events", "calendar.readonly"],
  },
  {
    id: "googleDrive",
    name: "Google Drive",
    description: "User-authorized file picker access for tasks, notes, and AI memory.",
    status: "ready",
    scopes: ["drive.file"],
  },
  {
    id: "spotify",
    name: "Spotify",
    description: "Focus playlists and now-playing desktop widget.",
    status: "ready",
    scopes: ["user-read-playback-state"],
  },
  {
    id: "discord",
    name: "Discord",
    description: "User-authorized Discord identity for community launch workflows.",
    status: "ready",
    scopes: ["identify", "email", "guilds"],
  },
  {
    id: "slack",
    name: "Slack",
    description: "User-authorized Slack identity for studio approval workflows.",
    status: "ready",
    scopes: ["openid", "profile", "email"],
  },
];

export const initialNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "Sponsor review moved",
    body: "Contract review is now at 11:30. Finance tasks were re-ordered.",
    time: "2m",
    tone: "warning",
  },
  {
    id: "notif-2",
    title: "Portfolio published",
    body: "The public portfolio refresh passed SEO and performance checks.",
    time: "18m",
    tone: "success",
  },
  {
    id: "notif-3",
    title: "AI memory updated",
    body: "Three launch positioning notes were pinned to this workspace.",
    time: "31m",
    tone: "info",
  },
];

export const revenueSeries = [
  { month: "Jan", revenue: 11800, expenses: 5200 },
  { month: "Feb", revenue: 15300, expenses: 6100 },
  { month: "Mar", revenue: 13200, expenses: 5700 },
  { month: "Apr", revenue: 18200, expenses: 6900 },
  { month: "May", revenue: 22400, expenses: 7600 },
  { month: "Jun", revenue: 26700, expenses: 8100 },
];

export const heatmap = [
  3, 5, 2, 7, 4, 8, 9, 4, 1, 6, 8, 7, 5, 3, 9, 10, 6, 4, 2, 6, 7, 8, 3, 5,
  9, 4, 6, 8, 10, 7,
];

export const promptLibrary = [
  "Summarize this launch plan into executive bullets",
  "Rewrite this note in a confident founder voice",
  "Turn sponsor requirements into a delivery checklist",
  "Find finance anomalies from this month",
];
