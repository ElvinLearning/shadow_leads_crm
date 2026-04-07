"use client";

import { createWeeklyReview } from "@/actions/tracker";
import { useEffect, useState, useTransition } from "react";

const STORAGE_KEY = "cozy-collab-update-draft-v1";

export default function CollabUpdateForm() {
  const [pending, startTransition] = useTransition();
  const [weekOf, setWeekOf] = useState("");
  const [owner, setOwner] = useState("");
  const [wins, setWins] = useState("");
  const [blockers, setBlockers] = useState("");
  const [nextFocus, setNextFocus] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      setWeekOf(d.weekOf || "");
      setOwner(d.owner || "");
      setWins(d.wins || "");
      setBlockers(d.blockers || "");
      setNextFocus(d.nextFocus || "");
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ weekOf, owner, wins, blockers, nextFocus }),
      );
    } catch {}
  }, [weekOf, owner, wins, blockers, nextFocus]);

  return (
    <form
      className="rounded-2xl border border-white/10 bg-black/20 space-y-3 p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData();
        fd.set("weekOf", weekOf);
        fd.set("wins", owner ? `[${owner}] ${wins}` : wins);
        fd.set("blockers", blockers);
        fd.set("nextFocus", nextFocus);

        startTransition(async () => {
          await createWeeklyReview(fd);
          setWeekOf("");
          setOwner("");
          setWins("");
          setBlockers("");
          setNextFocus("");
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {}
        });
      }}
    >
      <h2 className="text-lg font-semibold">Today’s Update (Meeting Notes)</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        <input className="input" name="weekOf" type="date" value={weekOf} onChange={(e) => setWeekOf(e.target.value)} />
        <input className="input" name="owner" placeholder="Owner (Kayson / Partner)" value={owner} onChange={(e) => setOwner(e.target.value)} />
      </div>
      <textarea className="input" name="wins" rows={3} placeholder="Today’s updates / meeting notes" required value={wins} onChange={(e) => setWins(e.target.value)} />
      <textarea className="input" name="blockers" rows={3} placeholder="Blockers / risks" value={blockers} onChange={(e) => setBlockers(e.target.value)} />
      <textarea className="input" name="nextFocus" rows={3} placeholder="Next actions + due date" required value={nextFocus} onChange={(e) => setNextFocus(e.target.value)} />
      <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving..." : "Save Today’s Notes"}</button>
      <p className="text-xs text-zinc-500">Draft auto-saves locally so refreshes won’t wipe your note.</p>
    </form>
  );
}
