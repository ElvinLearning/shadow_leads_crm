"use client";

declare global {
  interface Window {
    lifeosExportBackup?: (filenamePrefix?: string) => boolean;
  }
}

const SCHEMA_KEY = "lifeos_schema_version";
const SCHEMA_VERSION = "2";
const ONE_TIME_BACKUP_KEY = "lifeos_backup_once_v2";

const MIGRATIONS: Array<{ oldKey: string; newKey: string }> = [
  { oldKey: "cozy-collab-update-draft-v1", newKey: "lifeos.v2.collab.update.draft" },
];

function canUseStorage() {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

export function exportLocalStorageBackup(filenamePrefix = "lifeos-localStorage-backup") {
  if (!canUseStorage()) return false;
  const dump = {
    origin: window.location.origin,
    path: window.location.pathname,
    ts: new Date().toISOString(),
    localStorage: Object.fromEntries(Object.entries(window.localStorage)),
  };

  const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${filenamePrefix}-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  return true;
}

export function runStorageMigration() {
  if (!canUseStorage()) return { migrated: false, reason: "no-storage" as const };

  const current = window.localStorage.getItem(SCHEMA_KEY) || "1";
  if (current === SCHEMA_VERSION) {
    window.lifeosExportBackup = exportLocalStorageBackup;
    return { migrated: false, reason: "up-to-date" as const };
  }

  try {
    if (!window.localStorage.getItem(ONE_TIME_BACKUP_KEY)) {
      const snapshotKey = `lifeos_backup_${Date.now()}`;
      window.localStorage.setItem(
        snapshotKey,
        JSON.stringify(Object.fromEntries(Object.entries(window.localStorage))),
      );
      window.localStorage.setItem(ONE_TIME_BACKUP_KEY, snapshotKey);
    }

    MIGRATIONS.forEach(({ oldKey, newKey }) => {
      const oldVal = window.localStorage.getItem(oldKey);
      const newVal = window.localStorage.getItem(newKey);
      if (oldVal && !newVal) {
        window.localStorage.setItem(newKey, oldVal);
      }
    });

    window.localStorage.setItem(SCHEMA_KEY, SCHEMA_VERSION);
    window.lifeosExportBackup = exportLocalStorageBackup;
    return { migrated: true, reason: "migrated" as const };
  } catch {
    return { migrated: false, reason: "error" as const };
  }
}

export function readWithFallback(newKey: string, oldKeys: string[] = []) {
  if (!canUseStorage()) return null;
  const val = window.localStorage.getItem(newKey);
  if (val !== null) return val;
  for (const k of oldKeys) {
    const v = window.localStorage.getItem(k);
    if (v !== null) return v;
  }
  return null;
}

export function writeDual(newKey: string, value: string, oldKeys: string[] = []) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(newKey, value);
  oldKeys.forEach((k) => window.localStorage.setItem(k, value));
}

export function removeDual(newKey: string, oldKeys: string[] = []) {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(newKey);
  oldKeys.forEach((k) => window.localStorage.removeItem(k));
}
