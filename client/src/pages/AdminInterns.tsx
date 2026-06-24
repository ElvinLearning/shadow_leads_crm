import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { INDUSTRIES, INTERN_LANGUAGES } from "@shared/const";
import { Check, Globe, Plus, RotateCcw, UserCheck, UserX } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function AdminInterns() {
  return (
    <DashboardLayout>
      <InternsInner />
    </DashboardLayout>
  );
}

type NewInternForm = {
  name: string;
  email: string;
  tempPassword: string;
  assignedIndustries: string[];
  languages: string[];
};

const emptyForm: NewInternForm = {
  name: "",
  email: "",
  tempPassword: "",
  assignedIndustries: [],
  languages: [],
};

function InternsInner() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [createOpen, setCreateOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<{ id: number; name: string } | null>(null);
  const [resetPassword, setResetPassword] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  if (user && (user as any).isIntern) {
    setLocation("/");
    return null;
  }

  const { data: interns = [], isLoading } = trpc.interns.list.useQuery();
  const utils = trpc.useUtils();

  const toggleActive = trpc.interns.update.useMutation({
    onSuccess: () => utils.interns.list.invalidate(),
  });

  const resetPw = trpc.interns.resetPassword.useMutation({
    onSuccess: () => {
      toast.success("Password reset — intern will be prompted to change it on next login.");
      setResetTarget(null);
      setResetPassword("");
      utils.interns.list.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const copyCredentials = (email: string, password: string, id: number) => {
    navigator.clipboard.writeText(`Email: ${email}\nPassword: ${password}`).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="bg-grain min-h-[calc(100dvh)]">
      <PageHeader
        eyebrow="Admin"
        title="Interns"
        description="Manage your outreach team. Each intern is scoped to their assigned industry leads and languages."
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Add intern
          </Button>
        }
      />

      <div className="px-6 lg:px-10 py-8">
        {isLoading ? (
          <div className="text-sm text-muted-foreground">Loading…</div>
        ) : interns.length === 0 ? (
          <div className="rounded-lg border border-dashed py-16 text-center">
            <p className="font-display text-lg">No interns yet.</p>
            <p className="text-sm text-muted-foreground mt-1">
              Add your first intern to get started.
            </p>
            <Button size="sm" className="mt-4" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Add intern
            </Button>
          </div>
        ) : (
          <div className="grid gap-4">
            {interns.map((intern) => (
              <Card key={intern.id} className={`border-border/70 shadow-sm ${!intern.isActive ? "opacity-60" : ""}`}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="space-y-2 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium text-base">{intern.name}</p>
                        {intern.mustChangePassword && (
                          <Badge variant="outline" className="text-amber-600 border-amber-300 bg-amber-50 text-[10px]">
                            Must change password
                          </Badge>
                        )}
                        {!intern.isActive && (
                          <Badge variant="outline" className="text-muted-foreground text-[10px]">
                            Inactive
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{intern.email}</p>

                      {intern.assignedIndustries.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {intern.assignedIndustries.map((ind) => (
                            <Badge key={ind} variant="secondary" className="text-xs">
                              {ind}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {intern.languages.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Globe className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                          <span className="text-xs text-muted-foreground">
                            {intern.languages.join(", ")}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 flex-wrap shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setResetTarget({ id: intern.id, name: intern.name });
                          setResetPassword("");
                        }}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset password
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          toggleActive.mutate({
                            id: intern.id,
                            isActive: !intern.isActive,
                          })
                        }
                      >
                        {intern.isActive ? (
                          <>
                            <UserX className="h-3.5 w-3.5" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <UserCheck className="h-3.5 w-3.5" />
                            Reactivate
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <CreateInternDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreated={(email, pass, id) => {
          copyCredentials(email, pass, id);
          toast.success(
            `Intern created! Credentials copied to clipboard — share them with ${email.split("@")[0]}.`,
          );
        }}
      />

      {/* Reset password dialog */}
      <Dialog open={!!resetTarget} onOpenChange={() => setResetTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-xl font-medium">Reset password</DialogTitle>
            <DialogDescription>
              Set a new temporary password for {resetTarget?.name}. They'll be required to change it
              on next login.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label>New temporary password</Label>
            <Input
              type="text"
              value={resetPassword}
              onChange={(e) => setResetPassword(e.target.value)}
              placeholder="min. 6 characters"
              className="h-10"
            />
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setResetTarget(null)}>
              Cancel
            </Button>
            <Button
              disabled={resetPassword.length < 6 || resetPw.isPending}
              onClick={() => {
                if (!resetTarget) return;
                resetPw.mutate({ id: resetTarget.id, tempPassword: resetPassword });
              }}
            >
              {resetPw.isPending ? "Resetting…" : "Reset"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ToggleChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs border transition-colors ${
        selected
          ? "bg-foreground text-background border-foreground"
          : "bg-transparent text-foreground border-border hover:border-foreground/40"
      }`}
    >
      {selected && <Check className="h-3 w-3" />}
      {label}
    </button>
  );
}

function CreateInternDialog({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreated: (email: string, pass: string, id: number) => void;
}) {
  const utils = trpc.useUtils();
  const [form, setForm] = useState<NewInternForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof NewInternForm, string>>>({});

  const create = trpc.interns.create.useMutation({
    onSuccess: (data) => {
      utils.interns.list.invalidate();
      onCreated(form.email, form.tempPassword, data.id);
      onOpenChange(false);
      setForm(emptyForm);
      setErrors({});
    },
    onError: (err) => {
      toast.error(err.message || "Failed to create intern");
    },
  });

  const toggle = (field: "assignedIndustries" | "languages", value: string) => {
    setForm((prev) => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof NewInternForm, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    if (form.tempPassword.length < 6) newErrors.tempPassword = "Password must be at least 6 characters.";
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    create.mutate({
      name: form.name.trim(),
      email: form.email.trim(),
      tempPassword: form.tempPassword,
      assignedIndustries: form.assignedIndustries as (typeof INDUSTRIES)[number][],
      languages: form.languages,
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) { setForm(emptyForm); setErrors({}); }
        onOpenChange(v);
      }}
    >
      <DialogContent className="sm:max-w-lg max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-medium tracking-tight">
            Add intern
          </DialogTitle>
          <DialogDescription>
            Create an intern account. They'll use the email + temporary password to log in and will be
            prompted to set a new password immediately.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <Label>
              Full name <span className="text-destructive">*</span>
            </Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Aditi Kotha"
              className="h-10"
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="intern@example.com"
              className="h-10"
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <Label>
              Temporary password <span className="text-destructive">*</span>
            </Label>
            <Input
              type="text"
              value={form.tempPassword}
              onChange={(e) => setForm({ ...form, tempPassword: e.target.value })}
              placeholder="min. 6 characters"
              className="h-10"
            />
            <p className="text-xs text-muted-foreground">
              Share this with the intern — they'll change it on first login.
            </p>
            {errors.tempPassword && (
              <p className="text-xs text-destructive">{errors.tempPassword}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Assigned industries</Label>
            <p className="text-xs text-muted-foreground">
              This intern will only see leads tagged with these industries.
            </p>
            <div className="flex flex-wrap gap-2">
              {INDUSTRIES.map((ind) => (
                <ToggleChip
                  key={ind}
                  label={ind}
                  selected={form.assignedIndustries.includes(ind)}
                  onClick={() => toggle("assignedIndustries", ind)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Languages spoken</Label>
            <div className="flex flex-wrap gap-2">
              {INTERN_LANGUAGES.map((lang) => (
                <ToggleChip
                  key={lang}
                  label={lang}
                  selected={form.languages.includes(lang)}
                  onClick={() => toggle("languages", lang)}
                />
              ))}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={create.isPending}>
              {create.isPending ? "Creating…" : "Create intern"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
