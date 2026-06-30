import {
  Bot,
  CalendarDays,
  ChartNoAxesCombined,
  CheckSquare2,
  Files,
  GitPullRequest,
  LayoutDashboard,
  LineChart,
  LucideIcon,
  NotebookText,
  Settings,
  SquareCode,
  WalletCards,
} from "lucide-react";
import type { AppId } from "@/lib/types";

export const appIcons: Record<AppId, LucideIcon> = {
  dashboard: LayoutDashboard,
  tasks: CheckSquare2,
  calendar: CalendarDays,
  ai: Bot,
  notes: NotebookText,
  portfolio: ChartNoAxesCombined,
  files: Files,
  analytics: LineChart,
  finance: WalletCards,
  settings: Settings,
  github: GitPullRequest,
  ide: SquareCode,
};
