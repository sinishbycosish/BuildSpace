export type AppId =
  | "dashboard"
  | "tasks"
  | "calendar"
  | "ai"
  | "notes"
  | "portfolio"
  | "files"
  | "analytics"
  | "finance"
  | "settings"
  | "github"
  | "ide";

export type TaskStatus = "backlog" | "progress" | "review" | "done";
export type Priority = "low" | "medium" | "high" | "urgent";

export type AppWindowConfig = {
  id: AppId;
  title: string;
  description: string;
  shortcut: string;
  accent: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type WindowState = AppWindowConfig & {
  open: boolean;
  minimized: boolean;
  z: number;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  tags: string[];
  due: string;
  subtasks: { title: string; done: boolean }[];
  owner: string;
  estimate: string;
};

export type Note = {
  id: string;
  title: string;
  folder: string;
  updatedAt: string;
  content: string;
  summary: string;
  tags: string[];
};

export type FileAsset = {
  id: string;
  name: string;
  type: "image" | "video" | "pdf" | "document" | "folder";
  size: string;
  folder: string;
  updatedAt: string;
  preview?: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end: string;
  type: "launch" | "content" | "finance" | "focus" | "call";
  location: string;
};

export type AiMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  role: string;
  impact: string;
  stack: string[];
  status: "draft" | "published" | "review";
};

export type Transaction = {
  id: string;
  label: string;
  amount: number;
  kind: "income" | "expense" | "subscription";
  category: string;
  date: string;
};

export type Integration = {
  id: string;
  name: string;
  description: string;
  status: "connected" | "ready";
  scopes: string[];
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  time: string;
  tone: "accent" | "success" | "info" | "warning";
};

export type ThemeSettings = {
  accent: string;
  wallpaper: string;
  blur: number;
  glass: number;
  focusMode: boolean;
};

export type UsageStats = {
  totalSeconds: number;
  codingSeconds: number;
  interactionCount: number;
  ideRuns: number;
  sessionStartedAt: number;
  lastActiveAt: number;
};
