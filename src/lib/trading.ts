export type SessionStatus = 'pre-market' | 'open' | 'power hour' | 'after-hours';
export type AccountMode = 'cash' | 'paper' | 'restricted';
export type Side = 'call' | 'put';
export type TradeBias = 'bullish' | 'bearish' | 'neutral';
export type RiskTag = 'green' | 'yellow' | 'red';

export type WatchlistItem = {
  ticker: string;
  price?: number;
  changePct?: number;
  volume?: string;
  relativeVolume?: number;
  iv?: number;
  atr?: number;
  trend?: 'up' | 'down' | 'flat';
  unusual?: boolean;
  favorite?: boolean;
  note?: string;
};

export type OptionContract = {
  ticker: string;
  expiry: string;
  strike: number;
  side: Side;
  bid: number;
  ask: number;
  last: number;
  openInterest: number;
  volume: number;
  iv: number;
  delta?: number;
  gamma?: number;
  theta?: number;
  vega?: number;
  spreadPct: number;
};

export type OpenPosition = {
  ticker: string;
  contract: string;
  side: Side;
  entry: number;
  current: number;
  quantity: number;
  stop: number;
  target: number;
  minutesInTrade: number;
  conviction: 'A' | 'B' | 'C';
  riskTag: RiskTag;
};

export type JournalEntry = {
  id: string;
  at: string;
  ticker: string;
  contract: string;
  setup: string;
  reasonIn: string;
  reasonOut?: string;
  emotionBefore?: string;
  emotionAfter?: string;
  result: 'green' | 'red' | 'scratch';
  lesson: string;
  ruleStatus: 'followed' | 'broken';
};

export type TradingStats = {
  optionsTrades: number;
  stockTrades: number;
  cryptoTrades: number;
  deposits: number;
  withdrawals: number;
  canceledOrders: number;
  estimatedNetFlow: number;
  estimatedRealizedPnl: number;
  estimatedWinRate: number;
};

export type TradingState = {
  accountMode: AccountMode;
  accountBalance: number;
  dailyPnL: number;
  weeklyPnL: number;
  winRate: number;
  tradesToday: number;
  maxDrawdownToday: number;
  buyingPower: number;
  sessionStatus: SessionStatus;
  dailyLossLimit: number;
  riskPerTrade: number;
  currentDrawdown: number;
  totalExposure: number;
  consecutiveLosses: number;
  marketBias: TradeBias;
};

export type BrokerActivity = {
  date: string;
  action: string;
  details: string;
  amount?: string;
  status?: string;
};

export const tradingStats: TradingStats = {
  optionsTrades: 34,
  stockTrades: 23,
  cryptoTrades: 7,
  deposits: 8,
  withdrawals: 6,
  canceledOrders: 18,
  estimatedNetFlow: 184.94,
  estimatedRealizedPnl: -296.06,
  estimatedWinRate: 59,
};

export const mockTradingState: TradingState = {
  accountMode: 'restricted',
  accountBalance: 200.94,
  dailyPnL: 0,
  weeklyPnL: 0,
  winRate: 0,
  tradesToday: 0,
  maxDrawdownToday: 0,
  buyingPower: 200.94,
  sessionStatus: 'open',
  dailyLossLimit: -50,
  riskPerTrade: 25,
  currentDrawdown: 0,
  totalExposure: 0,
  consecutiveLosses: 0,
  marketBias: 'neutral',
};

export const mockWatchlist: WatchlistItem[] = [
  { ticker: 'SPY', note: 'Wire live price/feed later' },
  { ticker: 'QQQ', note: 'Wire live price/feed later' },
  { ticker: 'TSLA', note: 'Wire live price/feed later' },
  { ticker: 'NVDA', note: 'Wire live price/feed later' },
  { ticker: 'AAPL', note: 'Wire live price/feed later' },
];

