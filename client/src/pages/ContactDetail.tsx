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
  Copy,
  Instagram,
  Lock,
  Mail,
  MessageSquareText,
  Pencil,
  Phone,
  PlusCircle,
  Send,
  Sparkles,
  StickyNote,
  Trash2,
} from "lucide-react";
import { ConfidentialGate } from "@/components/ConfidentialGate";
import {
  dmUrl,
  emailSubject,
  firstDm,
  followUpDm,
  normalizeHandle,
  Offer,
  OFFER_LABEL,
  profileUrl,
} from "@/lib/outreach";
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
  const [offer, setOffer] = useState<Offer>("website");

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

  const handle = normalizeHandle(c.instagram);
  const igDm = dmUrl(c.instagram);
  const igProfile = profileUrl(c.instagram);

  const copyDm = async (kind: "first" | "follow") => {
    const msg =
      kind === "first"
        ? firstDm(offer, { name: c.name, company: c.company })
        : followUpDm(offer, { name: c.name, company: c.company });
    try {
      await navigator.clipboard.writeText(msg);
      toast.success(
        `${kind === "first" ? "First" : "Follow-up"} DM copied — paste it in the chat`,
      );
    } catch {
      toast.error("Couldn't copy. Long-press to copy manually.");
    }
  };

  const handleDm = async () => {
    if (!igDm) {
      toast.error("No Instagram handle on file");
      return;
    }
    // Instagram can't pre-fill DM text, so copy the message for pasting.
    await copyDm("first");
    logMutation.mutate({
      contactId: c.id,
      type: "dm",
      detail: `Opened Instagram DM (${OFFER_LABEL[offer]}). First message copied to clipboard.`,
    });
    window.open(igDm, "_blank", "noopener,noreferrer");
  };

  const handleEmail = () => {
    if (!unlocked) {
      setGateOpen(true);
      return;
    }
    if (!c.email) {
      toast.error("No email on file");
      return;
    }
    const subject = encodeURIComponent(emailSubject(offer, c.company));
    const body = encodeURIComponent(firstDm(offer, { name: c.name, company: c.company }));
    logMutation.mutate({
      contactId: c.id,
      type: "email",
      detail: `Outbound email opened (${OFFER_LABEL[offer]}).`,
    });
    window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
  };

  const initial: ContactFormValue = {
    id: c.id,
    name: c.name,
    phone: c.phone,
    email: c.email,
    instagram: c.instagram,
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
                icon={<Instagram className="h-4 w-4" />}
                label="Instagram"
                value={
                  handle && igProfile ? (
                    <a
                      href={igProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:underline underline-offset-2"
                    >
                      @{handle}
                    </a>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )
                }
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
                icon={<Phone className="h-4 w-4" />}
                label="Phone (optional)"
                value={<RevealField type="phone" value={c.phone} />}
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

              {/* Outreach: pick the offer, then DM or email with the matching script */}
              <div className="pt-2 space-y-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-medium mb-1.5">
                    Pitch
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(["website", "aiAcademy"] as Offer[]).map((o) => (
                      <Button
                        key={o}
                        type="button"
                        size="sm"
                        variant={offer === o ? "default" : "outline"}
                        className="h-9 text-xs"
                        onClick={() => setOffer(o)}
                      >
                        {OFFER_LABEL[o]}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    className="h-10"
                    onClick={handleDm}
                    disabled={!igDm}
                    title={igDm ? "Copy first DM & open Instagram" : "No Instagram handle on file"}
                  >
                    <Instagram className="h-4 w-4" />
                    DM
                  </Button>
                  <Button
                    variant="outline"
                    className="h-10"
                    onClick={handleEmail}
                    disabled={!c.email}
                    title={
                      !c.email ? "No email on file" : unlocked ? "Email now" : "Reveal to email"
                    }
                  >
                    {unlocked ? (
                      <Mail className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                    Email
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => copyDm("first")}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    First DM
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs"
                    onClick={() => copyDm("follow")}
                  >
                    <Send className="h-3.5 w-3.5" />
                    Follow-up
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Instagram can't pre-fill messages — “DM” copies the first
                  script to your clipboard and opens the chat so you can paste it.
                </p>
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
                DMs, emails, notes, and stage changes — in order.
              </p>
            </CardHeader>
            <CardContent>
              {activity.length === 0 ? (
                <div className="rounded-lg border border-dashed py-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    No activity yet. Send a DM, send an email, or save a note.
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
    case "dm":
      return <Instagram className="h-3 w-3" />;
    case "email":
      return <Mail className="h-3 w-3" />;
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
    case "dm":
      return "Instagram DM";
    case "email":
      return "Email";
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
    case "dm":
      return "text-fuchsia-600";
    case "email":
      return "text-indigo-600";
    case "note":
      return "text-amber-600";
    case "status_change":
      return "text-foreground";
    default:
      return "text-foreground";
  }
}
