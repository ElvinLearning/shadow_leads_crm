import { Button } from "@/components/ui/button";
import { useConfidential } from "@/contexts/ConfidentialContext";
import { Eye, EyeOff } from "lucide-react";
import { ReactNode, useState } from "react";
import { ConfidentialGate } from "./ConfidentialGate";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, actions }: Props) {
  const { unlocked, lock } = useConfidential();
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b bg-background/60 backdrop-blur supports-[backdrop-filter]:backdrop-blur sticky top-0 z-30">
      <div className="px-6 lg:px-10 py-6 flex items-end justify-between gap-6 flex-wrap">
        <div className="space-y-1.5">
          {eyebrow ? (
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-medium">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-balance">
            {title}
          </h1>
          {description ? (
            <p className="text-sm text-muted-foreground max-w-2xl">{description}</p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {unlocked ? (
            <Button variant="outline" size="sm" onClick={() => void lock()}>
              <EyeOff className="h-4 w-4" />
              Hide confidential
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
              <Eye className="h-4 w-4" />
              Reveal confidential
            </Button>
          )}
          {actions}
        </div>
      </div>
      <ConfidentialGate open={open} onOpenChange={setOpen} />
    </div>
  );
}
