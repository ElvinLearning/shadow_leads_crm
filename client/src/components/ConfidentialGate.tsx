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
import { useConfidential } from "@/contexts/ConfidentialContext";
import { trpc } from "@/lib/trpc";
import { Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ConfidentialGate({ open, onOpenChange }: Props) {
  const { unlock } = useConfidential();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const verify = trpc.auth.unlockConfidential.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        unlock();
        setPassword("");
        setError(null);
        onOpenChange(false);
        toast.success("Confidential view unlocked", {
          description: "Phone numbers and emails are now visible for this session.",
          icon: <ShieldCheck className="h-4 w-4" />,
        });
      } else {
        setError("Incorrect password. Please try again.");
      }
    },
    onError: () => setError("Could not verify password. Please try again."),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError("Please enter the access code.");
      return;
    }
    setError(null);
    verify.mutate({ password });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto h-12 w-12 rounded-full bg-accent/15 grid place-items-center mb-1">
            <Lock className="h-5 w-5 text-accent-foreground" />
          </div>
          <DialogTitle className="font-display text-2xl text-center font-medium">
            Confidential Information
          </DialogTitle>
          <DialogDescription className="text-center">
            Enter the access code to reveal phone numbers and email addresses.
            Your unlock applies for this session only.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="confidential-code">Access code</Label>
            <Input
              id="confidential-code"
              type="password"
              autoFocus
              autoComplete="off"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="••••••••"
              className="h-11"
            />
            {error ? (
              <p className="text-xs text-destructive">{error}</p>
            ) : (
              <p className="text-xs text-muted-foreground">
                Codes are case sensitive.
              </p>
            )}
          </div>
          <DialogFooter className="sm:justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={verify.isPending}>
              {verify.isPending ? "Verifying…" : "Unlock"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
