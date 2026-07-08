import { useAuth } from "@/_core/hooks/useAuth";
import { ContactFormDialog, ContactFormValue } from "@/components/ContactFormDialog";
import DashboardLayout from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { RevealField } from "@/components/RevealField";
import { ALL_STATUSES, ContactStatus, StatusPill } from "@/components/StatusPill";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useConfidential } from "@/contexts/ConfidentialContext";
import { trpc } from "@/lib/trpc";
import { dmUrl, firstDm, normalizeHandle, profileUrl } from "@/lib/outreach";
import { INDUSTRIES } from "@shared/const";
import { format } from "date-fns";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronsUpDown,
  Instagram,
  Lock,
  Mail,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

type SortField = "name" | "status" | "lastContactedAt" | "createdAt";

export default function Contacts() {
  return (
    <DashboardLayout>
      <ContactsInner />
    </DashboardLayout>
  );
}

function ContactsInner() {
  const [, setLocation] = useLocation();
  const { unlocked } = useConfidential();
  const { user } = useAuth();
  const isAdmin = (user as any)?.role === "admin";
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"All" | ContactStatus>("All");
  const [industry, setIndustry] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortField>("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<ContactFormValue | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const queryInput = useMemo(
    () => ({
      search,
      status,
      sortBy,
      sortDir,
      industry: industry === "All" ? undefined : industry,
    }),
    [search, status, sortBy, sortDir, industry],
  );
  const { data, isLoading } = trpc.contacts.list.useQuery(queryInput);
  const utils = trpc.useUtils();

  const removeMutation = trpc.contacts.delete.useMutation({
    onSuccess: () => {
      toast.success("Contact deleted");
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
      setDeleteId(null);
    },
  });

  const logActivityMutation = trpc.contacts.logActivity.useMutation({
    onSuccess: () => {
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
    },
  });

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortDir(field === "name" ? "asc" : "desc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortBy !== field)
      return <ChevronsUpDown className="h-3.5 w-3.5 opacity-50" />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5" />
    );
  };

  const handleDm = async (
    id: number,
    instagram: string | null | undefined,
    name: string,
    company: string | null | undefined,
  ) => {
    const url = dmUrl(instagram);
    if (!url) {
      toast.error("No Instagram handle on file");
      return;
    }
    // Instagram can't pre-fill DM text, so copy the message for pasting.
    try {
      await navigator.clipboard.writeText(firstDm("website", { name, company }));
      toast.success("First DM copied — paste it in the chat");
    } catch {
      toast.message("Opening Instagram", {
        description: "Couldn't copy automatically — send from the profile.",
      });
    }
    logActivityMutation.mutate({
      contactId: id,
      type: "dm",
      detail: `Opened Instagram DM. First message copied to clipboard.`,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmail = (
    id: number,
    email: string | null | undefined,
    name: string,
    company: string | null | undefined,
  ) => {
    if (!unlocked) {
      toast.message("Reveal confidential to enable email", {
        description: "Use 'Reveal confidential' to unlock for this session.",
      });
      return;
    }
    if (!email) {
      toast.error("No email on file");
      return;
    }
    const subject = encodeURIComponent(`Your own branded website${company ? ` for ${company}` : ""}`);
    const body = encodeURIComponent(firstDm("website", { name, company }));
    logActivityMutation.mutate({
      contactId: id,
      type: "email",
      detail: `Outbound email opened.`,
    });
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-grain min-h-[calc(100dvh)]">
      <PageHeader
        eyebrow="Roster"
        title={isAdmin ? "Contacts" : "My Leads"}
        description={
          isAdmin
            ? "Search, organize, and reach out — every detail at your fingertips."
            : "Your assigned leads. DM, email, and track every touchpoint."
        }
        actions={
          isAdmin ? (
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              New contact
            </Button>
          ) : undefined
        }
      />

      <div className="px-6 lg:px-10 py-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, Instagram, email, or company"
              className="pl-9 h-10"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {isAdmin && (
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger className="h-10 w-[200px]">
                  <SelectValue placeholder="All industries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All industries</SelectItem>
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as "All" | ContactStatus)}
            >
              <SelectTrigger className="h-10 w-[160px]">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All statuses</SelectItem>
                {ALL_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <SortableHead
                  label="Name"
                  active={sortBy === "name"}
                  onClick={() => toggleSort("name")}
                  icon={<SortIcon field="name" />}
                />
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Instagram
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Email
                </TableHead>
                <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium hidden lg:table-cell">
                  Industry
                </TableHead>
                <SortableHead
                  label="Status"
                  active={sortBy === "status"}
                  onClick={() => toggleSort("status")}
                  icon={<SortIcon field="status" />}
                />
                <SortableHead
                  label="Last contacted"
                  active={sortBy === "lastContactedAt"}
                  onClick={() => toggleSort("lastContactedAt")}
                  icon={<SortIcon field="lastContactedAt" />}
                />
                <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground font-medium">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                    Loading…
                  </TableCell>
                </TableRow>
              ) : !data || data.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-16">
                    <div className="space-y-3 max-w-sm mx-auto">
                      <p className="font-display text-xl">
                        {isAdmin ? "No contacts yet." : "No leads assigned yet."}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {isAdmin
                          ? "Add your first lead, or import a CSV to populate your workspace."
                          : "Your manager will assign leads to you. Check back soon."}
                      </p>
                      {isAdmin && (
                        <div className="flex justify-center gap-2 pt-2">
                          <Button size="sm" onClick={() => setCreateOpen(true)}>
                            <Plus className="h-4 w-4" />
                            New contact
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setLocation("/import")}
                          >
                            Import CSV
                          </Button>
                        </div>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                data.map((c) => (
                  <TableRow
                    key={c.id}
                    className="group cursor-pointer"
                    onClick={() => setLocation(`/contacts/${c.id}`)}
                  >
                    <TableCell className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-foreground/5 grid place-items-center font-display text-sm shrink-0">
                          {c.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium truncate">{c.name}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {c.company ?? "—"}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()} className="text-sm">
                      {normalizeHandle(c.instagram) ? (
                        <a
                          href={profileUrl(c.instagram)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <Instagram className="h-3.5 w-3.5" />
                          <span>@{normalizeHandle(c.instagram)}</span>
                        </a>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()} className="text-sm">
                      <RevealField type="email" value={c.email} inline />
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      {c.industry ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground border border-border/60">
                          {c.industry}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusPill status={c.status} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {c.lastContactedAt
                        ? format(new Date(c.lastContactedAt), "MMM d, yyyy")
                        : "—"}
                    </TableCell>
                    <TableCell
                      onClick={(e) => e.stopPropagation()}
                      className="text-right"
                    >
                      <div className="flex justify-end items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0"
                          title={
                            normalizeHandle(c.instagram)
                              ? "Copy first DM & open Instagram"
                              : "No Instagram handle on file"
                          }
                          onClick={() => handleDm(c.id, c.instagram, c.name, c.company)}
                          disabled={!normalizeHandle(c.instagram)}
                        >
                          <Instagram className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0"
                          title={unlocked ? "Send email" : "Reveal email to send"}
                          onClick={() => handleEmail(c.id, c.email, c.name, c.company)}
                          disabled={!c.email}
                        >
                          {unlocked ? (
                            <Mail className="h-4 w-4" />
                          ) : (
                            <Lock className="h-3.5 w-3.5" />
                          )}
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                              onClick={() => setLocation(`/contacts/${c.id}`)}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                              Open profile
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() =>
                                setEditTarget({
                                  id: c.id,
                                  name: c.name,
                                  phone: c.phone,
                                  email: c.email,
                                  instagram: (c as any).instagram ?? null,
                                  company: c.company,
                                  notes: c.notes,
                                  status: c.status,
                                  industry: (c as any).industry ?? null,
                                  assignedInternId: (c as any).assignedInternId ?? null,
                                })
                              }
                            >
                              <Pencil className="h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            {isAdmin && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-destructive focus:text-destructive"
                                  onClick={() => setDeleteId(c.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <p className="text-xs text-muted-foreground">
          {data?.length ?? 0} contact{(data?.length ?? 0) === 1 ? "" : "s"}
        </p>
      </div>

      {/* Modals */}
      <ContactFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        mode="create"
      />
      <ContactFormDialog
        open={editTarget !== null}
        onOpenChange={(o) => !o && setEditTarget(null)}
        initial={editTarget ?? undefined}
        mode="edit"
      />
      <AlertDialog
        open={deleteId !== null}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this contact?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the contact and their full activity
              history. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() =>
                deleteId !== null && removeMutation.mutate({ id: deleteId })
              }
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function SortableHead({
  label,
  onClick,
  active,
  icon,
}: {
  label: string;
  onClick: () => void;
  active: boolean;
  icon: React.ReactNode;
}) {
  return (
    <TableHead className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 hover:text-foreground transition-colors ${
          active ? "text-foreground" : ""
        }`}
      >
        {label}
        {icon}
      </button>
    </TableHead>
  );
}
