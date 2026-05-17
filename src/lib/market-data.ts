const PAPER_BASE = process.env.ALPACA_BASE_URL || "https://paper-api.alpaca.markets";
const DATA_BASE = process.env.ALPACA_DATA_BASE_URL || "https://data.alpaca.markets";
const KEY = process.env.ALPACA_KEY_ID;
const SECRET = process.env.ALPACA_SECRET_KEY;

function authHeaders() {
  if (!KEY || !SECRET) throw new Error("Missing Alpaca env vars");
  return {
    "APCA-API-KEY-ID": KEY,
    "APCA-API-SECRET-KEY": SECRET,
  };
}

async function jsonFetch(url: string) {
  const res = await fetch(url, { headers: authHeaders(), cache: "no-store" });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

export async function getAlpacaAccount() {
  return jsonFetch(`${PAPER_BASE}/v2/account`);
}

export async function getStockQuote(symbol: string) {
  return jsonFetch(`${DATA_BASE}/v2/stocks/${symbol}/quotes/latest`);
}

export async function getOptionsSnapshot(symbol: string) {
  return jsonFetch(`${DATA_BASE}/v1beta1/options/snapshots/${encodeURIComponent(symbol)}`);
}

export async function getOptionsQuotes(symbols: string[]) {
  return jsonFetch(`${DATA_BASE}/v1beta1/options/quotes/latest?symbols=${encodeURIComponent(symbols.join(","))}&feed=indicative`);
}
