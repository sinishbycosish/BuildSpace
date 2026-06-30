"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  DndContext,
  type DragEndEvent,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useForm } from "react-hook-form";
import { z } from "zod";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  Braces,
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Download,
  File,
  FileImage,
  FileText,
  Folder,
  GitPullRequest,
  Grid2X2,
  Inbox,
  LayoutList,
  List,
  Loader2,
  Moon,
  Paperclip,
  Play,
  Plus,
  Search,
  Send,
  Sparkles,
  Table2,
  Tags,
  Upload,
  Wand2,
  Zap,
  TerminalSquare,
} from "lucide-react";
import {
  heatmap,
  initialCalendar,
  initialProjects,
  initialTransactions,
  integrations,
  promptLibrary,
  revenueSeries,
} from "@/lib/data";
import type {
  AiMessage,
  AppId,
  FileAsset,
  Priority,
  Task,
  TaskStatus,
} from "@/lib/types";
import { GithubIcon } from "@/components/icons/github-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Input, Textarea } from "@/components/ui/input";
import { cn, formatCurrency, readFileAsDataUrl } from "@/lib/utils";
import { useBuildSpaceStore } from "@/store/use-buildspace-store";
import {
  connectUserIntegration,
  getUserIntegrationStates,
  resetPassword,
  signInWithPassword,
  signUpWithPassword,
  type UserIntegrationId,
} from "@/lib/supabase";
import { useClock } from "@/hooks/use-clock";
import { useHydrated } from "@/hooks/use-hydrated";

