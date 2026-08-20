import { trpc } from "@/lib/trpc";
import {
  announceConfidentialReset,
  CONFIDENTIAL_RESET_EVENT,
  purgeConfidentialContactQueries,
} from "@/lib/confidentialCache";
import { useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type ConfidentialContextValue = {
  unlocked: boolean;
  unlock: (expiresAt: number) => void;
  lock: () => Promise<void>;
};

const ConfidentialContext = createContext<ConfidentialContextValue | undefined>(undefined);

export function ConfidentialProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [unlocked, setUnlocked] = useState(false);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const lockMutation = trpc.auth.lockConfidential.useMutation();

  const unlock = useCallback((nextExpiresAt: number) => {
    setExpiresAt(nextExpiresAt);
    setUnlocked(nextExpiresAt > Date.now());
  }, []);

  const clearClientAccess = useCallback(async () => {
    setUnlocked(false);
    setExpiresAt(null);
    announceConfidentialReset();
    await purgeConfidentialContactQueries(queryClient, true);
  }, [queryClient]);

  const lock = useCallback(async () => {
    await lockMutation.mutateAsync();
    await clearClientAccess();
  }, [clearClientAccess, lockMutation]);

  useEffect(() => {
    if (!unlocked || expiresAt === null) return;
    const timeout = window.setTimeout(
      () => void clearClientAccess(),
      Math.max(0, expiresAt - Date.now()),
    );
    return () => window.clearTimeout(timeout);
  }, [clearClientAccess, expiresAt, unlocked]);

  useEffect(() => {
    const handleExternalReset = () => {
      setUnlocked(false);
      setExpiresAt(null);
    };
    window.addEventListener(CONFIDENTIAL_RESET_EVENT, handleExternalReset);
    return () => window.removeEventListener(CONFIDENTIAL_RESET_EVENT, handleExternalReset);
  }, []);

  return (
    <ConfidentialContext.Provider value={{ unlocked, unlock, lock }}>
      {children}
    </ConfidentialContext.Provider>
  );
}

export function useConfidential() {
  const ctx = useContext(ConfidentialContext);
  if (!ctx) throw new Error("useConfidential must be used within ConfidentialProvider");
  return ctx;
}
