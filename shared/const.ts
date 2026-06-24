export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
export const AXIOS_TIMEOUT_MS = 30_000;
export const UNAUTHED_ERR_MSG = 'Please login (10001)';
export const NOT_ADMIN_ERR_MSG = 'You do not have required permission (10002)';

export const INDUSTRIES = [
  "Medicine / Healthcare",
  "Dental",
  "Legal / Law",
  "Real Estate",
  "Fitness / Wellness",
  "Education",
  "Finance",
  "Retail / E-commerce",
  "Restaurant / Food",
  "Other",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const INTERN_LANGUAGES = [
  "English",
  "Spanish",
  "Telugu",
  "Hindi",
  "Mandarin",
  "French",
  "Arabic",
  "Portuguese",
  "Tagalog",
  "Vietnamese",
  "Korean",
  "Other",
] as const;