export const mockChain: OptionContract[] = [
  { ticker: 'SPY', expiry: '2026-04-10', strike: 521, side: 'call', bid: 2.34, ask: 2.44, last: 2.39, openInterest: 48210, volume: 19240, iv: 12.8, delta: 0.53, gamma: 0.08, theta: -0.14, vega: 0.09, spreadPct: 4.1 },
  { ticker: 'SPY', expiry: '2026-04-10', strike: 521, side: 'put', bid: 1.98, ask: 2.08, last: 2.01, openInterest: 39544, volume: 15332, iv: 12.9, delta: -0.47, gamma: 0.08, theta: -0.13, vega: 0.08, spreadPct: 5.0 },
  { ticker: 'QQQ', expiry: '2026-04-10', strike: 451, side: 'call', bid: 3.12, ask: 3.24, last: 3.18, openInterest: 31544, volume: 14401, iv: 14.9, delta: 0.56, gamma: 0.06, theta: -0.18, vega: 0.11, spreadPct: 3.8 },
  { ticker: 'QQQ', expiry: '2026-04-10', strike: 451, side: 'put', bid: 2.84, ask: 2.96, last: 2.89, openInterest: 28422, volume: 12021, iv: 15.0, delta: -0.44, gamma: 0.06, theta: -0.17, vega: 0.10, spreadPct: 4.2 },
];

export const mockPositions: OpenPosition[] = [
  { ticker: 'SPY', contract: 'SPY 521C 04/10', side: 'call', entry: 2.14, current: 2.39, quantity: 8, stop: 1.88, target: 2.78, minutesInTrade: 18, conviction: 'A', riskTag: 'green' },
  { ticker: 'TSLA', contract: 'TSLA 240P 04/10', side: 'put', entry: 4.20, current: 3.72, quantity: 3, stop: 3.55, target: 4.95, minutesInTrade: 34, conviction: 'B', riskTag: 'yellow' },
];

export const mockJournal: JournalEntry[] = [
  { id: '1', at: '2026-04-10T08:56:00-05:00', ticker: 'SPY', contract: 'SPY 521C 04/10', setup: 'Opening range breakout', reasonIn: 'Strong premarket trend + clean volume', reasonOut: 'Took profit into first resistance', emotionBefore: 'focused', emotionAfter: 'calm', result: 'green', lesson: 'Take partials faster on extended moves', ruleStatus: 'followed' },
  { id: '2', at: '2026-04-09T12:11:00-05:00', ticker: 'NVDA', contract: 'NVDA 125C 04/10', setup: 'Momentum scalp', reasonIn: 'Relative strength vs semis', reasonOut: 'Stopped on failed push', emotionBefore: 'confident', emotionAfter: 'frustrated', result: 'red', lesson: 'Avoid chasing late entries', ruleStatus: 'broken' },
];

export const tradingAlerts = [
  'SPY trend is weak and VIX is rising, bullish calls are higher risk.',
  'This contract spread is too wide for a quick scalp.',
  'You are trading more aggressively than your average winning days.',
  '3 losses in a row, consider stopping.',
  'Theta decay risk is elevated into this expiry.',
];

