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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useConfidential } from "@/contexts/ConfidentialContext";
import { trpc } from "@/lib/trpc";
import { format, formatDistanceToNow } from "date-fns";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MessageSquareText,
  Pencil,
  Phone,
  PlusCircle,
  Sparkles,
  StickyNote,
  Trash2,
} from "lucide-react";
import { ConfidentialGate } from "@/components/ConfidentialGate";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation, useRoute } from "wouter";

export default function ContactDetail() {
  return (
    <DashboardLayout>
      <ContactDetailInner />
    </DashboardLayout>
  );
}

function ContactDetailInner() {
  const [, params] = useRoute<{ id: string }>("/contacts/:id");
  const [, setLocation] = useLocation();
  const id = Number(params?.id);
  const { unlocked } = useConfidential();
  const utils = trpc.useUtils();

  const { data, isLoading } = trpc.contacts.byId.useQuery(
    { id },
    { enabled: Number.isFinite(id) && id > 0 },
  );

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [note, setNote] = useState("");

  const updateMutation = trpc.contacts.update.useMutation({
    onSuccess: () => {
      toast.success("Contact updated");
      utils.contacts.byId.invalidate();
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
    },
  });

  const logMutation = trpc.contacts.logActivity.useMutation({
    onSuccess: () => {
      utils.contacts.byId.invalidate();
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
    },
  });

  const removeMutation = trpc.contacts.delete.useMutation({
    onSuccess: () => {
      toast.success("Contact deleted");
      setLocation("/contacts");
    },
  });

  if (isLoading) {
    return (
      <div className="px-6 lg:px-10 py-10 text-muted-foreground">Loading…</div>
    );
  }
  if (!data) {
    return (
      <div className="px-6 lg:px-10 py-10">
        <p className="font-display text-2xl">Contact not found.</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => setLocation("/contacts")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to contacts
        </Button>
      </div>
    );
  }

  const c = data.contact;
  const activity = data.activity;

  const handleCall = () => {
    if (!unlocked) {
      setGateOpen(true);
      return;
    }
    if (!c.phone) {
      toast.error("No phone number on file");
      return;
    }
    logMutation.mutate({ contactId: c.id, type: "call", detail: "Outbound call initiated." });
    window.location.href = `tel:${c.phone.replace(/\s+/g, "")}`;
  };

  const handleText = () => {
    if (!unlocked) {
      setGateOpen(true);
      return;
    }
    if (!c.phone) {
      toast.error("No phone number on file");
      return;
    }
    const body = encodeURIComponent(
      `Hi ${c.name.split(" ")[0]}, this is a quick note from our team. Do you have a moment to chat?`,
    );
    logMutation.mutate({ contactId: c.id, type: "text", detail: "Outbound SMS opened." });
    window.location.href = `sms:${c.phone.replace(/\s+/g, "")}?body=${body}`;
  };

  const initial: ContactFormValue = {
    id: c.id,
    name: c.name,
    phone: c.phone,
    email: c.email,
    company: c.company,
    notes: c.notes,
    status: c.status,
  };

  return (
    <div className="bg-grain min-h-[calc(100dvh)]">
      <PageHeader
        eyebrow="Profile"
        title={c.name}
        description={c.company ?? "Independent contact"}
        actions={
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setLocation("/contacts")}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button size="sm" variant="outline" onClick={() => setEditOpen(true)}>
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setDeleteOpen(true)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </>
        }
      />

      <div className="px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile + actions */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-border/70 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-br from-foreground/5 to-transparent p-6 border-b">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-foreground text-background grid place-items-center font-display text-xl">
                  {c.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-display text-2xl font-medium tracking-tight">
                    {c.name}
                  </p>
                  <div className="mt-1.5">
                    <StatusPill status={c.status} />
                  </div>
                </div>
              </div>
            </div>
            <CardContent className="p-6 space-y-4">
              <DetailRow
                icon={<Phone className="h-4 w-4" />}
                label="Phone"
                value={<RevealField type="phone" value={c.phone} />}
              />
              <DetailRow
                icon={<Mail className="h-4 w-4" />}
                label="Email"
                value={<RevealField type="email" value={c.email} />}
              />
              <DetailRow
                icon={<Building2 className="h-4 w-4" />}
                label="Company"
                value={
                  <span className={c.company ? "" : "text-muted-foreground"}>
                    {c.company ?? "—"}
                  </span>
                }
              />
              <DetailRow
                icon={<Clock className="h-4 w-4" />}
                label="Last contacted"
                value={
                  c.lastContactedAt ? (
                    <span title={format(new Date(c.lastContactedAt), "PPpp")}>
                      {formatDistanceToNow(new Date(c.lastContactedAt), {
                        addSuffix: true,
                      })}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">Never</span>
                  )
                }
              />

              <div className="pt-2 grid grid-cols-2 gap-2">
                <Button
                  className="h-10"
                  onClick={handleCall}
                  disabled={!c.phone}
                  title={
                    !c.phone
                      ? "No phone on file"
                      : unlocked
                        ? "Call now"
                        : "Reveal to call"
                  }
                >
                  {unlocked ? (
                    <Phone className="h-4 w-4" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                  Call
                </Button>
                <Button
                  variant="outline"
                  className="h-10"
                  onClick={handleText}
                  disabled={!c.phone}
                >
                  <MessageSquareText className="h-4 w-4" />
                  Text
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Status quick switch */}
          <Card className="border-border/70 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="font-display text-lg font-medium tracking-tight">
                Pipeline stage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select
                value={c.status}
                onValueChange={(v) =>
                  updateMutation.mutate({
                    id: c.id,
                    status: v as ContactStatus,
                  })
                }
              >
                <SelectTrigger className="h-10 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ALL_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Stages: New, Contacted, Follow-Up, Closed.
              </p>
            </CardContent>
          </Card>

          {/* Notes */}
          {c.notes ? (
            <Card className="border-border/70 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-lg font-medium tracking-tight flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {c.notes}
                </p>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Activity log */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/70 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-xl font-medium tracking-tight">
                Add a note
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What did you learn? Next steps?"
                rows={3}
              />
              <div className="flex justify-end">
                <Button
                  size="sm"
                  onClick={() => {
                    if (!note.trim()) return;
                    logMutation.mutate(
                      {
                        contactId: c.id,
                        type: "note",
                        detail: note.trim(),
                      },
                      { onSuccess: () => setNote("") },
                    );
                  }}
                  disabled={!note.trim() || logMutation.isPending}
                >
                  <PlusCircle className="h-4 w-4" />
                  Save note
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-xl font-medium tracking-tight">
                Activity log
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Calls, texts, notes, and stage changes — in order.
              </p>
            </CardHeader>
            <CardContent>
              {activity.length === 0 ? (
                <div className="rounded-lg border border-dashed py-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    No activity yet. Make a call, send a text, or save a note.
                  </p>
                </div>
              ) : (
                <ol className="relative border-l border-border/70 pl-6 space-y-5">
                  {activity.map((a) => (
                    <li key={a.id} className="relative">
                      <span
                        className={`absolute -left-[33px] top-0.5 h-6 w-6 rounded-full grid place-items-center bg-background border ${dotColor(a.type)}`}
                      >
                        {iconForType(a.type)}
                      </span>
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm font-medium">
                          {labelForType(a.type)}
                        </p>
                        <span
                          className="text-xs text-muted-foreground"
                          title={format(new Date(a.createdAt), "PPpp")}
                        >
                          {formatDistanceToNow(new Date(a.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                      {a.detail ? (
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed whitespace-pre-wrap">
                          {a.detail}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfidentialGate open={gateOpen} onOpenChange={setGateOpen} />
      <ContactFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        initial={initial}
        mode="edit"
      />
      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this contact?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes {c.name} and their activity history.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => removeMutation.mutate({ id: c.id })}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-8 w-8 rounded-md bg-foreground/5 grid place-items-center text-foreground/70 shrink-0">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium">
          {label}
        </p>
        <div className="text-sm mt-1 break-words">{value}</div>
      </div>
    </div>
  );
}

function iconForType(t: string) {
  switch (t) {
    case "call":
      return <Phone className="h-3 w-3" />;
    case "text":
      return <MessageSquareText className="h-3 w-3" />;
    case "note":
      return <StickyNote className="h-3 w-3" />;
    case "status_change":
      return <CheckCircle2 className="h-3 w-3" />;
    default:
      return <Sparkles className="h-3 w-3" />;
  }
}

function labelForType(t: string) {
  switch (t) {
    case "call":
      return "Call";
    case "text":
      return "Text message";
    case "note":
      return "Note";
    case "status_change":
      return "Status changed";
    case "created":
      return "Contact created";
    default:
      return t;
  }
}

function dotColor(t: string) {
  switch (t) {
    case "call":
      return "text-emerald-600";
    case "text":
      return "text-sky-600";
    case "note":
      return "text-amber-600";
    case "status_change":
      return "text-foreground";
    default:
      return "text-foreground";
  }
}
