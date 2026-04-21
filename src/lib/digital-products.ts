export type DigitalProductTask = {
  id: string;
  week: 1 | 2 | 3 | 4;
  title: string;
  details: string;
  priority: "high" | "medium" | "low";
};

export const productTiers = [
  {
    name: "Basic",
    price: "$29",
    subtitle: "Fast entry offer for solo barbers and broke beginners",
    includes: [
      "50 Canva templates",
      "Caption bank",
      "Hashtag bank",
      "Book now graphics",
    ],
  },
  {
    name: "Pro",
    price: "$79",
    subtitle: "Best first serious offer for shops that want more than graphics",
    includes: [
      "Everything in Basic",
      "DM scripts",
      "Booking follow-up messages",
      "Google Business Profile checklist",
      "Posting calendar",
    ],
  },
  {
    name: "Full Kit",
    price: "$149",
    subtitle: "Chair-Fill Kit bundle for owners who want the whole system",
    includes: [
      "Everything in Pro",
      "Google Sheets lead tracker",
      "Automation guide",
      "Landing page copy",
      "10 reel scripts",
      "Client reactivation campaign",
    ],
  },
];

export const productStack = [
  {
    name: "Barbershop Canva Ad Kit",
    price: "$19 to $49",
    bullets: [
      "30 Instagram post templates",
      "20 story templates",
      "10 reel cover templates",
      "10 promo flyers",
      "10 book now graphics",
      "Caption + hashtag bank",
    ],
  },
  {
    name: "Booking Follow-Up Script Kit",
    price: "$19 to $39",
    bullets: [
      "DM reply scripts",
      "No-show follow-up messages",
      "Inactive client reactivation messages",
      "New client welcome messages",
      "Review request messages",
      "Missed-call response scripts",
    ],
  },
  {
    name: "Barbershop Booking Funnel Kit",
    price: "$49 to $97",
    bullets: [
      "Canva landing page mockup",
      "Website section copy",
      "Instagram bio templates",
      "Google Business Profile checklist",
      "Booking flow checklist",
      "Client intake form template",
    ],
  },
  {
    name: "Chair-Fill Kit",
    price: "$97 to $197",
    bullets: [
      "Template bundle",
      "Captions + scripts",
      "Booking flow checklist",
      "Simple CRM sheet",
      "Automation diagram",
      "Onboarding form + posting calendar",
    ],
  },
];

export const platformPlan = [
  {
    platform: "Gumroad",
    why: "Fastest clean checkout and digital delivery for a first product.",
    move: "Launch here first and use as primary checkout.",
  },
  {
    platform: "Payhip",
    why: "Good backup storefront with simple product delivery and upsells.",
    move: "Mirror the core offer here after Gumroad is live.",
  },
  {
    platform: "Etsy",
    why: "Built-in search demand, but more competition and listing work.",
    move: "Use for discovery after product art and mockups are polished.",
  },
  {
    platform: "Stan Store",
    why: "Useful if you push traffic from IG/TikTok link-in-bio.",
    move: "Use later if content starts pulling profile visits.",
  },
];

export const tonightChecklist = [
  "Canva folder created",
  "4 Canva subfolders created",
  "Choose Chair-Fill Kit Basic as the only product to build first",
  "Make first 25 assets only",
  "Write 10 captions and 10 CTA lines",
  "Create Gumroad product at $19",
  "Make 4 product preview images",
  "Post 1 Reel or TikTok",
  "Post 1 IG story",
  "DM 20 barbers",
];

export const makeIdeasFor = [
  "Haircut special flyer",
  "Kids cuts promo",
  "Back-to-school haircut ad",
  "Book now this week graphic",
  "New barber announcement",
  "Same-day availability story",
  "Before and after style promo",
  "Premium shop branding flyer",
  "Client review quote post",
  "Limited slots left story",
];

export const contentAngles = [
  "3 Canva promo mistakes barbers make",
  "Before/after: weak flyer vs clean booking flyer",
  "How to make your barber page look more premium in 10 minutes",
  "3 post ideas that help barbers get more bookings",
  "Why most barbers post but do not sell",
  "What to put on a haircut promo flyer",
  "Best IG story CTA for a barber running a sale",
  "How to turn profile views into appointments",
];