export const brokerActivity: BrokerActivity[] = [
  { date: '2m', action: 'Sell NFLX $101 Call 4/10', details: '1 contract at $1.11', amount: '$111.00', status: 'closed' },
  { date: '15m', action: 'Sell NFLX $101 Call 4/10', details: 'Canceled', amount: '—', status: 'canceled' },
  { date: '41m', action: 'Buy NFLX $101 Call 4/10', details: '1 contract at $0.94', amount: '$94.00', status: 'closed' },
  { date: '18h ago', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$200.00', status: 'settled' },
  { date: 'Mar 10', action: 'Withdrawal', details: 'Individual -> Adv SafeBalance Banking', amount: '-$63.00', status: 'settled' },
  { date: 'Mar 9', action: 'USO market sell', details: '0.554971 shares at $114.50', amount: '$63.54', status: 'closed' },
  { date: 'Mar 5', action: 'USO market buy', details: '0.269583 shares at $96.45', amount: '$26.00', status: 'closed' },
  { date: 'Mar 5', action: 'Biodesix market sell', details: '1.688048 shares at $15.17', amount: '$25.61', status: 'closed' },
  { date: 'Mar 1', action: 'Biodesix market buy', details: '1.688048 shares at $14.81', amount: '$25.00', status: 'closed' },
  { date: 'Mar 1', action: 'USO market buy', details: '0.285388 shares at $87.60', amount: '$25.00', status: 'closed' },
  { date: 'Mar 1', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$50.00', status: 'settled' },
  { date: 'Aug 1, 2025', action: 'AAPL $215 Call', details: 'Expired worthless', amount: '$0.00', status: 'expired' },
  { date: 'Jul 31, 2025', action: 'Sell AAPL $215 Call 8/1/2025', details: 'Canceled', amount: '—', status: 'canceled' },
  { date: 'Jul 29, 2025', action: 'Deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$240.00', status: 'settled' },
  { date: 'Jul 28, 2025', action: 'Buy AAPL $215 Call 8/1/2025', details: '1 contract at $3.88', amount: '$388.00', status: 'closed' },
  { date: 'Jul 25, 2025', action: 'Sell AAPL $215 Put 7/25/2025', details: '2 contracts at $1.00', amount: '$200.00', status: 'closed' },
  { date: 'Jul 25, 2025', action: 'Buy AMC $3.5 Call 7/25/2025', details: '2 contracts at $0.76', amount: '$152.00', status: 'closed' },
  { date: 'Jul 25, 2025', action: 'AMC $3.5 Call Expiration', details: 'Expired worthless', amount: '$0.00', status: 'expired' },
  { date: 'Jul 24, 2025', action: 'Sell NVDA $172.5 Call 7/25/2025', details: '1 contract at $1.90', amount: '$190.00', status: 'closed' },
  { date: 'Jul 22, 2025', action: 'Buy NVDA $172.5 Call 7/25/2025', details: '1 contract at $1.76', amount: '$176.00', status: 'closed' },
  { date: 'Jul 21, 2025', action: 'Buy AMC $3.5 Call 7/25/2025', details: '3 contracts at $0.15', amount: '$45.00', status: 'closed' },
  { date: 'Jul 21, 2025', action: 'Buy AAPL $215 Call 7/25/2025', details: '1 contract at $1.49', amount: '$149.00', status: 'closed' },
  { date: 'Jul 21, 2025', action: 'Sell AAPL $215 Call 7/25/2025', details: '1 contract at $1.76', amount: '$176.00', status: 'closed' },
  { date: 'Jul 18, 2025', action: 'Buy NVDA $175 Put 7/18/2025', details: '1 contract at $1.55', amount: '$155.00', status: 'closed' },
  { date: 'Jul 18, 2025', action: 'Sell NVDA $175 Put 7/18/2025', details: '1 contract at $1.95', amount: '$195.00', status: 'closed' },
  { date: 'Jul 17, 2025', action: 'Buy AMC $3.5 Call 7/18/2025', details: 'Canceled', amount: '—', status: 'canceled' },
  { date: 'Jul 17, 2025', action: 'Sell NVDA $172.5 Call 7/18/2025', details: '1 contract at $1.50', amount: '$150.00', status: 'closed' },
  { date: 'Jul 16, 2025', action: 'Buy NVDA $172.5 Call 7/18/2025', details: '1 contract at $1.00', amount: '$100.00', status: 'closed' },
  { date: 'Jul 16, 2025', action: 'Withdrawal', details: 'Individual -> Adv SafeBalance Banking', amount: '-$50.00', status: 'settled' },
  { date: 'Jul 15, 2025', action: 'Sell AAPL $212.5 Call 7/18/2025', details: 'Canceled', amount: '—', status: 'canceled' },
  { date: 'Jul 14, 2025', action: 'Buy AAPL $212.5 Call 7/18/2025', details: '1 contract at $1.60', amount: '$160.00', status: 'closed' },
  { date: 'Jul 11, 2025', action: 'Sell AMD $144 Call 7/11/2025', details: '1 contract at $0.76', amount: '$76.00', status: 'closed' },
  { date: 'Jul 11, 2025', action: 'Buy AMD $144 Call 7/11/2025', details: '1 contract at $0.70', amount: '$70.00', status: 'closed' },
  { date: 'Jul 11, 2025', action: 'Sell AMC $3.5 Call 7/18/2025', details: '10 contracts at $0.06', amount: '$60.00', status: 'closed' },
  { date: 'Jul 10, 2025', action: 'Buy AMC $3.5 Call 7/18/2025', details: '10 contracts at $0.03', amount: '$30.00', status: 'closed' },
  { date: 'Jul 10, 2025', action: 'Sell NVDA $165 Call 7/11/2025', details: '1 contract at $0.48', amount: '$48.00', status: 'closed' },
  { date: 'Jul 10, 2025', action: 'Sell NVDA $162.5 Put 7/11/2025', details: '1 contract at $1.49', amount: '$149.00', status: 'closed' },
  { date: 'Jul 10, 2025', action: 'Buy NVDA $165 Call 7/11/2025', details: '1 contract at $0.64', amount: '$64.00', status: 'closed' },
  { date: 'Jul 9, 2025', action: 'Buy NVDA $162.5 Put 7/11/2025', details: '1 contract at $1.26', amount: '$126.00', status: 'closed' },
  { date: 'Jul 9, 2025', action: 'Palantir Technologies market buy', details: '0.01152 shares at $140.57', amount: '$1.62', status: 'closed' },
  { date: 'Jul 9, 2025', action: 'BitMine Immersion Technologies market sell', details: '1 share at $60.02', amount: '$60.02', status: 'closed' },
  { date: 'Jul 9, 2025', action: 'BitMine Immersion Technologies market buy', details: '1 share at $60.07', amount: '$60.07', status: 'closed' },
  { date: 'Jul 8, 2025', action: 'Sell NVDA $160 Call 7/11/2025', details: '1 contract at $1.70', amount: '$170.00', status: 'closed' },
  { date: 'Jul 8, 2025', action: 'Buy NVDA $160 Call 7/11/2025', details: '1 contract at $1.56', amount: '$156.00', status: 'closed' },
  { date: 'Jul 7, 2025', action: 'BTC market sell', details: '0.00000968 Bitcoin at $110,296.59', amount: '$1.06', status: 'closed' },
  { date: 'Jul 7, 2025', action: 'Energys Group Limited market sell', details: '3 shares at $2.30', amount: '$6.90', status: 'closed' },
  { date: 'Jul 7, 2025', action: 'Energys Group Limited market buy', details: '3 shares at $2.12', amount: '$6.36', status: 'closed' },
  { date: 'Jul 7, 2025', action: 'Sell NVDA $160 Call 7/11/2025', details: '1 contract at $2.01', amount: '$201.00', status: 'closed' },
  { date: 'Jul 7, 2025', action: 'Buy NVDA $160 Call 7/11/2025', details: '1 contract at $1.83', amount: '$183.00', status: 'closed' },
  { date: 'Jul 3, 2025', action: 'Buy NVDA $162.5 Call 7/3/2025', details: '5 contracts at $0.12', amount: '$60.00', status: 'expired' },
  { date: 'Jul 3, 2025', action: 'NVDA $162.5 Call Expiration', details: 'Expired worthless', amount: '$0.00', status: 'expired' },
  { date: 'Jul 1, 2025', action: 'Deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$250.00', status: 'settled' },
  { date: 'Jul 1, 2025', action: 'BTC market sell', details: '0.00001832 Bitcoin at $106,361.09', amount: '$1.94', status: 'closed' },
  { date: 'Jun 30, 2025', action: 'BTC market buy', details: '0.0000092 Bitcoin at $108,587.54', amount: '$1.00', status: 'closed' },
  { date: 'Jun 29, 2025', action: 'BTC market buy', details: '0.00000912 Bitcoin at $109,565.50', amount: '$1.00', status: 'closed' },
  { date: 'Jun 29, 2025', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$250.00', status: 'settled' },
  { date: 'Apr 1, 2025', action: 'Withdrawal', details: 'Individual -> Adv SafeBalance Banking', amount: '-$67.00', status: 'settled' },
  { date: 'Mar 31, 2025', action: 'Sell SURG $2.5 Call 4/17/2025', details: '4 contracts at $0.11', amount: '$44.00', status: 'closed' },
  { date: 'Mar 26, 2025', action: 'Buy SURG $2.5 Call 4/17/2025', details: '2 contracts at $0.30', amount: '$60.00', status: 'closed' },
  { date: 'Mar 26, 2025', action: 'Buy SURG $2.5 Call 4/17/2025', details: '2 contracts at $0.35', amount: '$70.00', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Sell SPY $572 Put 3/25/2025', details: '1 contract at $0.02', amount: '$2.00', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Sell SPY $573 Put 3/25/2025', details: '1 contract at $0.06', amount: '$6.00', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Tenon Medical market sell', details: '6 shares at $4.57', amount: '$27.41', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Tenon Medical market buy', details: '5 shares at $4.65', amount: '$23.25', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Tenon Medical market sell', details: '13 shares at $3.87', amount: '$50.32', status: 'closed' },
  { date: 'Mar 25, 2025', action: 'Tenon Medical market buy', details: '14 shares at $3.41', amount: '$47.74', status: 'closed' },
  { date: 'Mar 24, 2025', action: 'Buy SPY $573 Put 3/25/2025', details: '1 contract at $2.88', amount: '$288.00', status: 'closed' },
  { date: 'Mar 24, 2025', action: 'Buy SPY $572 Put 3/25/2025', details: '1 contract at $2.69', amount: '$269.00', status: 'closed' },
  { date: 'Mar 21, 2025', action: 'Sell NVDA $117 Put 3/21/2025', details: '2 contracts at $1.69', amount: '$338.00', status: 'closed' },
  { date: 'Mar 21, 2025', action: 'Buy NVDA $117 Put 3/21/2025', details: '2 contracts at $1.62', amount: '$324.00', status: 'closed' },
  { date: 'Mar 21, 2025', action: 'Sell NVDA $119 Put 3/21/2025', details: '1 contract at $2.61', amount: '$261.00', status: 'closed' },
  { date: 'Mar 20, 2025', action: 'Buy NVDA $119 Put 3/21/2025', details: '1 contract at $1.92', amount: '$192.00', status: 'closed' },
  { date: 'Mar 19, 2025', action: 'Sell NVDA $116 Put 3/21/2025', details: '1 contract at $1.90', amount: '$190.00', status: 'closed' },
  { date: 'Mar 19, 2025', action: 'Buy NVDA $116 Put 3/21/2025', details: '1 contract at $2.69', amount: '$269.00', status: 'closed' },
  { date: 'Mar 19, 2025', action: 'Sell AAPL $215 Put 3/21/2025', details: '1 contract at $2.70', amount: '$270.00', status: 'closed' },
  { date: 'Mar 19, 2025', action: 'Buy AAPL $215 Put 3/21/2025', details: '1 contract at $2.68', amount: '$268.00', status: 'closed' },
  { date: 'Mar 18, 2025', action: 'Deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$700.00', status: 'settled' },
  { date: 'Mar 18, 2025', action: 'Sell SPY $560 Put 3/18/2025', details: '1 contract at $1.85', amount: '$185.00', status: 'closed' },
  { date: 'Mar 18, 2025', action: 'Buy SPY $560 Put 3/18/2025', details: '1 contract at $1.84', amount: '$184.00', status: 'closed' },
  { date: 'Mar 18, 2025', action: 'Sell TSLA $130 Put 3/21/2025', details: '10 contracts at $0.04', amount: '$40.00', status: 'closed' },
  { date: 'Mar 18, 2025', action: 'Buy TSLA $130 Put 3/21/2025', details: '10 contracts at $0.05', amount: '$50.00', status: 'closed' },
  { date: 'Mar 17, 2025', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$700.00', status: 'settled' },
  { date: 'Nov 5, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$100.00', status: 'expired' },
  { date: 'Oct 31, 2024', action: 'Interest', details: 'Individual', amount: '+$0.18', status: 'settled' },
  { date: 'Oct 17, 2024', action: 'Withdrawal', details: 'Individual -> Adv SafeBalance Banking', amount: '-$90.00', status: 'settled' },
  { date: 'Sep 30, 2024', action: 'Interest', details: 'Individual', amount: '+$0.36', status: 'settled' },
  { date: 'Sep 30, 2024', action: 'Withdrawal', details: 'Individual -> Adv SafeBalance Banking', amount: '-$300.00', status: 'settled' },
  { date: 'Sep 30, 2024', action: 'Gold deposit boost payout', details: 'Individual', amount: '+$0.04', status: 'settled' },
  { date: 'Sep 22, 2024', action: 'Robinhood Gold', details: 'Subscription', amount: '-$5.00', status: 'settled' },
  { date: 'Sep 19, 2024', action: 'MercadoLibre market sell', details: '0.18679 shares at $2,116.15', amount: '$395.28', status: 'closed' },
  { date: 'Sep 12, 2024', action: 'Dividend from Microsoft', details: 'Individual', amount: '+$0.10', status: 'settled' },
  { date: 'Sep 12, 2024', action: 'MercadoLibre market buy', details: '0.096137 shares at $2,123.00', amount: '$204.10', status: 'closed' },
  { date: 'Sep 11, 2024', action: 'Palo Alto Networks market sell', details: '0.59081 shares at $344.01', amount: '$203.24', status: 'closed' },
  { date: 'Aug 31, 2024', action: 'Gold deposit boost payout', details: 'Individual', amount: '+$0.13', status: 'settled' },
  { date: 'Aug 30, 2024', action: 'Interest', details: 'Individual', amount: '+$0.02', status: 'settled' },
  { date: 'Aug 29, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$5.00', status: 'settled' },
  { date: 'Aug 27, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$5.00', status: 'expired' },
  { date: 'Aug 23, 2024', action: 'Robinhood Gold', details: 'Subscription', amount: '-$5.00', status: 'settled' },
  { date: 'Aug 16, 2024', action: 'Palo Alto Networks market buy', details: '0.29976 shares at $333.60', amount: '$100.00', status: 'closed' },
  { date: 'Aug 16, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$100.00', status: 'settled' },
  { date: 'Aug 16, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$100.00', status: 'expired' },
  { date: 'Aug 15, 2024', action: 'MercadoLibre market buy', details: '0.06461 shares at $1,965.63', amount: '$127.00', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'NextEra Energy market sell', details: '1.005988 shares at $77.37', amount: '$77.83', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'Palo Alto Networks market buy', details: '0.22645 shares at $344.44', amount: '$78.00', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'Palo Alto Networks market buy', details: '0.0646 shares at $340.51', amount: '$22.00', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'Coca-Cola market sell', details: '1.008983 shares at $68.62', amount: '$69.24', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'Microsoft market sell', details: '0.139874 shares at $419.25', amount: '$58.64', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'MercadoLibre market buy', details: '0.026043 shares at $1,920.00', amount: '$50.00', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'NextEra Energy market buy', details: '1.005988 shares at $77.54', amount: '$78.00', status: 'closed' },
  { date: 'Aug 15, 2024', action: 'Instant deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$150.00', status: 'settled' },
  { date: 'Aug 7, 2024', action: 'Microsoft limit buy', details: '0.085085 shares at $397.60', amount: '$33.83', status: 'closed' },
  { date: 'Aug 7, 2024', action: 'Coca-Cola limit buy', details: '0.248283 shares at $68.47', amount: '$17.00', status: 'closed' },
  { date: 'Aug 7, 2024', action: 'NVIDIA limit sell', details: '0.17454 shares at $98.93', amount: '$17.27', status: 'closed' },
  { date: 'Aug 7, 2024', action: 'Tesla limit sell', details: '0.09002 shares at $191.23', amount: '$17.21', status: 'closed' },
  { date: 'Aug 4, 2024', action: 'Microsoft market buy', details: '0.041086 shares at $389.33', amount: '$16.00', status: 'closed' },
  { date: 'Aug 4, 2024', action: 'DOGE market sell', details: '159.90 Dogecoin at $0.10045', amount: '$16.06', status: 'closed' },
  { date: 'Aug 4, 2024', action: 'Lucid Group market sell', details: '5.78871 shares at $2.81', amount: '$16.27', status: 'closed' },
  { date: 'Jul 31, 2024', action: 'Gold deposit boost payout', details: 'Individual', amount: '+$0.02', status: 'settled' },
  { date: 'Jul 31, 2024', action: 'Deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$100.00', status: 'settled' },
  { date: 'Jul 30, 2024', action: 'Deposit', details: 'Adv SafeBalance Banking -> Individual', amount: '+$30.00', status: 'settled' },
  { date: 'Jul 25, 2024', action: 'DOGE market buy', details: '1.58 Dogecoin at $0.1249', amount: '$0.20', status: 'closed' },
  { date: 'Jul 25, 2024', action: 'DOGE market buy', details: '158.32 Dogecoin at $0.12505', amount: '$19.80', status: 'closed' },
  { date: 'Jul 25, 2024', action: 'Coca-Cola market buy', details: '0.30111 shares at $66.42', amount: '$20.00', status: 'closed' },
  { date: 'Jul 25, 2024', action: 'Lucid Group market buy', details: '5.78871 shares at $3.46', amount: '$20.00', status: 'closed' },
  { date: 'Jul 25, 2024', action: 'NVIDIA market buy', details: '0.17454 shares at $114.59', amount: '$20.00', status: 'closed' },
  { date: 'Jul 25, 2024', action: 'Tesla market buy', details: '0.09002 shares at $222.16', amount: '$20.00', status: 'closed' },
  { date: 'Jul 24, 2024', action: 'Coca-Cola market buy', details: '0.45959 shares at $65.28', amount: '$30.00', status: 'closed' },
  { date: 'Jul 24, 2024', action: 'Bonus stock', details: 'Individual', amount: '+$5.83', status: 'settled' },
];
