"use client";

import { useMemo, useState } from "react";
import { COZY_AVAILABILITY } from "@/lib/cozy-booking";

export default function CozyBookingFormExtras() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const slots = useMemo(() => {
    if (!date) return [] as string[];
    const dow = new Date(`${date}T12:00:00`).getDay();
    return COZY_AVAILABILITY[dow] || [];
  }, [date]);

  const dayLabel = useMemo(() => {
    if (!date) return "";
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }, [date]);

  return (
    <>
      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Date</label>
        <input
          required
          type="date"
          className="input"
          min={new Date().toISOString().slice(0, 10)}
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setTime("");
          }}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-widest text-zinc-400">Available Time</label>
        <select
          required
          className="input"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          disabled={!date || slots.length === 0}
        >
          <option value="">{date ? (slots.length ? "Select a time" : "Closed on this day") : "Select a date first"}</option>
          {slots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </div>

      <input type="hidden" name="dayLabel" value={dayLabel} />
      <input type="hidden" name="timeLabel" value={time} />

      {dayLabel && time ? (
        <div className="rounded-xl border border-amber-300/20 bg-amber-500/10 p-3 text-sm text-amber-100">
          Selected: <strong>{dayLabel}</strong> at <strong>{time}</strong>
        </div>
      ) : null}
    </>
  );
}
