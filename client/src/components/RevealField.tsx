import { Button } from "@/components/ui/button";
import { useConfidential } from "@/contexts/ConfidentialContext";
import { maskEmail, maskPhone } from "@/lib/mask";
import { Lock } from "lucide-react";
import { useState } from "react";
import { ConfidentialGate } from "./ConfidentialGate";

type Props = {
  type: "phone" | "email";
  value?: string | null;
  className?: string;
  inline?: boolean;
};

export function RevealField({ type, value, className, inline }: Props) {
  const { unlocked } = useConfidential();
  const [open, setOpen] = useState(false);

  if (!value) {
    return <span className={`text-muted-foreground ${className ?? ""}`}>—</span>;
  }

  if (unlocked) {
    return (
      <span className={`tabular-nums ${className ?? ""}`} data-revealed="true">
        {value}
      </span>
    );
  }

  const masked = type === "phone" ? maskPhone(value) : maskEmail(value);

  if (inline) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`group inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors tabular-nums ${className ?? ""}`}
        title="Reveal confidential"
      >
        <Lock className="h-3 w-3 opacity-60 group-hover:opacity-100" />
        <span>{masked}</span>
        <ConfidentialGate open={open} onOpenChange={setOpen} />
      </button>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <span className="tabular-nums text-muted-foreground">{masked}</span>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-7 px-2 text-xs"
      >
        <Lock className="h-3 w-3" />
        Reveal
      </Button>
      <ConfidentialGate open={open} onOpenChange={setOpen} />
    </span>
  );
}