const taskColumns: { id: TaskStatus; title: string }[] = [
  { id: "backlog", title: "Backlog" },
  { id: "progress", title: "In progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];

const priorityTone: Record<Priority, "accent" | "warning" | "info" | "muted"> = {
  urgent: "accent",
  high: "warning",
  medium: "info",
  low: "muted",
};

function ModuleHeader({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h2 className="display-text text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-400">{body}</p>
      </div>
      {action}
    </div>
  );
}

function Metric({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "accent" | "success" | "info" | "warning";
}) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-white/[0.045] p-4">
      <Badge tone={tone}>{label}</Badge>
      <p className="display-text mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function formatDuration(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainingSeconds = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }

  return `${remainingSeconds}s`;
}

function DashboardModule() {
  const tasks = useBuildSpaceStore((state) => state.tasks);
  const files = useBuildSpaceStore((state) => state.files);
  const usage = useBuildSpaceStore((state) => state.usage);
  const openWindow = useBuildSpaceStore((state) => state.openWindow);
  const { time, day } = useClock();
  const doneCount = tasks.filter((task) => task.status === "done").length;
  const revenue = initialTransactions
    .filter((transaction) => transaction.kind === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return (
    <div>
      <ModuleHeader
        title="Creator command center"
        body="A live dashboard for weather, clock, Spotify, GitHub, AI, goals, focus, heatmap, recent files, analytics, revenue, and calendar."
        action={
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => openWindow("ide")} variant="secondary">
              <TerminalSquare className="h-4 w-4" />
              Open IDE
            </Button>
            <Button onClick={() => openWindow("ai")} variant="primary">
              <Sparkles className="h-4 w-4" />
              Ask AI
            </Button>
          </div>
        }
      />
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Local time" value={time} tone="info" />
        <Metric label="Launch tasks" value={`${doneCount}/${tasks.length}`} tone="success" />
        <Metric label="Revenue" value={formatCurrency(revenue)} tone="accent" />
        <Metric label="Focus" value="01:28" tone="warning" />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-4">
        <Metric label="Time used" value={formatDuration(usage.totalSeconds)} tone="accent" />
        <Metric label="Coded" value={formatDuration(usage.codingSeconds)} tone="info" />
        <Metric label="Interacted" value={`${usage.interactionCount}`} tone="success" />
        <Metric label="IDE runs" value={`${usage.ideRuns}`} tone="warning" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassPanel className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="font-medium">Revenue and expense signal</p>
              <p className="text-xs text-zinc-500">Studio performance over six months</p>
            </div>
            <Badge tone="success">+18.3%</Badge>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ff334e" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#ff334e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,.35)" />
                <YAxis stroke="rgba(255,255,255,.35)" />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,10,12,.92)",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: 8,
                    color: "white",
                  }}
                />
                <Area dataKey="revenue" fill="url(#revenueFill)" stroke="#ff334e" strokeWidth={2} />
                <Line dataKey="expenses" stroke="#39d7ff" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <div className="grid gap-4">
          <GlassPanel className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-medium">Today</p>
              <Badge tone="muted">{day}</Badge>
            </div>
            <div className="space-y-2">
              {initialCalendar.slice(0, 4).map((event) => (
                <div
                  className="flex items-center justify-between rounded-[8px] bg-white/[0.045] p-3 text-sm"
                  key={event.id}
                >
                  <span>{event.title}</span>
                  <span className="text-zinc-500">{event.start}</span>
                </div>
              ))}
            </div>
          </GlassPanel>
          <GlassPanel className="p-4">
            <p className="mb-3 font-medium">Recent files</p>
            <div className="space-y-2">
              {files.slice(0, 3).map((file) => (
                <button
                  className="flex w-full items-center gap-3 rounded-[8px] bg-white/[0.045] p-3 text-left text-sm transition hover:bg-white/[0.08]"
                  key={file.id}
                  onClick={() => openWindow("files")}
                  type="button"
                >
                  <FileText className="h-4 w-4 text-zinc-500" />
                  <span className="min-w-0 flex-1 truncate">{file.name}</span>
                  <span className="text-xs text-zinc-500">{file.updatedAt}</span>
                </button>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>

      <GlassPanel className="mt-4 p-4">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-medium">Creator heatmap</p>
          <Badge tone="accent">30 days</Badge>
        </div>
        <div className="grid grid-cols-10 gap-2">
          {heatmap.map((value, index) => (
            <span
              aria-label={`Day ${index + 1} score ${value}`}
              className="aspect-square rounded-[4px] border border-white/10"
              key={`${value}-${index}`}
              style={{
                background: `rgba(255, 51, 78, ${0.08 + value / 13})`,
              }}
            />
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      className={cn(
        "rounded-[8px] border border-white/10 bg-black/28 p-3 shadow-lg",
        isDragging && "opacity-70 ring-1 ring-white/30",
      )}
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <p className="font-medium leading-5 text-white">{task.title}</p>
        <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
      </div>
      <p className="text-xs leading-5 text-zinc-500">{task.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {task.tags.map((tag) => (
          <Badge key={tag} tone="muted">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
        <span>{task.owner}</span>
        <span>{task.estimate}</span>
      </div>
    </div>
  );
}

function StaticTaskCard({ task }: { task: Task }) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-black/28 p-3 shadow-lg">
      <div className="mb-3 flex items-start justify-between gap-3">
        <p className="font-medium leading-5 text-white">{task.title}</p>
        <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
      </div>
      <p className="text-xs leading-5 text-zinc-500">{task.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {task.tags.map((tag) => (
          <Badge key={tag} tone="muted">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
        <span>{task.owner}</span>
        <span>{task.estimate}</span>
      </div>
    </div>
  );
}

function DroppableColumn({
  status,
  title,
  tasks,
}: {
  status: TaskStatus;
  title: string;
  tasks: Task[];
}) {
  const { isOver, setNodeRef } = useDroppable({ id: status });

  return (
    <div
      className={cn(
        "min-h-80 rounded-[8px] border border-white/10 bg-white/[0.035] p-3 transition",
        isOver && "border-white/30 bg-white/[0.08]",
      )}
      ref={setNodeRef}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium">{title}</p>
        <Badge tone="muted">{tasks.length}</Badge>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

function StaticColumn({
  title,
  tasks,
}: {
  title: string;
  tasks: Task[];
}) {
  return (
    <div className="min-h-80 rounded-[8px] border border-white/10 bg-white/[0.035] p-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-medium">{title}</p>
        <Badge tone="muted">{tasks.length}</Badge>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <StaticTaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

function TasksModule() {
  const tasks = useBuildSpaceStore((state) => state.tasks);
  const moveTask = useBuildSpaceStore((state) => state.moveTask);
  const addTask = useBuildSpaceStore((state) => state.addTask);
  const hydrated = useHydrated();
  const [view, setView] = useState<"kanban" | "table" | "calendar" | "timeline">("kanban");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      tasks.filter((task) =>
        [task.title, task.description, ...task.tags].join(" ").toLowerCase().includes(query.toLowerCase()),
      ),
    [query, tasks],
  );

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over) return;
    const nextStatus = event.over.id as TaskStatus;

    if (taskColumns.some((column) => column.id === nextStatus)) {
      moveTask(String(event.active.id), nextStatus);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="Tasks"
        body="Kanban, table, calendar, timeline, priorities, tags, subtasks, drag and drop, search, and filters."
        action={
          <Button
            onClick={() =>
              addTask({
                id: `task-${Date.now()}`,
                title: "New creator task",
                description: "Captured from the desktop quick action.",
                status: "backlog",
                priority: "medium",
                tags: ["capture"],
                due: "2026-07-15",
                owner: "Maya",
                estimate: "1h",
                subtasks: [{ title: "Clarify scope", done: false }],
              })
            }
            variant="primary"
          >
            <Plus className="h-4 w-4" />
            Add task
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            className="pl-9"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tasks or tags"
            value={query}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ["kanban", Grid2X2],
            ["table", Table2],
            ["calendar", CalendarDays],
            ["timeline", LayoutList],
          ].map(([item, Icon]) => (
            <Button
              key={String(item)}
              onClick={() => setView(item as typeof view)}
              size="sm"
              variant={view === item ? "primary" : "secondary"}
            >
              <Icon className="h-4 w-4" />
              {String(item)}
            </Button>
          ))}
        </div>
      </div>

      {view === "kanban" && hydrated ? (
        <DndContext onDragEnd={handleDragEnd}>
          <div className="grid min-w-[860px] gap-3 lg:grid-cols-4">
            {taskColumns.map((column) => (
              <DroppableColumn
                key={column.id}
                status={column.id}
                tasks={filtered.filter((task) => task.status === column.id)}
                title={column.title}
              />
            ))}
          </div>
        </DndContext>
      ) : null}

      {view === "kanban" && !hydrated ? (
        <div className="grid min-w-[860px] gap-3 lg:grid-cols-4">
          {taskColumns.map((column) => (
            <StaticColumn
              key={column.id}
              tasks={filtered.filter((task) => task.status === column.id)}
              title={column.title}
            />
          ))}
        </div>
      ) : null}

      {view === "table" ? (
        <GlassPanel className="overflow-hidden">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.16em] text-zinc-500">
              <tr>
                <th className="px-4 py-3">Task</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Due</th>
                <th className="px-4 py-3">Subtasks</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task) => (
                <tr className="border-t border-white/10" key={task.id}>
                  <td className="px-4 py-3 font-medium">{task.title}</td>
                  <td className="px-4 py-3">{task.status}</td>
                  <td className="px-4 py-3">
                    <Badge tone={priorityTone[task.priority]}>{task.priority}</Badge>
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{task.due}</td>
                  <td className="px-4 py-3 text-zinc-400">
                    {task.subtasks.filter((subtask) => subtask.done).length}/{task.subtasks.length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassPanel>
      ) : null}

      {view === "calendar" ? (
        <div className="grid gap-3 md:grid-cols-3">
          {filtered.map((task) => (
            <GlassPanel className="p-4" key={task.id}>
              <Badge tone={priorityTone[task.priority]}>{task.due}</Badge>
              <p className="mt-4 font-medium">{task.title}</p>
              <p className="mt-2 text-sm text-zinc-500">{task.description}</p>
            </GlassPanel>
          ))}
        </div>
      ) : null}

      {view === "timeline" ? (
        <div className="space-y-3">
          {filtered.map((task, index) => (
            <div className="grid grid-cols-[120px_1fr] gap-4" key={task.id}>
              <div className="text-sm text-zinc-500">{task.due}</div>
              <GlassPanel className="p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.06] text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-zinc-500">{task.status}</p>
                  </div>
                </div>
              </GlassPanel>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function NotesModule() {
  const notes = useBuildSpaceStore((state) => state.notes);
  const updateNote = useBuildSpaceStore((state) => state.updateNote);
  const addNote = useBuildSpaceStore((state) => state.addNote);
  const [activeId, setActiveId] = useState(notes[0]?.id);
  const active = notes.find((note) => note.id === activeId) ?? notes[0];

  if (!active) return null;

  return (
    <div>
      <ModuleHeader
        title="Notes"
        body="Markdown, rich text-style editing, code blocks, AI rewrite, AI summaries, images, and attachments."
        action={
          <Button
            onClick={() => {
              const note = {
                id: `note-${Date.now()}`,
                title: "Untitled note",
                folder: "Inbox",
                updatedAt: "Just now",
                content: "# Untitled note\n\nStart writing...",
                summary: "New captured note.",
                tags: ["inbox"],
              };
              addNote(note);
              setActiveId(note.id);
            }}
            variant="primary"
          >
            <Plus className="h-4 w-4" />
            New note
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[220px_1fr_1fr]">
        <GlassPanel className="p-3">
          <div className="mb-3 flex items-center gap-2 text-sm text-zinc-500">
            <Inbox className="h-4 w-4" />
            Library
          </div>
          <div className="space-y-2">
            {notes.map((note) => (
              <button
                className={cn(
                  "w-full rounded-[8px] p-3 text-left transition hover:bg-white/[0.07]",
                  note.id === active.id && "bg-white/[0.09]",
                )}
                key={note.id}
                onClick={() => setActiveId(note.id)}
                type="button"
              >
                <p className="truncate text-sm font-medium">{note.title}</p>
                <p className="mt-1 truncate text-xs text-zinc-500">{note.summary}</p>
              </button>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <Badge tone="info">{active.folder}</Badge>
            <div className="flex gap-2">
              <Button
                onClick={() =>
                  updateNote(
                    active.id,
                    `${active.content}\n\n> AI rewrite: Make the next paragraph sharper, clearer, and more launch-ready.`,
                  )
                }
                size="sm"
              >
                <Wand2 className="h-4 w-4" />
                Rewrite
              </Button>
              <Button
                onClick={() =>
                  updateNote(
                    active.id,
                    `${active.content}\n\n## AI Summary\n\n${active.summary}`,
                  )
                }
                size="sm"
              >
                <Sparkles className="h-4 w-4" />
                Summary
              </Button>
            </div>
          </div>
          <Textarea
            className="min-h-[360px] font-mono text-sm"
            onChange={(event) => updateNote(active.id, event.target.value)}
            value={active.content}
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <Badge key={tag} tone="muted">
                <Tags className="mr-1 h-3 w-3" />
                {tag}
              </Badge>
            ))}
            <Badge tone="muted">
              <Paperclip className="mr-1 h-3 w-3" />
              attachments ready
            </Badge>
          </div>
        </GlassPanel>
        <GlassPanel className="p-4">
          <p className="mb-3 font-medium">Preview</p>
          <div className="prose prose-invert max-w-none prose-pre:rounded-[8px] prose-pre:bg-black/40">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{active.content}</ReactMarkdown>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

function FilesModule() {
  const files = useBuildSpaceStore((state) => state.files);
  const addFile = useBuildSpaceStore((state) => state.addFile);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [active, setActive] = useState<FileAsset | null>(files[0] ?? null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (fileList: FileList | null) => {
    const file = fileList?.[0];
    if (!file) return;

    const preview = file.type.startsWith("image/")
      ? await readFileAsDataUrl(file)
      : undefined;
    const next: FileAsset = {
      id: `file-${Date.now()}`,
      name: file.name,
      type: file.type.startsWith("image/")
        ? "image"
        : file.type.startsWith("video/")
          ? "video"
          : file.type === "application/pdf"
            ? "pdf"
            : "document",
      size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      folder: "Uploads",
      updatedAt: "Just now",
      preview,
    };
    addFile(next);
    setActive(next);
  };

  const fileIcon = (file: FileAsset) => {
    if (file.type === "folder") return <Folder className="h-5 w-5" />;
    if (file.type === "image") return <FileImage className="h-5 w-5" />;
    if (file.type === "pdf") return <FileText className="h-5 w-5" />;
    return <File className="h-5 w-5" />;
  };

  return (
    <div>
      <ModuleHeader
        title="Files"
        body="Folders, grid/list views, uploads, previews, images, videos, PDFs, and Supabase Storage architecture."
        action={
          <>
            <input
              className="hidden"
              onChange={(event) => void handleUpload(event.target.files)}
              ref={fileInputRef}
              type="file"
            />
            <Button onClick={() => fileInputRef.current?.click()} variant="primary">
              <Upload className="h-4 w-4" />
              Upload
            </Button>
          </>
        }
      />
      <div className="mb-4 flex items-center justify-between">
        <Badge tone="info">Supabase Storage ready</Badge>
        <div className="flex gap-2">
          <Button onClick={() => setView("grid")} size="sm" variant={view === "grid" ? "primary" : "secondary"}>
            <Grid2X2 className="h-4 w-4" />
            Grid
          </Button>
          <Button onClick={() => setView("list")} size="sm" variant={view === "list" ? "primary" : "secondary"}>
            <List className="h-4 w-4" />
            List
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div
          className={cn(
            view === "grid"
              ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
              : "space-y-2",
          )}
        >
          {files.map((file) => (
            <button
              className={cn(
                "rounded-[8px] border border-white/10 bg-white/[0.04] p-4 text-left transition hover:bg-white/[0.08]",
                active?.id === file.id && "border-white/30 bg-white/[0.08]",
                view === "list" && "flex items-center gap-3",
              )}
              key={file.id}
              onClick={() => setActive(file)}
              type="button"
            >
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-[8px] bg-white/[0.07] text-[var(--accent)]">
                {fileIcon(file)}
              </div>
              <div className="min-w-0">
                <p className="truncate font-medium">{file.name}</p>
                <p className="mt-1 text-sm text-zinc-500">{file.size}</p>
              </div>
            </button>
          ))}
        </div>

        <GlassPanel className="p-4">
          <p className="mb-3 font-medium">Preview</p>
          {active?.preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt={active.name}
              className="mb-4 aspect-video w-full rounded-[8px] object-cover"
              src={active.preview}
            />
          ) : (
            <div className="mb-4 grid aspect-video place-items-center rounded-[8px] border border-white/10 bg-white/[0.04] text-zinc-500">
              {active ? fileIcon(active) : null}
            </div>
          )}
          {active ? (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-zinc-500">Name</span>
                <span className="text-right">{active.name}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-zinc-500">Folder</span>
                <span>{active.folder}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-zinc-500">Type</span>
                <span>{active.type}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-zinc-500">Updated</span>
                <span>{active.updatedAt}</span>
              </div>
            </div>
          ) : null}
        </GlassPanel>
      </div>
    </div>
  );
}

function CalendarModule() {
  const [view, setView] = useState<"month" | "week" | "agenda" | "timeline">("week");
  const hours = ["09:00", "10:00", "11:30", "13:00", "15:30", "16:00", "18:00"];

  return (
    <div>
      <ModuleHeader
        title="Calendar"
        body="Month, week, agenda, timeline, and Google Calendar sync architecture."
        action={
          <Button variant="primary">
            <CalendarDays className="h-4 w-4" />
            Connect Google
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2">
        {(["month", "week", "agenda", "timeline"] as const).map((item) => (
          <Button
            key={item}
            onClick={() => setView(item)}
            size="sm"
            variant={view === item ? "primary" : "secondary"}
          >
            {item}
          </Button>
        ))}
      </div>

      {view === "month" ? (
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, index) => (
            <div className="min-h-20 rounded-[8px] border border-white/10 bg-white/[0.035] p-2" key={index}>
              <span className="text-xs text-zinc-500">{index + 1}</span>
              {index === 2 || index === 11 || index === 18 ? (
                <div className="mt-2 rounded bg-[var(--accent)]/18 px-2 py-1 text-[10px] text-red-100">
                  launch
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      {view === "week" ? (
        <div className="grid gap-3 lg:grid-cols-[90px_1fr]">
          <div className="space-y-3 text-sm text-zinc-500">
            {hours.map((hour) => (
              <div className="h-16" key={hour}>
                {hour}
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {initialCalendar.map((event) => (
              <GlassPanel className="p-4" key={event.id}>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="mt-1 text-sm text-zinc-500">{event.location}</p>
                  </div>
                  <Badge tone={event.type === "launch" ? "accent" : "info"}>
                    {event.start}-{event.end}
                  </Badge>
                </div>
              </GlassPanel>
            ))}
          </div>
        </div>
      ) : null}

      {view === "agenda" || view === "timeline" ? (
        <div className="space-y-3">
          {initialCalendar.map((event, index) => (
            <div className="grid grid-cols-[90px_1fr] gap-4" key={event.id}>
              <div className="text-sm text-zinc-500">{event.start}</div>
              <GlassPanel className="p-4">
                <div className="flex items-center gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.07]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-zinc-500">
                      {event.type} at {event.location}
                    </p>
                  </div>
                </div>
              </GlassPanel>
            </div>
          ))}
        </div>
      ) : null}

      <GlassPanel className="mt-4 p-4">
        <p className="mb-3 font-medium">Sync architecture</p>
        <div className="grid gap-3 md:grid-cols-3">
          {["OAuth consent", "Incremental sync", "Conflict resolution"].map((item) => (
            <div className="rounded-[8px] bg-white/[0.045] p-3 text-sm" key={item}>
              <CheckCircle2 className="mb-3 h-4 w-4 text-emerald-300" />
              {item}
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

function AiModule() {
  const messages = useBuildSpaceStore((state) => state.messages);
  const addMessage = useBuildSpaceStore((state) => state.addMessage);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  const submit = async (content = input) => {
    if (!content.trim() || isLoading) return;

    const userMessage: AiMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: attachedFile ? `${content}\n\nAttached: ${attachedFile}` : content,
      createdAt: "now",
    };
    addMessage(userMessage);
    setInput("");
    setStreaming("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.body) {
        throw new Error("No stream returned.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let final = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        final += chunk;
        setStreaming(final);
      }

      addMessage({
        id: `msg-${Date.now()}-assistant`,
        role: "assistant",
        content: final,
        createdAt: "now",
      });
      setStreaming("");
      setAttachedFile(null);
    } catch (error) {
      addMessage({
        id: `msg-${Date.now()}-error`,
        role: "assistant",
        content:
          error instanceof Error
            ? `AI request failed: ${error.message}`
            : "AI request failed.",
        createdAt: "now",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <ModuleHeader
        title="AI Workspace"
        body="Real streaming route, markdown rendering, conversation history, memory cues, file/image uploads, and reusable prompt library."
        action={
          <Badge tone={isLoading ? "warning" : "success"}>
            {isLoading ? "streaming" : "ready"}
          </Badge>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_240px]">
        <GlassPanel className="flex min-h-[460px] flex-col p-4">
          <div className="min-h-0 flex-1 space-y-3 overflow-auto pr-1">
            {messages.map((message) => (
              <div
                className={cn(
                  "rounded-[8px] p-4 text-sm leading-6",
                  message.role === "user"
                    ? "ml-auto max-w-[82%] bg-white/[0.08]"
                    : "max-w-[88%] bg-[var(--accent)]/14",
                )}
                key={message.id}
              >
                <div className="prose prose-invert max-w-none prose-p:my-1">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                </div>
              </div>
            ))}
            {streaming ? (
              <div className="max-w-[88%] rounded-[8px] bg-[var(--accent)]/14 p-4 text-sm leading-6">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{streaming}</ReactMarkdown>
              </div>
            ) : null}
          </div>
          {attachedFile ? (
            <Badge className="mb-3 w-fit" tone="info">
              <Paperclip className="mr-1 h-3 w-3" />
              {attachedFile}
            </Badge>
          ) : null}
          <form
            className="mt-4 flex gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              void submit();
            }}
          >
            <label className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/12 bg-white/[0.06] text-zinc-300 transition hover:bg-white/[0.1]">
              <Paperclip className="h-4 w-4" />
              <input
                className="hidden"
                onChange={(event) => setAttachedFile(event.target.files?.[0]?.name ?? null)}
                type="file"
              />
            </label>
            <Input
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about launches, files, revenue, notes..."
              value={input}
            />
            <Button disabled={isLoading} type="submit" variant="primary">
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Send
            </Button>
          </form>
        </GlassPanel>

        <div className="space-y-4">
          <GlassPanel className="p-4">
            <p className="mb-3 font-medium">Memory</p>
            {["Voice: confident and useful", "Goal: launch weekly", "Constraint: sponsors first"].map(
              (item) => (
                <div className="mb-2 rounded-[8px] bg-white/[0.045] p-3 text-sm" key={item}>
                  {item}
                </div>
              ),
            )}
          </GlassPanel>
          <GlassPanel className="p-4">
            <p className="mb-3 font-medium">Prompt library</p>
            <div className="space-y-2">
              {promptLibrary.map((prompt) => (
                <button
                  className="w-full rounded-[8px] bg-white/[0.045] p-3 text-left text-sm transition hover:bg-white/[0.08]"
                  key={prompt}
                  onClick={() => void submit(prompt)}
                  type="button"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}

function PortfolioModule() {
  const [resume, setResume] = useState({
    name: "Maya Chen",
    role: "Creator, designer, engineer",
    skills: "Product design, Next.js, storytelling, motion",
    experience: "Built launch systems for creator-led businesses.",
    certificates: "Supabase, Vercel, Motion Systems",
  });

  return (
    <div>
      <ModuleHeader
        title="Portfolio"
        body="Portfolio builder, resume builder, export PDF, public portfolio, projects, skills, experience, and certificates."
        action={
          <Button onClick={() => window.print()} variant="primary">
            <Download className="h-4 w-4" />
            Export PDF
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-4">
          {initialProjects.map((project) => (
            <GlassPanel className="p-4" key={project.id}>
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="display-text text-xl font-semibold">{project.title}</h3>
                  <p className="mt-1 text-sm text-zinc-500">{project.role}</p>
                </div>
                <Badge tone={project.status === "published" ? "success" : "warning"}>
                  {project.status}
                </Badge>
              </div>
              <p className="text-sm leading-6 text-zinc-400">{project.impact}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge key={item} tone="muted">
                    {item}
                  </Badge>
                ))}
              </div>
            </GlassPanel>
          ))}
        </div>

        <GlassPanel className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-medium">Resume builder</p>
            <Badge tone="info">public preview</Badge>
          </div>
          <div className="space-y-3">
            {Object.entries(resume).map(([key, value]) => (
              <label className="block" key={key}>
                <span className="mb-1 block text-xs uppercase tracking-[0.16em] text-zinc-500">
                  {key}
                </span>
                {key === "experience" ? (
                  <Textarea
                    className="min-h-24"
                    onChange={(event) => setResume({ ...resume, [key]: event.target.value })}
                    value={value}
                  />
                ) : (
                  <Input
                    onChange={(event) => setResume({ ...resume, [key]: event.target.value })}
                    value={value}
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-5 rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
            <p className="display-text text-2xl font-semibold">{resume.name}</p>
            <p className="mt-1 text-zinc-400">{resume.role}</p>
            <p className="mt-4 text-sm leading-6">{resume.experience}</p>
            <p className="mt-4 text-sm text-zinc-500">Skills: {resume.skills}</p>
            <p className="mt-1 text-sm text-zinc-500">Certificates: {resume.certificates}</p>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

function FinanceModule() {
  const revenue = initialTransactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const expenses = Math.abs(
    initialTransactions
      .filter((transaction) => transaction.amount < 0)
      .reduce((sum, transaction) => sum + transaction.amount, 0),
  );
  const pieData = [
    { name: "Sponsors", value: 12400 },
    { name: "Products", value: 8700 },
    { name: "Affiliate", value: 2180 },
    { name: "Services", value: 3400 },
  ];

  return (
    <div>
      <ModuleHeader
        title="Finance"
        body="Income, expenses, subscriptions, invoices, charts, and analytics for creator businesses."
        action={
          <Button variant="primary">
            <Plus className="h-4 w-4" />
            New invoice
          </Button>
        }
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Metric label="Income" value={formatCurrency(revenue)} tone="success" />
        <Metric label="Expenses" value={formatCurrency(expenses)} tone="warning" />
        <Metric label="Net" value={formatCurrency(revenue - expenses)} tone="accent" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
        <GlassPanel className="p-4">
          <p className="mb-4 font-medium">Monthly revenue</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueSeries}>
                <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,.35)" />
                <YAxis stroke="rgba(255,255,255,.35)" />
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,10,12,.92)",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: 8,
                    color: "white",
                  }}
                />
                <Bar dataKey="revenue" fill="#ff334e" radius={[6, 6, 0, 0]} />
                <Bar dataKey="expenses" fill="#39d7ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
        <GlassPanel className="p-4">
          <p className="mb-4 font-medium">Revenue mix</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={46} outerRadius={86} paddingAngle={4}>
                  {pieData.map((entry, index) => (
                    <Cell
                      fill={["#ff334e", "#39d7ff", "#56f0a3", "#ffca5c"][index]}
                      key={entry.name}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(10,10,12,.92)",
                    border: "1px solid rgba(255,255,255,.12)",
                    borderRadius: 8,
                    color: "white",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>
      <GlassPanel className="mt-4 overflow-hidden">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.16em] text-zinc-500">
            <tr>
              <th className="px-4 py-3">Transaction</th>
              <th className="px-4 py-3">Kind</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Amount</th>
            </tr>
          </thead>
          <tbody>
            {initialTransactions.map((transaction) => (
              <tr className="border-t border-white/10" key={transaction.id}>
                <td className="px-4 py-3 font-medium">{transaction.label}</td>
                <td className="px-4 py-3">{transaction.kind}</td>
                <td className="px-4 py-3 text-zinc-500">{transaction.category}</td>
                <td className={cn("px-4 py-3", transaction.amount > 0 ? "text-emerald-300" : "text-red-300")}>
                  {formatCurrency(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassPanel>
    </div>
  );
}

function AnalyticsModule() {
  const contentData = [
    { name: "YT", views: 124000, conversions: 520 },
    { name: "Shorts", views: 211000, conversions: 430 },
    { name: "X", views: 86000, conversions: 310 },
    { name: "Email", views: 32000, conversions: 780 },
  ];

  return (
    <div>
      <ModuleHeader
        title="Analytics"
        body="Revenue, content performance, heatmaps, goals, calendar, and recent file intelligence."
      />
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Views" value="453k" tone="info" />
        <Metric label="Conversion" value="4.8%" tone="success" />
        <Metric label="Revenue" value="$26.7k" tone="accent" />
        <Metric label="Streak" value="18d" tone="warning" />
      </div>
      <GlassPanel className="mt-4 p-4">
        <p className="mb-4 font-medium">Channel performance</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={contentData}>
              <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255,255,255,.35)" />
              <YAxis stroke="rgba(255,255,255,.35)" />
              <Tooltip
                contentStyle={{
                  background: "rgba(10,10,12,.92)",
                  border: "1px solid rgba(255,255,255,.12)",
                  borderRadius: 8,
                  color: "white",
                }}
              />
              <Line dataKey="views" stroke="#ff334e" strokeWidth={2} />
              <Line dataKey="conversions" stroke="#56f0a3" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
    </div>
  );
}

function GitHubModule() {
  const [connectMessage, setConnectMessage] = useState("");
  const [connecting, setConnecting] = useState(false);
  const repos = [
    { name: "buildspace-os", prs: 3, issues: 8, status: "release candidate" },
    { name: "portfolio-public", prs: 1, issues: 2, status: "healthy" },
    { name: "creator-analytics", prs: 2, issues: 4, status: "needs review" },
  ];

  const connectGitHub = async () => {
    setConnecting(true);
    setConnectMessage("Opening GitHub OAuth for this user...");

    const result = await connectUserIntegration("github", "/#workspace");

    if (result.error) {
      setConnecting(false);
      setConnectMessage(result.error);
      return;
    }

    setConnecting(false);
    setConnectMessage("GitHub is connected for the signed-in user.");
  };

  return (
    <div>
      <ModuleHeader
        title="GitHub"
        body="Repository, issue, pull request, release readiness, and deployment context from the signed-in user's own GitHub account."
        action={
          <Button disabled={connecting} onClick={() => void connectGitHub()} variant="primary">
            <GithubIcon className="h-4 w-4" />
            {connecting ? "Opening..." : "Connect my GitHub"}
          </Button>
        }
      />
      {connectMessage ? (
        <GlassPanel className="mb-4 p-3">
          <p className="text-sm leading-6 text-zinc-400">{connectMessage}</p>
        </GlassPanel>
      ) : null}
      <div className="grid gap-4 md:grid-cols-3">
        {repos.map((repo) => (
          <GlassPanel className="p-4" key={repo.name}>
            <div className="mb-4 flex items-center justify-between">
              <GitPullRequest className="h-5 w-5 text-zinc-500" />
              <Badge tone={repo.status === "healthy" ? "success" : "warning"}>
                {repo.status}
              </Badge>
            </div>
            <p className="font-medium">{repo.name}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-[8px] bg-white/[0.045] p-3">
                <p className="text-zinc-500">PRs</p>
                <p className="display-text mt-1 text-2xl font-semibold">{repo.prs}</p>
              </div>
              <div className="rounded-[8px] bg-white/[0.045] p-3">
                <p className="text-zinc-500">Issues</p>
                <p className="display-text mt-1 text-2xl font-semibold">{repo.issues}</p>
              </div>
            </div>
          </GlassPanel>
        ))}
      </div>
      <GlassPanel className="mt-4 p-4">
        <p className="mb-3 font-medium">Release checklist</p>
        {["CI green", "Open review threads resolved", "Changelog drafted", "Vercel preview approved"].map(
          (item, index) => (
            <div
              className="mb-2 flex items-center gap-3 rounded-[8px] bg-white/[0.045] p-3 text-sm"
              key={item}
            >
              {index < 2 ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
              ) : (
                <Circle className="h-4 w-4 text-zinc-500" />
              )}
              {item}
            </div>
          ),
        )}
      </GlassPanel>
    </div>
  );
}

const ideFiles = [
  {
    name: "src/app/page.tsx",
    language: "tsx",
    code: `import { BuildSpaceApp } from "@/components/buildspace-app";

export default function Home() {
  return <BuildSpaceApp />;
}
`,
  },
  {
    name: "src/components/launch-plan.ts",
    language: "ts",
    code: `type LaunchStep = {
  label: string;
  done: boolean;
};

export const launchPlan: LaunchStep[] = [
  { label: "Open laptop scene", done: true },
  { label: "Reveal creator OS", done: true },
  { label: "Track usage and coding time", done: true },
];
`,
  },
  {
    name: "supabase/schema.sql",
    language: "sql",
    code: `create table public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  kind text not null,
  duration_seconds integer default 0,
  created_at timestamptz default now()
);
`,
  },
];

function IdeModule() {
  const [activeFile, setActiveFile] = useState(ideFiles[0]);
  const [code, setCode] = useState(ideFiles[0].code);
  const [terminalLines, setTerminalLines] = useState([
    "buildspace-os dev shell ready",
    "type, run, inspect, ship",
  ]);
  const recordIdeRun = useBuildSpaceStore((state) => state.recordIdeRun);

  const runPreview = () => {
    recordIdeRun();
    const lineCount = code.split("\n").filter(Boolean).length;
    setTerminalLines((lines) => [
      ...lines.slice(-7),
      `> run ${activeFile.name}`,
      `compiled ${lineCount} active lines`,
      "preview refreshed in the workspace",
    ]);
  };

  return (
    <div>
      <ModuleHeader
        title="IDE"
        body="A built-in code room for editing workspace files, running quick previews, and tracking real coding time from the dashboard."
        action={
          <Button onClick={runPreview} variant="primary">
            <Play className="h-4 w-4" />
            Run
          </Button>
        }
      />

      <div className="grid min-h-[480px] gap-4 lg:grid-cols-[220px_1fr_280px]">
        <GlassPanel className="p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium">
            <Braces className="h-4 w-4 text-[var(--accent)]" />
            Project files
          </div>
          <div className="space-y-2">
            {ideFiles.map((file) => (
              <button
                className={cn(
                  "flex w-full items-center gap-2 rounded-[8px] px-3 py-2 text-left text-sm transition hover:bg-white/[0.07]",
                  activeFile.name === file.name && "bg-white/[0.09] text-white",
                )}
                key={file.name}
                onClick={() => {
                  setActiveFile(file);
                  setCode(file.code);
                }}
                type="button"
              >
                <Code2 className="h-4 w-4 text-zinc-500" />
                <span className="min-w-0 flex-1 truncate">{file.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-[8px] border border-white/10 bg-white/[0.045] p-3">
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-zinc-500">
              <Activity className="h-3.5 w-3.5" />
              Session
            </div>
            <p className="text-sm text-zinc-300">Coding time starts while this IDE is the active window.</p>
          </div>
        </GlassPanel>

        <GlassPanel className="overflow-hidden">
          <div className="flex h-11 items-center justify-between border-b border-white/10 bg-white/[0.04] px-4">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              <span className="ml-2 text-white">{activeFile.name}</span>
            </div>
            <Badge tone="info">{activeFile.language}</Badge>
          </div>
          <Textarea
            className="min-h-[430px] rounded-none border-0 bg-[#070709] font-mono text-sm leading-6 text-zinc-200 focus:ring-0"
            onChange={(event) => setCode(event.target.value)}
            spellCheck={false}
            value={code}
          />
        </GlassPanel>

        <div className="grid gap-4">
          <GlassPanel className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <TerminalSquare className="h-4 w-4 text-[var(--accent)]" />
              <p className="font-medium">Terminal</p>
            </div>
            <div className="min-h-52 rounded-[8px] bg-black/40 p-3 font-mono text-xs leading-6 text-zinc-400">
              {terminalLines.map((line, index) => (
                <p key={`${line}-${index}`}>{line}</p>
              ))}
            </div>
          </GlassPanel>

          <GlassPanel className="p-4">
            <div className="mb-3 flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-sky-300" />
              <p className="font-medium">Dashboard link</p>
            </div>
            <p className="text-sm leading-6 text-zinc-400">
              Every run increments the IDE run counter, and active coding time appears in the command center.
            </p>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}

type UserIntegrationState = Awaited<ReturnType<typeof getUserIntegrationStates>>[number];

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function SettingsModule() {
  const theme = useBuildSpaceStore((state) => state.theme);
  const updateTheme = useBuildSpaceStore((state) => state.updateTheme);
  const [authMode, setAuthMode] = useState<"login" | "signup" | "reset">("login");
  const [authMessage, setAuthMessage] = useState("");
  const { register, handleSubmit, getValues } = useForm<z.infer<typeof authSchema>>({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [status, setStatus] = useState<UserIntegrationState[] | null>(null);
  const [integrationMessage, setIntegrationMessage] = useState("");

  const loadStatus = async () => {
    setStatus(await getUserIntegrationStates());
  };

  const connectIntegration = async (id: UserIntegrationId) => {
    const integration = integrations.find((item) => item.id === id);
    setIntegrationMessage(`Opening ${integration?.name ?? id} OAuth for this user...`);

    const result = await connectUserIntegration(id, "/#workspace");

    if (result.error) {
      setIntegrationMessage(result.error);
      return;
    }

    setIntegrationMessage(`${integration?.name ?? id} is connected for the signed-in user.`);
    await loadStatus();
  };

  const submitAuth = async () => {
    const values = getValues();
    const parsed = authSchema.safeParse(values);

    if (!parsed.success && authMode !== "reset") {
      setAuthMessage(parsed.error.issues[0]?.message ?? "Invalid auth form.");
      return;
    }

    if (authMode === "reset") {
      const result = await resetPassword(values.email);
      setAuthMessage(result.error ?? "Password reset email requested.");
      return;
    }

    const result =
      authMode === "login"
        ? await signInWithPassword(values.email, values.password)
        : await signUpWithPassword(values.email, values.password);
    setAuthMessage(result.error ?? "Supabase auth request completed.");
  };

  return (
    <div>
      <ModuleHeader
        title="Settings"
        body="Theme engine, accent colors, wallpaper picker, blur, glass intensity, dark mode, Supabase Auth, and user-owned integration connections."
        action={
          <Button onClick={() => void loadStatus()} variant="primary">
            <Zap className="h-4 w-4" />
            Check user connections
          </Button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <GlassPanel className="p-4">
          <p className="mb-4 font-medium">Theme engine</p>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm text-zinc-500">Accent</p>
              <div className="flex flex-wrap gap-2">
                {["#ff334e", "#39d7ff", "#56f0a3", "#ffca5c", "#a78bfa"].map((color) => (
                  <button
                    aria-label={`Set accent ${color}`}
                    className="h-9 w-9 rounded-full border border-white/20"
                    key={color}
                    onClick={() => updateTheme({ accent: color })}
                    style={{ background: color }}
                    type="button"
                  />
                ))}
              </div>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-zinc-500">Wallpaper</span>
              <select
                className="h-10 w-full rounded-full border border-white/12 bg-black/30 px-4 text-sm text-white"
                onChange={(event) => updateTheme({ wallpaper: event.target.value })}
                value={theme.wallpaper}
              >
                <option value="aurora">Aurora</option>
                <option value="midnight">Midnight</option>
                <option value="studio">Studio</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-zinc-500">Blur amount</span>
              <input
                className="w-full accent-[var(--accent)]"
                max={42}
                min={12}
                onChange={(event) => updateTheme({ blur: Number(event.target.value) })}
                type="range"
                value={theme.blur}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-zinc-500">Glass intensity</span>
              <input
                className="w-full accent-[var(--accent)]"
                max={92}
                min={38}
                onChange={(event) => updateTheme({ glass: Number(event.target.value) })}
                type="range"
                value={theme.glass}
              />
            </label>
            <button
              className="flex w-full items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.045] p-3 text-sm"
              onClick={() => updateTheme({ focusMode: !theme.focusMode })}
              type="button"
            >
              <span className="flex items-center gap-2">
                <Moon className="h-4 w-4" />
                Focus mode
              </span>
              <Badge tone={theme.focusMode ? "success" : "muted"}>
                {theme.focusMode ? "on" : "off"}
              </Badge>
            </button>
          </div>
        </GlassPanel>

        <GlassPanel className="p-4">
          <p className="mb-4 font-medium">Authentication</p>
          <div className="mb-3 flex gap-2">
            {(["login", "signup", "reset"] as const).map((mode) => (
              <Button
                key={mode}
                onClick={() => setAuthMode(mode)}
                size="sm"
                variant={authMode === mode ? "primary" : "secondary"}
              >
                {mode}
              </Button>
            ))}
          </div>
          <form
            className="space-y-3"
            onSubmit={(event: FormEvent) => {
              event.preventDefault();
              void handleSubmit(submitAuth)();
            }}
          >
            <Input placeholder="Email" type="email" {...register("email")} />
            {authMode !== "reset" ? (
              <Input placeholder="Password" type="password" {...register("password")} />
            ) : null}
            <Button className="w-full" type="submit" variant="primary">
              {authMode}
            </Button>
          </form>
          {authMessage ? (
            <p className="mt-3 rounded-[8px] bg-white/[0.045] p-3 text-sm text-zinc-400">
              {authMessage}
            </p>
          ) : null}
        </GlassPanel>
      </div>

      <GlassPanel className="mt-4 p-4">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-medium">User integrations</p>
          <Badge tone="muted">per-user OAuth</Badge>
        </div>
        {integrationMessage ? (
          <p className="mb-4 rounded-[8px] border border-white/10 bg-white/[0.045] p-3 text-sm leading-6 text-zinc-400">
            {integrationMessage}
          </p>
        ) : null}
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => {
            const userState = status?.find((item) => item.id === integration.id);
            const connected = userState?.status === "connected";

            return (
            <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-3" key={integration.id}>
              <div className="mb-2 flex items-center justify-between">
                <p className="font-medium capitalize">{integration.name}</p>
                <Badge tone={connected ? "success" : "info"}>
                  {connected ? "connected" : "user OAuth"}
                </Badge>
              </div>
              <p className="text-xs leading-5 text-zinc-500">{integration.description}</p>
              <p className="mt-2 text-xs leading-5 text-zinc-600">
                {integration.scopes.join(", ")}
              </p>
              <Button
                className="mt-3 w-full"
                onClick={() => void connectIntegration(integration.id as UserIntegrationId)}
                size="sm"
                type="button"
                variant={connected ? "secondary" : "primary"}
              >
                <GithubIcon className="h-4 w-4" />
                {connected ? "Reconnect" : "Connect account"}
              </Button>
            </div>
            );
          })}
        </div>
      </GlassPanel>
    </div>
  );
}

export function AppModule({ id }: { id: AppId }) {
  switch (id) {
    case "dashboard":
      return <DashboardModule />;
    case "tasks":
      return <TasksModule />;
    case "notes":
      return <NotesModule />;
    case "files":
      return <FilesModule />;
    case "calendar":
      return <CalendarModule />;
    case "ai":
      return <AiModule />;
    case "portfolio":
      return <PortfolioModule />;
    case "finance":
      return <FinanceModule />;
    case "analytics":
      return <AnalyticsModule />;
    case "github":
      return <GitHubModule />;
    case "ide":
      return <IdeModule />;
    case "settings":
      return <SettingsModule />;
    default:
      return null;
  }
}
