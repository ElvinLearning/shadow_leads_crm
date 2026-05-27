import { cn } from "@/lib/utils";

export type ContactStatus = "New" | "Contacted" | "Follow-Up" | "Closed";

const styles: Record<ContactStatus, string> = {
  New: "bg-sky-500/10 text-sky-700 ring-1 ring-inset ring-sky-500/20 dark:text-sky-300",
  Contacted:
    "bg-emerald-500/10 text-emerald-700 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-300",
  "Follow-Up":
    "bg-amber-500/15 text-amber-800 ring-1 ring-inset ring-amber-500/30 dark:text-amber-200",
  Closed:
    "bg-zinc-500/10 text-zinc-700 ring-1 ring-inset ring-zinc-500/20 dark:text-zinc-300",
};

const dotStyles: Record<ContactStatus, string> = {
  New: "bg-sky-500",
  Contacted: "bg-emerald-500",
  "Follow-Up": "bg-amber-500",
  Closed: "bg-zinc-400",
};

export function StatusPill({
  status,
  className,
  showDot = true,
}: {
  status: ContactStatus;
  className?: string;
  showDot?: boolean;
}) {
  return (
    <span className={cn("pill", styles[status], className)}>
      {showDot && <span className={cn("h-1.5 w-1.5 rounded-full", dotStyles[status])} />}
      {status}
    </span>
  );
}

export const ALL_STATUSES: ContactStatus[] = [
  "New",
  "Contacted",
  "Follow-Up",
  "Closed",
];
