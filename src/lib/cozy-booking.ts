export const COZY_BOOKING_CONFIG = {
  barberName: "Marcus Cole",
  shopTagline: "Precision cuts, zero compromises",
  phone: "(555) 234-5678",
  address: "412 Main St, Suite B, Brooklyn NY",
  yearsExperience: 12,
  stripePaymentLink: process.env.STRIPE_PAYMENT_LINK || "https://buy.stripe.com/your-link-here",
};

export const COZY_SERVICES = [
  { name: "Classic Cut", price: 35, duration: "30 min" },
  { name: "Fade", price: 40, duration: "40 min" },
  { name: "Cut + Beard", price: 55, duration: "50 min" },
  { name: "Beard Sculpt", price: 25, duration: "20 min" },
  { name: "Kid's Cut", price: 25, duration: "25 min" },
  { name: "The Works", price: 75, duration: "60 min" },
] as const;

export const COZY_AVAILABILITY: Record<number, string[]> = {
  0: [],
  1: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
  2: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM"],
  3: [],
  4: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM"],
  5: ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
  6: ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"],
};
