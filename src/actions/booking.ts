"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function clean(v: FormDataEntryValue | null) {
  return String(v ?? "").trim();
}

function isValidEmail(email?: string | null) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function createCozyBooking(formData: FormData) {
  const name = clean(formData.get("name"));
  const phone = clean(formData.get("phone"));
  const email = clean(formData.get("email")) || null;
  const service = clean(formData.get("service"));
  const dayLabel = clean(formData.get("dayLabel"));
  const timeLabel = clean(formData.get("timeLabel"));

  if (!name || !phone || !service || !dayLabel || !timeLabel) return;
  if (email && !isValidEmail(email)) return;

  const booking = await prisma.booking.create({
    data: { name, phone, email, service, dayLabel, timeLabel, source: "cozy-booking" },
    select: { id: true },
  });

  const webhook = process.env.N8N_BOOKING_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, dayLabel, timeLabel, bookingId: booking.id }),
      });
    } catch {}
  }

  revalidatePath("/cozy-boss/bookings");
  redirect(`/cozy-booking/confirmed?id=${booking.id}`);
}

export async function updateBookingStatus(formData: FormData) {
  const id = clean(formData.get("id"));
  const status = clean(formData.get("status"));
  if (!id || !status) return;

  await prisma.booking.update({ where: { id }, data: { status } });
  revalidatePath("/cozy-boss/bookings");
}
