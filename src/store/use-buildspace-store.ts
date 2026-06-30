"use client";

import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import {
  appWindows,
  initialFiles,
  initialMessages,
  initialNotes,
  initialNotifications,
  initialTasks,
} from "@/lib/data";
import type {
  AiMessage,
  AppId,
  FileAsset,
  Note,
  Notification,
  Task,
  TaskStatus,
  ThemeSettings,
  UsageStats,
  WindowState,
} from "@/lib/types";
import { clamp } from "@/lib/utils";

type BuildSpaceState = {
  windows: Record<AppId, WindowState>;
  activeWindow: AppId;
  zCounter: number;
  commandOpen: boolean;
  notificationsOpen: boolean;
  searchQuery: string;
  tasks: Task[];
  notes: Note[];
  files: FileAsset[];
  messages: AiMessage[];
  notifications: Notification[];
  theme: ThemeSettings;
  usage: UsageStats;
  setCommandOpen: (open: boolean) => void;
  setNotificationsOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  moveWindow: (id: AppId, x: number, y: number) => void;
  resizeWindow: (id: AppId, width: number, height: number) => void;
  snapWindow: (id: AppId, side: "left" | "right" | "full") => void;
  moveTask: (taskId: string, status: TaskStatus) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  updateNote: (noteId: string, content: string) => void;
  addNote: (note: Note) => void;
  addFile: (file: FileAsset) => void;
  addMessage: (message: AiMessage) => void;
  updateTheme: (theme: Partial<ThemeSettings>) => void;
  tickUsage: (isActive: boolean) => void;
  recordInteraction: () => void;
  recordIdeRun: () => void;
  dismissNotification: (id: string) => void;
};

const initialWindows = appWindows.reduce(
  (acc, windowConfig, index) => ({
    ...acc,
    [windowConfig.id]: {
      ...windowConfig,
      open: ["dashboard", "tasks", "ai"].includes(windowConfig.id),
      minimized: false,
      z: windowConfig.id === "dashboard" ? appWindows.length + 2 : index + 1,
    },
  }),
  {} as Record<AppId, WindowState>,
);

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

const initialUsage: UsageStats = {
  totalSeconds: 0,
  codingSeconds: 0,
  interactionCount: 0,
  ideRuns: 0,
  sessionStartedAt: Date.now(),
  lastActiveAt: Date.now(),
};

const raiseWindow = (
  windows: Record<AppId, WindowState>,
  id: AppId,
  z: number,
) => ({
  ...windows,
  [id]: {
    ...windows[id],
    open: true,
    minimized: false,
    z,
  },
});

export const useBuildSpaceStore = create<BuildSpaceState>()(
  persist(
    (set) => ({
      windows: initialWindows,
      activeWindow: "dashboard",
      zCounter: appWindows.length + 1,
      commandOpen: false,
      notificationsOpen: false,
      searchQuery: "",
      tasks: initialTasks,
      notes: initialNotes,
      files: initialFiles,
      messages: initialMessages,
      notifications: initialNotifications,
      theme: {
        accent: "#ff334e",
        wallpaper: "aurora",
        blur: 28,
        glass: 68,
        focusMode: false,
      },
      usage: initialUsage,
      setCommandOpen: (open) => set({ commandOpen: open }),
      setNotificationsOpen: (open) => set({ notificationsOpen: open }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      openWindow: (id) =>
        set((state) => {
          const z = state.zCounter + 1;
          return {
            windows: raiseWindow(state.windows, id, z),
            activeWindow: id,
            zCounter: z,
            commandOpen: false,
          };
        }),
      closeWindow: (id) =>
        set((state) => ({
          windows: {
            ...state.windows,
            [id]: {
              ...state.windows[id],
              open: false,
            },
          },
        })),
      minimizeWindow: (id) =>
        set((state) => ({
          windows: {
            ...state.windows,
            [id]: {
              ...state.windows[id],
              minimized: true,
            },
          },
        })),
      focusWindow: (id) =>
        set((state) => {
          const z = state.zCounter + 1;
          return {
            windows: raiseWindow(state.windows, id, z),
            activeWindow: id,
            zCounter: z,
          };
        }),
      moveWindow: (id, x, y) =>
        set((state) => ({
          windows: {
            ...state.windows,
            [id]: {
              ...state.windows[id],
              x: clamp(x, 8, 1040),
              y: clamp(y, 8, 720),
            },
          },
        })),
      resizeWindow: (id, width, height) =>
        set((state) => ({
          windows: {
            ...state.windows,
            [id]: {
              ...state.windows[id],
              width: clamp(width, 420, 1040),
              height: clamp(height, 360, 720),
            },
          },
        })),
      snapWindow: (id, side) =>
        set((state) => {
          const next =
            side === "full"
              ? { x: 18, y: 54, width: 1068, height: 640 }
              : side === "left"
                ? { x: 18, y: 54, width: 532, height: 640 }
                : { x: 554, y: 54, width: 532, height: 640 };
          return {
            windows: {
              ...state.windows,
              [id]: {
                ...state.windows[id],
                ...next,
              },
            },
          };
        }),
      moveTask: (taskId, status) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, status } : task,
          ),
        })),
      addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
      updateTask: (nextTask) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === nextTask.id ? nextTask : task,
          ),
        })),
      updateNote: (noteId, content) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === noteId
              ? { ...note, content, updatedAt: "Just now" }
              : note,
          ),
        })),
      addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
      addFile: (file) => set((state) => ({ files: [file, ...state.files] })),
      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),
      updateTheme: (theme) =>
        set((state) => ({
          theme: {
            ...state.theme,
            ...theme,
          },
        })),
      tickUsage: (isActive) =>
        set((state) => ({
          usage: {
            ...state.usage,
            totalSeconds: state.usage.totalSeconds + 1,
            codingSeconds:
              isActive && state.activeWindow === "ide"
                ? state.usage.codingSeconds + 1
                : state.usage.codingSeconds,
          },
        })),
      recordInteraction: () =>
        set((state) => ({
          usage: {
            ...state.usage,
            interactionCount: state.usage.interactionCount + 1,
            lastActiveAt: Date.now(),
          },
        })),
      recordIdeRun: () =>
        set((state) => ({
          usage: {
            ...state.usage,
            ideRuns: state.usage.ideRuns + 1,
            interactionCount: state.usage.interactionCount + 1,
            lastActiveAt: Date.now(),
          },
        })),
      dismissNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter(
            (notification) => notification.id !== id,
          ),
        })),
    }),
    {
      name: "buildspace-os-state",
      version: 1,
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? noopStorage : localStorage,
      ),
      partialize: (state) => ({
        windows: state.windows,
        tasks: state.tasks,
        notes: state.notes,
        files: state.files,
        messages: state.messages,
        theme: state.theme,
        usage: state.usage,
        notifications: state.notifications,
      }),
      merge: (persisted, current) => {
        const state = persisted as Partial<BuildSpaceState> | undefined;

        return {
          ...current,
          ...state,
          windows: {
            ...current.windows,
            ...(state?.windows ?? {}),
          },
          usage: {
            ...current.usage,
            ...(state?.usage ?? {}),
            sessionStartedAt: Date.now(),
          },
        };
      },
    },
  ),
);
