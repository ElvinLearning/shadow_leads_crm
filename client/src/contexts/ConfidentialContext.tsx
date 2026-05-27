import { createContext, ReactNode, useCallback, useContext, useState } from "react";

type ConfidentialContextValue = {
  unlocked: boolean;
  unlock: () => void;
  lock: () => void;
};

const ConfidentialContext = createContext<ConfidentialContextValue | undefined>(undefined);

export function ConfidentialProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const unlock = useCallback(() => setUnlocked(true), []);
  const lock = useCallback(() => setUnlocked(false), []);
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
