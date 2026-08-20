import { ALL_STATUSES, ContactStatus } from "@/components/StatusPill";
import { Button } from "@/components/ui/button";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { normalizeHandle } from "@/lib/outreach";
import { CONFIDENTIAL_RESET_EVENT } from "@/lib/confidentialCache";
import { useConfidential } from "@/contexts/ConfidentialContext";
import { INDUSTRIES } from "@shared/const";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export type ContactFormValue = {
  id?: number;
  name: string;
  phone?: string | null;
  email?: string | null;
  instagram?: string | null;
  company?: string | null;
  notes?: string | null;
  status: ContactStatus;
  industry?: string | null;
  assignedInternId?: number | null;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: ContactFormValue;
  mode: "create" | "edit";
};

const empty: ContactFormValue = {
  name: "",
  phone: "",
  email: "",
  instagram: "",
  company: "",
  notes: "",
  status: "New",
  industry: null,
  assignedInternId: null,
};

export function ContactFormDialog({ open, onOpenChange, initial, mode }: Props) {
  const utils = trpc.useUtils();
  const { user } = useAuth();
  const { unlocked } = useConfidential();
  const isAdmin = (user as any)?.role === "admin";
  const [form, setForm] = useState<ContactFormValue>(empty);
  const { data: interns = [] } = trpc.interns.list.useQuery(undefined, {
    enabled: isAdmin,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValue, string>>>({});

  useEffect(() => {
    if (open) {
      setForm(initial ?? empty);
      setErrors({});
    }
  }, [open, initial]);

  useEffect(() => {
    if (mode === "edit" && !unlocked) {
      setForm((current) => ({ ...current, phone: null, email: null }));
    }
  }, [mode, unlocked]);

  useEffect(() => {
    const clearEditState = () => {
      if (mode !== "edit") return;
      setForm((current) => ({ ...current, phone: null, email: null }));
      onOpenChange(false);
    };
    window.addEventListener(CONFIDENTIAL_RESET_EVENT, clearEditState);
    return () => window.removeEventListener(CONFIDENTIAL_RESET_EVENT, clearEditState);
  }, [mode, onOpenChange]);

  const create = trpc.contacts.create.useMutation({
    onSuccess: () => {
      toast.success("Contact added");
      utils.contacts.list.invalidate();
      utils.stats.overview.invalidate();
      onOpenChange(false);
    },
  });

  const update = trpc.contacts.update.useMutation({
    onSuccess: () => {
      toast.success("Contact updated");
      utils.contacts.list.invalidate();
      utils.contacts.byId.invalidate();
      utils.stats.overview.invalidate();
      onOpenChange(false);
    },
  });

  const submitting = create.isPending || update.isPending;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof ContactFormValue, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (form.email && form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email.";
    }
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      phone: form.phone?.trim() || null,
      email: form.email?.trim() || null,
      instagram: normalizeHandle(form.instagram) || null,
      company: form.company?.trim() || null,
      notes: form.notes?.trim() || null,
      status: form.status,
      industry: form.industry || null,
      assignedInternId: form.assignedInternId || null,
    };

    if (mode === "create") {
      create.mutate(payload);
    } else if (form.id) {
      update.mutate({ id: form.id, ...payload });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-medium tracking-tight">
            {mode === "create" ? "New contact" : "Edit contact"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a new lead to your roster."
              : "Update profile details and pipeline status."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <Field
              label="Name"
              required
              error={errors.name}
              input={
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="h-10"
                />
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Instagram"
                input={
                  <Input
                    value={form.instagram ?? ""}
                    onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                    placeholder="@handle or profile URL"
                    className="h-10"
                  />
                }
              />
              <Field
                label="Email"
                error={errors.email}
                input={
                  <Input
                    type="email"
                    value={form.email ?? ""}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="h-10"
                  />
                }
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Company"
                input={
                  <Input
                    value={form.company ?? ""}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Acme Co."
                    className="h-10"
                  />
                }
              />
              <Field
                label="Phone (optional)"
                input={
                  <Input
                    value={form.phone ?? ""}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 555 123 4567"
                    className="h-10"
                  />
                }
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                label="Status"
                input={
                  <Select
                    value={form.status}
                    onValueChange={(v) => setForm({ ...form, status: v as ContactStatus })}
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
                }
              />
            </div>
            {isAdmin && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field
                  label="Industry"
                  input={
                    <Select
                      value={form.industry ?? "__none__"}
                      onValueChange={(v) =>
                        setForm({ ...form, industry: v === "__none__" ? null : v })
                      }
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__none__">— None —</SelectItem>
                        {INDUSTRIES.map((ind) => (
                          <SelectItem key={ind} value={ind}>
                            {ind}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  }
                />
                <Field
                  label="Assign to intern"
                  input={
                    <Select
                      value={form.assignedInternId?.toString() ?? "__none__"}
                      onValueChange={(v) =>
                        setForm({
                          ...form,
                          assignedInternId: v === "__none__" ? null : Number(v),
                        })
                      }
                    >
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Unassigned" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="__none__">— Unassigned —</SelectItem>
                        {interns
                          .filter((i) => i.isActive)
                          .map((i) => (
                            <SelectItem key={i.id} value={i.id.toString()}>
                              {i.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  }
                />
              </div>
            )}
            <Field
              label="Notes"
              input={
                <Textarea
                  value={form.notes ?? ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Context, preferences, or next steps…"
                  rows={4}
                />
              }
            />
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting
                ? mode === "create"
                  ? "Adding…"
                  : "Saving…"
                : mode === "create"
                  ? "Add contact"
                  : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  required,
  error,
  input,
}: {
  label: string;
  required?: boolean;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {input}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
