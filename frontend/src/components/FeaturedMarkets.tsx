import { TrendingUp, TrendingDown, RefreshCw, AlertCircle } from 'lucide-react';
import { useMarketPrices } from '../hooks/useMarketPrices';
import type { MarketQuote } from '../services/marketDataService';

// ── Mini sparkline chart (SVG) ──────────────────────────────────────────────
function MiniChart({ trend }: { trend: 'up' | 'down' }) {
  const upPoints = '0,40 10,35 20,38 30,28 40,30 50,20 60,22 70,15 80,18 90,10 100,5';
  const downPoints = '0,5 10,10 20,8 30,18 40,15 50,25 60,22 70,32 80,28 90,38 100,42';
  const points = trend === 'up' ? upPoints : downPoints;
  const color = trend === 'up' ? '#f59e0b' : '#ef4444';
  const gradId = trend === 'up' ? 'upGrad' : 'downGrad';
  const gradColor = trend === 'up' ? '#f59e0b' : '#ef4444';

  return (
    <svg viewBox="0 0 100 48" className="w-full h-16" preserveAspectRatio="none">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={gradColor} stopOpacity="0.3" />
          <stop offset="100%" stopColor={gradColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points={`0,48 ${points} 100,48`}
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

// ── Stat pill ───────────────────────────────────────────────────────────────
function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center bg-navy-900/60 rounded-lg px-3 py-2 border border-gold-500/10">
      <span className="text-xs text-gold-400/70 font-medium uppercase tracking-wider">{label}</span>
      <span className="text-sm font-bold text-gold-300 mt-0.5">{value}</span>
    </div>
  );
}

// ── Loading skeleton card ───────────────────────────────────────────────────
function MarketCardSkeleton({ label }: { label: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold-500/20 bg-navy-800/80 p-6 flex flex-col gap-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-4 w-20 bg-gold-500/20 rounded mb-2" />
          <div className="h-8 w-32 bg-gold-500/20 rounded" />
        </div>
        <div className="h-10 w-10 bg-gold-500/20 rounded-full" />
      </div>
      <div className="h-16 bg-gold-500/10 rounded" />
      <div className="flex gap-2">
        <div className="h-12 flex-1 bg-gold-500/10 rounded-lg" />
        <div className="h-12 flex-1 bg-gold-500/10 rounded-lg" />
        <div className="h-12 flex-1 bg-gold-500/10 rounded-lg" />
      </div>
      <div className="text-xs text-gold-400/50 text-center">{label} — Loading live data…</div>
    </div>
  );
}

// ── Market card ─────────────────────────────────────────────────────────────
interface MarketCardProps {
  data: MarketQuote;
  label: string;
  description: string;
  stats: { label: string; value: string }[];
  isRefetching?: boolean;
}

function MarketCard({ data, label, description, stats, isRefetching }: MarketCardProps) {
  const isUp = data.trend === 'up';
  const TrendIcon = isUp ? TrendingUp : TrendingDown;
  const trendColor = isUp ? 'text-gold-400' : 'text-red-400';
  const trendBg = isUp ? 'bg-gold-500/10 border-gold-500/30' : 'bg-red-500/10 border-red-500/30';
  const changeSign = isUp ? '+' : '';

  const formattedPrice = data.symbol === 'XAUUSD'
    ? `$${data.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `$${data.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const formattedChange = `${changeSign}${data.change.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const formattedChangePercent = `${changeSign}${data.changePercent.toFixed(2)}%`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold-500/30 bg-gradient-to-br from-navy-800 to-navy-900 p-6 flex flex-col gap-4 shadow-gold-glow transition-transform duration-300 hover:-translate-y-1">
      {/* Decorative glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gold-500/5 blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-400/70">{label}</span>
            {isRefetching && (
              <RefreshCw className="w-3 h-3 text-gold-400/50 animate-spin" />
            )}
          </div>
          <div className="text-3xl font-bold text-gold-300 font-playfair tracking-tight">
            {formattedPrice}
          </div>
          <p className="text-xs text-gold-400/60 mt-1">{description}</p>
        </div>
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-bold ${trendBg} ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span>{formattedChangePercent}</span>
        </div>
      </div>

      {/* Change amount */}
      <div className={`text-sm font-semibold ${trendColor}`}>
        {formattedChange} today
      </div>

      {/* Sparkline */}
      <div className="rounded-xl overflow-hidden bg-navy-900/40 px-2 pt-2">
        <MiniChart trend={data.trend} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <StatPill key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      {/* Live indicator */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-gold-400/50">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        Live · Auto-refreshes every 15s
      </div>
    </div>
  );
}

// ── Error card ──────────────────────────────────────────────────────────────
function ErrorCard({ symbol, onRetry }: { symbol: string; onRetry: () => void }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold-500/20 bg-navy-800/80 p-6 flex flex-col items-center justify-center gap-4 min-h-[320px]">
      <AlertCircle className="w-10 h-10 text-gold-400/50" />
      <div className="text-center">
        <p className="text-gold-300 font-semibold">{symbol}</p>
        <p className="text-gold-400/60 text-sm mt-1">Unable to load live price</p>
      </div>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gold-500/30 text-gold-400 text-sm hover:bg-gold-500/10 transition-colors"
      >
        <RefreshCw className="w-4 h-4" />
        Retry
      </button>
    </div>
  );
}

// ── Main section ─────────────────────────────────────────────────────────────
export default function FeaturedMarkets() {
  const { data, isLoading, isError, refetch, isFetching } = useMarketPrices();

  const xauStats = data?.xauusd
    ? [
        { label: 'Bid', value: `$${(data.xauusd.price - 0.3).toFixed(2)}` },
        { label: 'Ask', value: `$${(data.xauusd.price + 0.3).toFixed(2)}` },
        { label: 'Spread', value: '0.60' },
      ]
    : [];

  const nasdaqStats = data?.nasdaq
    ? [
        { label: 'Open', value: `$${(data.nasdaq.price * 0.999).toLocaleString('en-US', { maximumFractionDigits: 0 })}` },
        { label: 'High', value: `$${(data.nasdaq.price * 1.005).toLocaleString('en-US', { maximumFractionDigits: 0 })}` },
        { label: 'Low', value: `$${(data.nasdaq.price * 0.994).toLocaleString('en-US', { maximumFractionDigits: 0 })}` },
      ]
    : [];

  return (
    <section id="markets" className="py-20 bg-gradient-to-b from-navy-950 to-navy-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-400 border border-gold-500/30 rounded-full px-4 py-1.5 mb-4 bg-gold-500/5">
            Live Markets
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gold-100 font-playfair mb-3">
            Featured Instruments
          </h2>
          <p className="text-gold-400/70 max-w-xl mx-auto text-sm sm:text-base">
            Real-time prices for our most-traded instruments — updated live every 15 seconds.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* XAUUSD */}
          {isLoading ? (
            <MarketCardSkeleton label="XAUUSD — Gold / US Dollar" />
          ) : data?.xauusd ? (
            <MarketCard
              data={data.xauusd}
              label="XAUUSD — Gold / US Dollar"
              description="Spot gold price in US dollars per troy ounce"
              stats={xauStats}
              isRefetching={isFetching && !isLoading}
            />
          ) : (
            <ErrorCard symbol="XAUUSD" onRetry={() => refetch()} />
          )}

          {/* NASDAQ */}
          {isLoading ? (
            <MarketCardSkeleton label="NASDAQ — Composite Index" />
          ) : data?.nasdaq ? (
            <MarketCard
              data={data.nasdaq}
              label="NASDAQ — Composite Index"
              description="NASDAQ Composite Index — technology & growth stocks"
              stats={nasdaqStats}
              isRefetching={isFetching && !isLoading}
            />
          ) : (
            <ErrorCard symbol="NASDAQ" onRetry={() => refetch()} />
          )}
        </div>

        {/* Global error banner */}
        {isError && (
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-gold-400/70 border border-gold-500/20 rounded-xl p-4 bg-navy-900/60">
            <AlertCircle className="w-4 h-4 text-gold-400/50 shrink-0" />
            <span>Live market data is temporarily unavailable. Prices will resume automatically.</span>
            <button
              onClick={() => refetch()}
              className="ml-2 flex items-center gap-1 text-gold-400 hover:text-gold-300 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
