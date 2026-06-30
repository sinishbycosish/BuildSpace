"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Brain,
  CalendarDays,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  CreditCard,
  FileText,
  GitPullRequest,
  LayoutDashboard,
  Lock,
  LogIn,
  MessageSquare,
  MousePointerSquareDashed,
  Palette,
  PanelsTopLeft,
  Play,
  PlugZap,
  Sparkles,
  TerminalSquare,
  Workflow,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import { integrations } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { CardNav } from "@/components/react-bits/card-nav";
import { Masonry, type MasonryItem } from "@/components/react-bits/masonry";
import { ScrollStack, ScrollStackItem } from "@/components/react-bits/scroll-stack";
import { Magnetic } from "@/components/react-bits/magnetic";
import { SplitText } from "@/components/react-bits/split-text";
import { SpotlightCard } from "@/components/react-bits/spotlight-card";
import { TiltedCard } from "@/components/react-bits/tilted-card";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";

const features = [
  {
    icon: PanelsTopLeft,
    title: "Window manager",
    body: "Resizable, draggable, snapping app windows with dock, sidebar, command palette, notifications, and focus mode.",
  },
  {
    icon: Brain,
    title: "Contextual AI",
    body: "Streaming markdown chat, workspace memory, prompt library, uploads, and file-aware creator workflows.",
  },
  {
    icon: TerminalSquare,
    title: "Built-in IDE",
    body: "A code room with file tree, editor, run output, and dashboard usage tracking for coded time.",
  },
  {
    icon: Workflow,
    title: "Creator workflow graph",
    body: "Tasks, notes, files, calendar, portfolio, finance, and analytics connected as one operating loop.",
  },
  {
    icon: Palette,
    title: "Theme engine",
    body: "Accent colors, wallpaper modes, blur, glass intensity, dark mode, and live personalization.",
  },
  {
    icon: Lock,
    title: "Supabase auth",
    body: "A dedicated login page plus settings-level auth controls wired for Supabase credentials.",
  },
];

const mainNavItems = [
  {
    label: "Product",
    bgColor: "#f4f4f5",
    textColor: "#09090b",
    links: [
      { label: "Features", href: "#features", ariaLabel: "Jump to features" },
      { label: "Scroll depth", href: "#scroll-depth", ariaLabel: "Jump to scroll depth" },
      { label: "Workspace", href: "#workspace", ariaLabel: "Jump to workspace" },
    ],
  },
  {
    label: "Work",
    bgColor: "#121214",
    textColor: "#f8fafc",
    links: [
      { label: "AI", href: "#ai", ariaLabel: "Jump to AI workspace" },
      { label: "Artifacts", href: "#artifacts", ariaLabel: "Jump to artifacts" },
      { label: "Integrations", href: "#integrations", ariaLabel: "Jump to integrations" },
    ],
  },
  {
    label: "Start",
    bgColor: "#e8edf2",
    textColor: "#09090b",
    links: [
      { label: "Login", href: "/login", ariaLabel: "Open login page" },
      { label: "Pricing", href: "#pricing", ariaLabel: "Jump to pricing" },
      { label: "Dashboard", href: "#workspace", ariaLabel: "Open dashboard" },
    ],
  },
];

const pricing = [
  {
    name: "Solo",
    price: "$19",
    body: "For independent creators building a serious content engine.",
    features: ["1 workspace", "AI local mode", "Portfolio builder", "Finance dashboard"],
  },
  {
    name: "Studio",
    price: "$49",
    body: "For creators with collaborators, sponsors, and multiple launches.",
    features: ["5 workspaces", "Live integrations", "Team approvals", "Advanced analytics"],
    featured: true,
  },
  {
    name: "Agency",
    price: "$129",
    body: "For operators managing creator portfolios and client launches.",
    features: ["Unlimited seats", "White-label portfolio", "Priority support", "Custom workflows"],
  },
];

const faqs = [
  {
    q: "Is this only a landing page?",
    a: "No. The page scrolls into a working desktop OS with independent app windows for tasks, notes, files, AI, calendar, portfolio, finance, settings, analytics, GitHub, and IDE.",
  },
  {
    q: "Does Supabase login work?",
    a: "The login flow is wired to Supabase Auth. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable real sign in, sign up, and reset requests.",
  },
  {
    q: "Where is the usage data?",
    a: "The dashboard tracks time used, active IDE coding time, interactions, and IDE runs in persisted client state.",
  },
  {
    q: "Can this be deployed?",
    a: "Yes. It is a Next.js App Router project with TypeScript, Tailwind, ESLint, Supabase-ready helpers, and environment-based integrations.",
  },
];

