// Market data service - fetches live prices from CORS-accessible public APIs

export interface MarketQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  trend: 'up' | 'down';
}

export interface MarketDataResult {
  xauusd: MarketQuote | null;
  nasdaq: MarketQuote | null;
  error?: string;
}

// Fetch XAUUSD (Gold/USD) price from metals-api via exchangerate.host or similar free endpoint
// Using the free metals price API from metals-api.com alternative: fawazahmed0 currency API
async function fetchXAUUSD(): Promise<{ price: number; change: number; changePercent: number }> {
  // Use fawazahmed0's free currency/metals API (CORS-friendly, no key needed)
  // XAU is gold in troy ounces priced in USD
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yy2 = yesterday.getFullYear();
  const mm2 = String(yesterday.getMonth() + 1).padStart(2, '0');
  const dd2 = String(yesterday.getDate()).padStart(2, '0');
  const yesterdayStr = `${yy2}-${mm2}-${dd2}`;

  // Primary: fawazahmed0 CDN API
  const todayUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${todayStr}/v1/currencies/xau.json`;
  const yesterdayUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${yesterdayStr}/v1/currencies/xau.json`;

  const [todayRes, yesterdayRes] = await Promise.all([
    fetch(todayUrl),
    fetch(yesterdayUrl),
  ]);

  if (!todayRes.ok) throw new Error('Failed to fetch XAU today price');
  if (!yesterdayRes.ok) throw new Error('Failed to fetch XAU yesterday price');

  const todayData = await todayRes.json();
  const yesterdayData = await yesterdayRes.json();

  // The API returns XAU per 1 unit of currency, so xau.usd = how many USD per 1 XAU
  const todayPrice: number = todayData.xau?.usd ?? 0;
  const yesterdayPrice: number = yesterdayData.xau?.usd ?? 0;

  if (!todayPrice) throw new Error('Invalid XAU price data');

  const change = todayPrice - yesterdayPrice;
  const changePercent = yesterdayPrice > 0 ? (change / yesterdayPrice) * 100 : 0;

  return { price: todayPrice, change, changePercent };
}

// Fetch NASDAQ Composite index price using Yahoo Finance unofficial API (CORS-friendly via allorigins proxy)
async function fetchNASDAQ(): Promise<{ price: number; change: number; changePercent: number }> {
  // Use Yahoo Finance v8 chart API via allorigins CORS proxy
  const symbol = '%5EIXIC'; // ^IXIC = NASDAQ Composite
  const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1d&range=2d`;

  // Try direct first (sometimes works), then fallback to allorigins proxy
  let data: any = null;

  try {
    const res = await fetch(yahooUrl, {
      headers: { 'Accept': 'application/json' },
    });
    if (res.ok) {
      data = await res.json();
    }
  } catch {
    // Direct failed, try proxy
  }

  if (!data) {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(yahooUrl)}`;
    const proxyRes = await fetch(proxyUrl);
    if (!proxyRes.ok) throw new Error('Failed to fetch NASDAQ data');
    const proxyData = await proxyRes.json();
    data = JSON.parse(proxyData.contents);
  }

  const result = data?.chart?.result?.[0];
  if (!result) throw new Error('Invalid NASDAQ data structure');

  const meta = result.meta;
  const currentPrice: number = meta.regularMarketPrice ?? meta.previousClose ?? 0;
  const previousClose: number = meta.chartPreviousClose ?? meta.previousClose ?? 0;

  if (!currentPrice) throw new Error('Invalid NASDAQ price');

  const change = currentPrice - previousClose;
  const changePercent = previousClose > 0 ? (change / previousClose) * 100 : 0;

  return { price: currentPrice, change, changePercent };
}

export async function fetchMarketData(): Promise<MarketDataResult> {
  const results: MarketDataResult = {
    xauusd: null,
    nasdaq: null,
  };

  const [xauResult, nasdaqResult] = await Promise.allSettled([
    fetchXAUUSD(),
    fetchNASDAQ(),
  ]);

  if (xauResult.status === 'fulfilled') {
    const { price, change, changePercent } = xauResult.value;
    results.xauusd = {
      symbol: 'XAUUSD',
      price,
      change,
      changePercent,
      trend: change >= 0 ? 'up' : 'down',
    };
  }

  if (nasdaqResult.status === 'fulfilled') {
    const { price, change, changePercent } = nasdaqResult.value;
    results.nasdaq = {
      symbol: 'NASDAQ',
      price,
      change,
      changePercent,
      trend: change >= 0 ? 'up' : 'down',
    };
  }

  if (!results.xauusd && !results.nasdaq) {
    results.error = 'Unable to fetch market data. Please try again later.';
  }

  return results;
}
