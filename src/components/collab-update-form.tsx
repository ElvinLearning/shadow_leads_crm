"use client";

import { createWeeklyReview } from "@/actions/tracker";
import { useEffect, useState, useTransition } from "react";
import { readWithFallback, removeDual, writeDual } from "@/lib/storage-safe";

const STORAGE_KEY = "lifeos.v2.collab.update.draft";
const OLD_KEYS = ["cozy-collab-update-draft-v1"];

export default function CollabUpdateForm() {
  const [pending, startTransition] = useTransition();
  const initialDraft = (() => {
    try {
      const raw = readWithFallback(STORAGE_KEY, OLD_KEYS);
      if (!raw) return { weekOf: "", owner: "", notes: "" };
      const d = JSON.parse(raw);
      return {
        weekOf: d.weekOf || "",
        owner: d.owner || "",
        notes: d.notes || d.wins || "",
      };
    } catch {
      return { weekOf: "", owner: "", notes: "" };
    }
  })();

  const [weekOf, setWeekOf] = useState(initialDraft.weekOf);
  const [owner, setOwner] = useState(initialDraft.owner);
  const [notes, setNotes] = useState(initialDraft.notes);

  useEffect(() => {
    try {
      writeDual(
        STORAGE_KEY,
        JSON.stringify({ weekOf, owner, notes }),
        OLD_KEYS,
      );
    } catch {}
  }, [weekOf, owner, notes]);

  return (
    <form
      className="rounded-2xl border border-white/10 bg-black/20 space-y-3 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData();
        fd.set("weekOf", weekOf);
        fd.set("wins", owner ? `[${owner}] ${notes}` : notes);
        fd.set("blockers", "");
        fd.set("nextFocus", "meeting notes logged");

        startTransition(async () => {
          await createWeeklyReview(fd);
          setWeekOf("");
          setOwner("");
          setNotes("");
          try {
            removeDual(STORAGE_KEY, OLD_KEYS);
          } catch {}
        });
      }}
    >
      <h2 className="text-lg font-semibold">Today’s Update (Meeting Notes)</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        <input className="input" name="weekOf" type="date" value={weekOf} onChange={(e) => setWeekOf(e.target.value)} />
        <input className="input" name="owner" placeholder="Owner (Kayson / Partner)" value={owner} onChange={(e) => setOwner(e.target.value)} />
      </div>
      <textarea className="input" name="notes" rows={5} placeholder="Meeting notes" required value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving..." : "Save Today’s Notes"}</button>
      <p className="text-xs text-zinc-500">Draft auto-saves locally so refreshes won’t wipe your note.</p>
    </form>
  );
}