const productivity = [
  ["Capture", "Notes, uploads, tasks, ideas", FileText],
  ["Plan", "Kanban, calendar, timeline", CalendarDays],
  ["Produce", "AI drafts, assets, code", Sparkles],
  ["Measure", "Revenue, usage, heatmaps", LayoutDashboard],
] as const;

function svgTile(title: string, accent: string, secondary: string) {
  const accentStop = accent;
  const secondaryStop = secondary;

  return `data:image/svg+xml,${encodeURIComponent(
    `<svg width="900" height="640" viewBox="0 0 900 640" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop stop-color="#2a2d31"/>
          <stop offset=".55" stop-color="#101114"/>
          <stop offset="1" stop-color="#050506"/>
        </linearGradient>
        <linearGradient id="a" x1="0" x2="1">
          <stop stop-color="${accentStop}" stop-opacity=".55"/>
          <stop offset="1" stop-color="${secondaryStop}" stop-opacity=".34"/>
        </linearGradient>
      </defs>
      <rect width="900" height="640" fill="#060607"/>
      <rect x="70" y="66" width="760" height="452" rx="12" fill="url(#g)" stroke="white" stroke-opacity=".18"/>
      <path d="M94 154H806" stroke="white" stroke-opacity=".11"/>
      <circle cx="126" cy="110" r="10" fill="white" opacity=".24"/>
      <circle cx="160" cy="110" r="10" fill="white" opacity=".16"/>
      <circle cx="194" cy="110" r="10" fill="white" opacity=".11"/>
      <rect x="112" y="196" width="220" height="224" rx="10" fill="white" opacity=".055"/>
      <rect x="364" y="196" width="424" height="86" rx="10" fill="white" opacity=".07"/>
      <rect x="364" y="308" width="190" height="112" rx="10" fill="white" opacity=".052"/>
      <rect x="586" y="308" width="202" height="112" rx="10" fill="white" opacity=".052"/>
      <path d="M112 478C246 408 338 448 462 348C594 242 706 272 788 210" fill="none" stroke="url(#a)" stroke-width="12" stroke-linecap="round"/>
      <text x="78" y="590" fill="white" fill-opacity=".9" font-family="Arial" font-size="52" font-weight="700">${title}</text>
    </svg>`,
  )}`;
}

const masonryItems: MasonryItem[] = [
  {
    id: "artifact-1",
    title: "Launch board",
    body: "A creator sprint with tasks, blockers, and publishing status.",
    image: svgTile("Launch", "#ff334e", "#39d7ff"),
    height: 280,
  },
  {
    id: "artifact-2",
    title: "IDE room",
    body: "Code, run, and measure the build loop from one window.",
    image: svgTile("IDE", "#38bdf8", "#56f0a3"),
    height: 350,
  },
  {
    id: "artifact-3",
    title: "AI memory",
    body: "Prompt context sits beside notes, files, and launch history.",
    image: svgTile("Memory", "#ffca5c", "#a78bfa"),
    height: 250,
  },
  {
    id: "artifact-4",
    title: "Revenue pulse",
    body: "Finance and analytics stay close to the creative work.",
    image: svgTile("Revenue", "#56f0a3", "#facc15"),
    height: 330,
  },
  {
    id: "artifact-5",
    title: "Portfolio ship",
    body: "Turn work into public case studies and exportable proof.",
    image: svgTile("Portfolio", "#a78bfa", "#ff6b9d"),
    height: 270,
  },
];

function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Badge tone="accent">{eyebrow}</Badge>
      <SplitText
        className="display-text mt-5 block text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl"
        delay={22}
        splitType="words"
        tag="h2"
        text={title}
      />
      <p className="mx-auto mt-5 max-w-2xl text-balance text-lg leading-8 text-zinc-400">
        {body}
      </p>
    </div>
  );
}

function ParallaxBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yTop = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const yBottom = useTransform(scrollYProgress, [0, 1], [90, -70]);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);

  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8" id="desktop" ref={ref}>
      <motion.div
        className="pointer-events-none absolute left-[8%] top-12 h-32 w-72 rounded-[8px] border border-white/10 bg-white/[0.045]"
        style={{ y: yTop }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-12 right-[10%] h-40 w-56 rounded-[8px] border border-white/10 bg-[var(--accent)]/10"
        style={{ y: yBottom }}
      />
      <SectionHeader
        eyebrow="Desktop Showcase"
        title="The website becomes the operating system."
        body="The page keeps unfolding until the product is no longer a preview. It becomes the actual workspace."
      />
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <TiltedCard
          altText="BuildSpace OS workspace preview"
          captionText="Drag the workspace"
          containerHeight="460px"
          displayOverlayContent
          imageHeight="460px"
          imageSrc={svgTile("Workspace", "#ff334e", "#38bdf8")}
          overlayContent={
            <div className="tilted-overlay-panel">
              <Badge tone="accent">Live desktop</Badge>
              <p className="display-text mt-3 text-3xl font-semibold">Scroll in. Work inside.</p>
            </div>
          }
          showTooltip
        />

        <div className="grid gap-4">
          {productivity.map(([label, value, Icon], index) => (
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              key={label}
              transition={{ delay: index * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-80px" }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <SpotlightCard className="flex items-center gap-4 p-5" spotlightColor="rgba(57, 215, 255, 0.15)">
                <div className="grid h-11 w-11 place-items-center rounded-[8px] bg-white/[0.07] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="display-text text-2xl font-semibold">{label}</p>
                  <p className="mt-1 text-sm text-zinc-400">{value}</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
          <Button className="w-fit" onClick={() => openWindow("ide")} variant="primary">
            <TerminalSquare className="h-4 w-4" />
            Open IDE in workspace
          </Button>
        </div>
      </div>
    </section>
  );
}

function HeroAvatar() {
  return (
    <div className="hero-avatar">
      <div className="hero-avatar-trail" />
      <div className="hero-avatar-orbit">
        <i />
        <i />
        <i />
      </div>
      <div className="hero-avatar-body">
        <span className="hero-avatar-core" />
        <span className="hero-avatar-visor" />
        <span className="hero-avatar-pack" />
      </div>
    </div>
  );
}

function ScrollWorld() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sp = useSpring(scrollYProgress, { stiffness: 108, damping: 28, mass: 0.65 });
  const worldX = useTransform(sp, [0, 0.3, 0.62, 1], ["14vw", "-8vw", "-34vw", "-62vw"]);
  const worldY = useTransform(sp, [0, 0.28, 0.62, 1], ["6vh", "-4vh", "4vh", "-8vh"]);
  const worldRotate = useTransform(sp, [0, 0.42, 0.72, 1], [-4, 2.5, -2, 3]);
  const worldScale = useTransform(sp, [0, 0.5, 1], [0.92, 1.05, 1.18]);
  const avatarX = useTransform(sp, [0, 0.22, 0.5, 0.76, 1], ["4vw", "15vw", "-3vw", "20vw", "8vw"]);
  const avatarY = useTransform(sp, [0, 0.22, 0.5, 0.76, 1], ["16vh", "-2vh", "12vh", "-8vh", "6vh"]);
  const avatarRotate = useTransform(sp, [0, 0.25, 0.52, 0.8, 1], [-18, 10, -8, 16, 0]);
  const avatarScale = useTransform(sp, [0, 0.4, 0.75, 1], [0.9, 1.08, 0.96, 1.18]);
  const gridY = useTransform(sp, [0, 1], ["0vh", "-28vh"]);
  const foregroundY = useTransform(sp, [0, 1], ["10vh", "-36vh"]);

  return (
    <section className="physics-scroll-world" id="motion-world" ref={ref}>
      <div className="physics-world-sticky">
        <motion.div className="physics-world-grid" style={{ y: gridY }} />
        <motion.div className="physics-world-foreground" style={{ y: foregroundY }} />

        <div className="physics-world-copy">
          <Badge tone="muted">Scroll Physics</Badge>
          <h2 className="display-text mt-4 text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl">
            The site moves like a product world.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-400">
            Scroll drives the camera, the panels, and the avatar. The page stops feeling flat and starts feeling like you are moving through the workspace.
          </p>
        </div>

        <motion.div
          className="physics-world-track"
          style={{ x: worldX, y: worldY, rotate: worldRotate, scale: worldScale }}
        >
          {[
            ["Boot", "Laptop wakes and hands off to the workspace."],
            ["Code", "IDE runs inside the product surface."],
            ["Create", "AI, notes, and files orbit the launch."],
            ["Measure", "Usage, revenue, and analytics trail behind the work."],
          ].map(([title, body], index) => (
            <div className={`world-node world-node-${index + 1}`} key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
              <div className="world-node-bars">
                {[42, 68, 52, 84, 60].map((height) => (
                  <i key={height} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="hero-avatar-wrap"
          style={{ x: avatarX, y: avatarY, rotate: avatarRotate, scale: avatarScale }}
        >
          <HeroAvatar />
        </motion.div>

        <div className="physics-world-hud">
          <span>scroll-controlled camera</span>
          <span>avatar path active</span>
        </div>
      </div>
    </section>
  );
}

export function LandingSections() {
  const openWindow = useBuildSpaceStore((state) => state.openWindow);

  return (
    <div className="relative z-10 border-t border-white/10 bg-[#050505]">
      <section className="min-h-screen px-4 py-8 sm:px-6 lg:px-8" id="landing">
        <CardNav className="relative z-20 mx-auto max-w-5xl" items={mainNavItems} />

        <div className="mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-10 py-20 lg:grid-cols-[1fr_0.86fr]">
          <div>
            <Badge tone="accent">The Operating System for Creators</Badge>
            <h1 className="display-text mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[0.94] text-white sm:text-7xl lg:text-8xl">
              BuildSpace OS
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-zinc-300 sm:text-xl">
              A modern creator workspace for launches, AI, coding, files, finance,
              analytics, and the dashboard that tracks how you actually work.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Magnetic>
                <Button asChild size="lg" variant="primary">
                  <a href="#workspace" onClick={() => openWindow("dashboard")}>
                    <Play className="h-4 w-4" />
                    Enter workspace
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild size="lg" variant="secondary">
                  <a href="/login">
                    <LogIn className="h-4 w-4" />
                    Login
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild size="lg" variant="ghost">
                  <a href="#features">
                    Explore
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </Magnetic>
            </div>
          </div>

          <div className="grid gap-4">
            {[
              ["Dashboard", "Time used, coded minutes, interactions, and IDE runs."],
              ["Built-in IDE", "Edit, run, and inspect code inside the workspace."],
              ["AI workspace", "Streaming chat with notes, files, and launch context."],
            ].map(([title, body], index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                key={title}
                transition={{ delay: index * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-80px" }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <SpotlightCard className="p-5" spotlightColor="rgba(255,255,255,0.12)">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="display-text text-2xl font-semibold">{title}</h2>
                    <Badge tone={index === 1 ? "info" : index === 2 ? "warning" : "success"}>
                      live
                    </Badge>
                  </div>
                  <p className="text-sm leading-6 text-zinc-400">{body}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ScrollWorld />

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="features">
        <SectionHeader
          eyebrow="Features"
          title="Everything a creator touches, one command away."
          body="BuildSpace OS brings serious product thinking to the creative loop: planning, producing, publishing, measuring, coding, and getting paid."
        />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
                key={feature.title}
                transition={{ delay: index * 0.05, duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-80px" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              >
                <SpotlightCard className="h-full p-5" spotlightColor="rgba(255, 51, 78, 0.15)">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-[8px] bg-white/[0.07] text-[var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="display-text text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">{feature.body}</p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="scroll-depth">
        <SectionHeader
          eyebrow="Scroll Depth"
          title="Pages reveal only when the scroll earns them."
          body="The stack below compresses, lifts, and sharpens as it enters the viewport, keeping the site cinematic past the laptop entrance."
        />
        <ScrollStack className="mx-auto max-w-5xl">
          {[
            ["01", "Open", "The laptop begins closed. Scroll pressure opens it and wakes the screen."],
            ["02", "Enter", "The workspace preview scales forward until the site feels like a room."],
            ["03", "Work", "Dashboard, IDE, AI, files, tasks, finance, and analytics run below."],
            ["04", "Measure", "The bottom progress rail and usage dashboard make progress visible."],
          ].map(([number, title, body]) => (
            <ScrollStackItem key={number}>
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <Badge tone="muted">{number}</Badge>
                  <h3 className="display-text mt-5 text-4xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 max-w-xl text-lg leading-8 text-zinc-400">{body}</p>
                </div>
                <div className="h-32 w-full rounded-[8px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,51,78,.22),rgba(57,215,255,.14),rgba(255,255,255,.05))] md:w-72" />
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      <ParallaxBand />

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="ai">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <Badge tone="warning">AI Workspace</Badge>
            <h2 className="display-text mt-5 text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl">
              AI that knows the work around the prompt.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              Chat streams through a real endpoint, renders markdown, stores conversation history, accepts uploaded context, and ships with a prompt library for creator workflows.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Streaming", "Markdown", "Memory", "Uploads"].map((item) => (
                <div className="flex items-center gap-3 text-sm text-zinc-300" key={item}>
                  <Check className="h-4 w-4 text-emerald-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <GlassPanel strong className="p-4">
            <div className="rounded-[8px] border border-white/10 bg-black/30 p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-amber-300/15 text-amber-100">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">BuildSpace AI</p>
                  <p className="text-xs text-zinc-500">workspace memory active</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="rounded-[8px] bg-white/[0.06] p-4 text-zinc-300">
                  Summarize the launch board and tell me what blocks publishing.
                </div>
                <div className="rounded-[8px] bg-[var(--accent)]/16 p-4 text-zinc-100">
                  Captions and sponsor approval are the only launch blockers. Finish captions first because it unblocks YouTube, Shorts, and the sponsor packet.
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {["Rewrite note", "Create tasks", "Analyze cash", "Draft portfolio"].map((prompt) => (
                    <button
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-xs text-zinc-400 transition hover:bg-white/[0.08] hover:text-white"
                      key={prompt}
                      type="button"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassPanel>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="artifacts">
        <SectionHeader
          eyebrow="Masonry"
          title="The creator workspace leaves artifacts behind."
          body="Each tile reveals as a piece of the operating system: code, memory, revenue, portfolio, and launch flow."
        />
        <Masonry className="mx-auto max-w-6xl" items={masonryItems} />
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="integrations">
        <SectionHeader
          eyebrow="Integrations"
          title="Bring the creator stack with you."
          body="The architecture is token-ready for GitHub, Google Calendar, Google Drive, Discord, Slack, Spotify, Stripe, and Supabase."
        />
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <SpotlightCard className="p-5" key={integration.id} spotlightColor="rgba(86, 240, 163, 0.14)">
              <div className="mb-5 flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-[8px] bg-white/[0.07]">
                  {integration.id === "github" ? (
                    <GitPullRequest className="h-5 w-5" />
                  ) : integration.id === "googleDrive" ? (
                    <Cloud className="h-5 w-5" />
                  ) : integration.id === "googleCalendar" ? (
                    <CalendarDays className="h-5 w-5" />
                  ) : (
                    <PlugZap className="h-5 w-5" />
                  )}
                </div>
                <Badge tone={integration.status === "connected" ? "success" : "info"}>
                  user OAuth
                </Badge>
              </div>
              <h3 className="display-text text-xl font-semibold">{integration.name}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{integration.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {integration.scopes.map((scope) => (
                  <Badge key={scope} tone="muted">
                    {scope}
                  </Badge>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="pricing">
        <SectionHeader
          eyebrow="Pricing"
          title="Plans for creators with real businesses."
          body="The interface scales from one creator shipping weekly to a studio coordinating launches, approvals, revenue, and code."
        />
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          {pricing.map((plan) => (
            <SpotlightCard
              className={`p-6 ${plan.featured ? "ring-1 ring-[var(--accent)]/50" : ""}`}
              key={plan.name}
              spotlightColor={plan.featured ? "rgba(255, 51, 78, 0.2)" : "rgba(255,255,255,0.1)"}
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="display-text text-2xl font-semibold">{plan.name}</h3>
                {plan.featured ? <Badge tone="accent">Popular</Badge> : null}
              </div>
              <p className="display-text text-5xl font-semibold">
                {plan.price}
                <span className="text-base font-normal text-zinc-500">/mo</span>
              </p>
              <p className="mt-4 min-h-14 text-sm leading-6 text-zinc-400">{plan.body}</p>
              <Button className="mt-6 w-full" variant={plan.featured ? "primary" : "secondary"}>
                <CreditCard className="h-4 w-4" />
                Select {plan.name}
              </Button>
              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div className="flex items-center gap-3 text-sm text-zinc-300" key={feature}>
                    <Check className="h-4 w-4 text-emerald-300" />
                    {feature}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8" id="faq">
        <SectionHeader
          eyebrow="FAQ"
          title="Practical answers for the build."
          body="A few details about what is working now and what is prepared for credentials."
        />
        <div className="mx-auto grid max-w-4xl gap-3">
          {faqs.map((faq) => (
            <details
              className="group rounded-[8px] border border-white/10 bg-white/[0.045] p-5 open:bg-white/[0.07]"
              key={faq.q}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {faq.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500 transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="display-text text-xl font-semibold">BuildSpace OS</p>
            <p className="mt-1 text-sm text-zinc-500">The Operating System for Creators.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="muted">
              <Code2 className="mr-1 h-3 w-3" />
              Next.js
            </Badge>
            <Badge tone="muted">
              <Zap className="mr-1 h-3 w-3" />
              Motion
            </Badge>
            <Badge tone="muted">
              <MousePointerSquareDashed className="mr-1 h-3 w-3" />
              Scroll depth
            </Badge>
            <Badge tone="muted">
              <MessageSquare className="mr-1 h-3 w-3" />
              AI
            </Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}