export const launchTimeline: DigitalProductTask[] = [
  {
    id: "dp-week1-product-scope",
    week: 1,
    title: "Lock the first offer",
    details: "Start with the Chair-Fill Kit and define Basic, Pro, and Full tiers before making extras.",
    priority: "high",
  },
  {
    id: "dp-week1-template-build",
    week: 1,
    title: "Build the Canva asset base",
    details: "Create the first 50 templates, story graphics, reel covers, and book-now creatives.",
    priority: "high",
  },
  {
    id: "dp-week1-script-pack",
    week: 1,
    title: "Write the messaging pack",
    details: "Finish DM replies, no-show follow-ups, reactivation, review asks, and missed-call scripts.",
    priority: "high",
  },
  {
    id: "dp-week2-storefront",
    week: 2,
    title: "Launch Gumroad storefront",
    details: "Set up product page, pricing tiers, thumbnail images, FAQ, delivery links, and thank-you message.",
    priority: "high",
  },
  {
    id: "dp-week2-mockups",
    week: 2,
    title: "Make product mockups",
    details: "Create cover art and carousel previews showing what buyers get in each tier.",
    priority: "medium",
  },
  {
    id: "dp-week2-landing-copy",
    week: 2,
    title: "Write simple sales copy",
    details: "Headline, who it is for, what is included, why it helps bookings, and what to do next.",
    priority: "medium",
  },
  {
    id: "dp-week3-content-engine",
    week: 3,
    title: "Start daily content",
    details: "Post short-form content to TikTok, IG Reels, Pinterest, and stories using template demos and booking tips.",
    priority: "high",
  },
  {
    id: "dp-week3-cold-dm",
    week: 3,
    title: "Start warm cold outreach",
    details: "DM barbers with a simple pitch and link to the product instead of offering full custom service.",
    priority: "high",
  },
  {
    id: "dp-week4-marketplace-expand",
    week: 4,
    title: "Mirror to Payhip and Etsy",
    details: "Take the winning offer and list it on Payhip, then prepare Etsy titles, tags, and mockups.",
    priority: "medium",
  },
  {
    id: "dp-week4-review-and-upgrade",
    week: 4,
    title: "Improve from buyer feedback",
    details: "Use questions, refunds, and sales data to tighten the kit and add the next product version.",
    priority: "medium",
  },
];

export const readyPosts = [
  {
    name: "Haircut Special",
    graphicText: [
      "HAIRCUT SPECIAL",
      "Fresh fades. Sharp lineups.",
      "Clean look for the week.",
      "BOOK TODAY",
      "@barbershopname",
    ],
    caption: "Need a fresh cut this week? Tap in before slots fill up. Clean fades, sharp lineups, and a premium experience from start to finish. DM or book now.",
    style: "Dark premium layout, black-and-white haircut image, white text, red CTA button.",
  },
  {
    name: "Limited Slots This Week",
    graphicText: [
      "LIMITED SLOTS THIS WEEK",
      "Fresh fades. Sharp lineups.",
      "Book before the weekend rush.",
      "BOOK TODAY",
      "@barbershopname",
    ],
    caption: "Appointments are filling up fast this week. Secure your spot now so you are not stuck looking rough when the weekend hits.",
    style: "Same premium layout as Haircut Special. Keep the dark grayscale image and strong top headline.",
  },
  {
    name: "Same-Day Appointments",
    graphicText: [
      "SAME-DAY APPOINTMENTS",
      "Need a cut today?",
      "Check availability before spots go.",
      "BOOK NOW",
      "@barbershopname",
    ],
    caption: "Last-minute cut? Check availability and lock in your spot today before the schedule fills up.",
    style: "Same premium layout, urgent headline, clean white text, red CTA button.",
  },
  {
    name: "Fresh Fade Promo",
    graphicText: [
      "FRESH FADE PROMO",
      "Clean blends. Sharp finish.",
      "Step out looking crisp.",
      "BOOK TODAY",
      "@barbershopname",
    ],
    caption: "A fresh fade can change the whole week. Book your spot and leave the chair looking crispy.",
    style: "Use a different but similar premium fade image. Keep layout identical.",
  },
  {
    name: "Premium Barber Experience",
    graphicText: [
      "PREMIUM BARBER EXPERIENCE",
      "More than a haircut.",
      "Clean service from start to finish.",
      "BOOK NOW",
      "@barbershopname",
    ],
    caption: "It is not just about the cut. It is the service, the detail, the atmosphere, and the confidence you leave with. Book your next appointment today.",
    style: "Luxury version of the same system. Use the cleanest image and slightly more breathing room.",
  },
  {
    name: "New Barber Available",
    graphicText: [
      "NEW BARBER AVAILABLE",
      "Fresh talent. Fresh chair.",
      "Now accepting appointments.",
      "BOOK TODAY",
      "@barbershopname",
    ],
    caption: "We have a new barber available and ready to get you right. Perfect time to book if you have been looking for a new go-to.",
    style: "Keep premium styling, but use a fresh-chair or new-talent feel in the image.",
  },
  {
    name: "Back to School Cuts",
    graphicText: [
      "BACK TO SCHOOL CUTS",
      "Start the school year fresh.",
      "Book before slots fill up.",
      "BOOK NOW",
      "@barbershopname",
    ],
    caption: "First day fit is not complete without the cut. Back-to-school appointments are open, but they will not last long. Book early.",
    style: "Still premium, but slightly more energetic and youthful.",
  },
];

export const playbookSteps = [
  "Pick one niche only: barbershops.",
  "Build one winning bundle first, not ten random products.",
  "Launch on Gumroad first for speed.",
  "Use content to demonstrate the templates, not just talk about them.",
  "Drive traffic with IG, TikTok, Pinterest, and direct DMs.",
  "Reduce support with FAQ, tutorial videos, and clean download instructions.",
  "After first sales, clone the system to salons, braiders, nail techs, and med spas.",
];
