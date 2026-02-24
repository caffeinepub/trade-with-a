import {
    Droplets,
    TrendingUp,
    TrendingDown,
    Zap,
    Brain,
    ArrowRight,
    AlertTriangle,
    Target,
    BarChart2,
    ChevronRight,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const concepts = [
    {
        icon: Droplets,
        badge: 'Core Concept',
        title: 'Liquidity Pools',
        description:
            'Liquidity pools are price zones where a large number of pending orders (stop-losses and pending entries) are clustered. Smart money targets these zones to fill their massive positions before reversing price.',
        points: ['Stop-Loss Clusters', 'Pending Order Zones', 'High-Volume Areas'],
        color: 'text-gold',
        bg: 'bg-gold/10',
        hoverBg: 'group-hover:bg-gold/20',
    },
    {
        icon: TrendingUp,
        badge: 'Buy Side',
        title: 'Buy-Side Liquidity (BSL)',
        description:
            'Buy-side liquidity sits above swing highs and equal highs. These are areas where retail traders place their stop-losses on short positions — making them prime targets for institutional sweeps before a reversal downward.',
        points: ['Above Swing Highs', 'Equal Highs (EQH)', 'Short Stop Clusters'],
        color: 'text-emerald-400',
        bg: 'bg-emerald-400/10',
        hoverBg: 'group-hover:bg-emerald-400/20',
    },
    {
        icon: TrendingDown,
        badge: 'Sell Side',
        title: 'Sell-Side Liquidity (SSL)',
        description:
            'Sell-side liquidity sits below swing lows and equal lows. These are areas where retail traders place their stop-losses on long positions — institutions sweep these zones to accumulate buy orders before pushing price higher.',
        points: ['Below Swing Lows', 'Equal Lows (EQL)', 'Long Stop Clusters'],
        color: 'text-rose-400',
        bg: 'bg-rose-400/10',
        hoverBg: 'group-hover:bg-rose-400/20',
    },
    {
        icon: Zap,
        badge: 'Key Pattern',
        title: 'Liquidity Sweeps / Grabs',
        description:
            'A liquidity sweep (or grab) occurs when price briefly breaks beyond a key high or low to trigger stop orders, then sharply reverses. This is the signature move of institutional traders engineering entries.',
        points: ['False Breakouts', 'Stop Hunt Patterns', 'Reversal Confirmation'],
        color: 'text-amber-400',
        bg: 'bg-amber-400/10',
        hoverBg: 'group-hover:bg-amber-400/20',
    },
    {
        icon: Brain,
        badge: 'Advanced',
        title: 'Smart Money Concepts (SMC)',
        description:
            'SMC is the framework that ties liquidity together. It teaches traders to think like institutions — identifying order blocks, fair value gaps, market structure shifts, and liquidity raids to trade with the "smart money" rather than against it.',
        points: ['Order Blocks (OB)', 'Fair Value Gaps (FVG)', 'Market Structure Shift (MSS)'],
        color: 'text-violet-400',
        bg: 'bg-violet-400/10',
        hoverBg: 'group-hover:bg-violet-400/20',
    },
    {
        icon: Target,
        badge: 'Strategy',
        title: 'Inducement & Manipulation',
        description:
            'Before reaching its true target, price is often manipulated to induce retail traders into wrong positions. Understanding inducement helps you avoid being the liquidity that institutions hunt — and instead trade alongside them.',
        points: ['Retail Trap Patterns', 'Inducement Zones', 'Manipulation Phases'],
        color: 'text-sky-400',
        bg: 'bg-sky-400/10',
        hoverBg: 'group-hover:bg-sky-400/20',
    },
];

// SVG Liquidity Chart Diagram
function LiquidityChartDiagram() {
    return (
        <div className="relative w-full rounded-2xl overflow-hidden border border-gold/20 bg-navy">
            <img
                src="/assets/generated/liquidity-concept-chart.dim_800x400.png"
                alt="Liquidity Zones on a Price Chart"
                className="w-full h-auto object-cover"
                onError={(e) => {
                    // Fallback to SVG diagram if image fails
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'block';
                }}
            />
            {/* SVG Fallback Diagram */}
            <div style={{ display: 'none' }} className="w-full">
                <svg
                    viewBox="0 0 800 400"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                    style={{ background: 'oklch(0.16 0.035 252)' }}
                >
                    {/* Grid lines */}
                    {[80, 160, 240, 320].map((y) => (
                        <line key={y} x1="40" y1={y} x2="760" y2={y} stroke="oklch(0.30 0.04 252)" strokeWidth="1" strokeDasharray="4,4" />
                    ))}
                    {[120, 200, 280, 360, 440, 520, 600, 680].map((x) => (
                        <line key={x} x1={x} y1="40" x2={x} y2="360" stroke="oklch(0.30 0.04 252)" strokeWidth="1" strokeDasharray="4,4" />
                    ))}

                    {/* BSL Zone - top */}
                    <rect x="40" y="55" width="720" height="30" fill="oklch(0.65 0.18 160 / 0.12)" rx="2" />
                    <line x1="40" y1="70" x2="760" y2="70" stroke="oklch(0.65 0.18 160)" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="50" y="66" fill="oklch(0.65 0.18 160)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">BSL — Buy-Side Liquidity (Equal Highs)</text>

                    {/* SSL Zone - bottom */}
                    <rect x="40" y="315" width="720" height="30" fill="oklch(0.65 0.22 25 / 0.12)" rx="2" />
                    <line x1="40" y1="330" x2="760" y2="330" stroke="oklch(0.65 0.22 25)" strokeWidth="1.5" strokeDasharray="6,3" />
                    <text x="50" y="348" fill="oklch(0.65 0.22 25)" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">SSL — Sell-Side Liquidity (Equal Lows)</text>

                    {/* Price candles path */}
                    <polyline
                        points="80,200 120,180 160,220 200,160 240,190 280,140 320,170 360,120 400,80 440,110 480,90 520,130 560,100 600,140 640,120 680,160 720,140 760,180"
                        fill="none"
                        stroke="oklch(0.78 0.15 75)"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                    />

                    {/* Sweep arrow at BSL */}
                    <path d="M 480,90 L 480,65" stroke="oklch(0.78 0.15 75)" strokeWidth="2" markerEnd="url(#arrowGold)" />
                    <circle cx="480" cy="90" r="5" fill="oklch(0.78 0.15 75)" opacity="0.8" />
                    <text x="490" y="80" fill="oklch(0.78 0.15 75)" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">SWEEP</text>

                    {/* Order Block zone */}
                    <rect x="420" y="100" width="80" height="40" fill="oklch(0.78 0.15 75 / 0.15)" stroke="oklch(0.78 0.15 75)" strokeWidth="1" rx="2" />
                    <text x="430" y="125" fill="oklch(0.78 0.15 75)" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">Order Block</text>

                    {/* Reversal arrow */}
                    <path d="M 520,130 L 560,100 L 600,140 L 640,120 L 680,160" fill="none" stroke="oklch(0.65 0.18 160)" strokeWidth="2" strokeDasharray="5,3" />

                    {/* Labels */}
                    <text x="400" y="390" fill="oklch(0.62 0.04 252)" fontSize="10" fontFamily="Inter, sans-serif" textAnchor="middle">Price Action with Liquidity Zones — Trade With A</text>

                    {/* Arrow marker */}
                    <defs>
                        <marker id="arrowGold" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                            <path d="M0,0 L8,4 L0,8 Z" fill="oklch(0.78 0.15 75)" />
                        </marker>
                    </defs>
                </svg>
            </div>

            {/* Overlay labels */}
            <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-400/20 text-emerald-400 border border-emerald-400/30">BSL Zone</span>
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-400/20 text-rose-400 border border-rose-400/30">SSL Zone</span>
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-gold/20 text-gold border border-gold/30">Sweep Point</span>
            </div>
        </div>
    );
}

export default function LiquidityConcept() {
    return (
        <section id="liquidity" className="py-20 lg:py-28 bg-navy">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">Our Core Course</span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                        Liquidity Concept
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
                        Liquidity is the foundation of how financial markets truly operate. In Forex, price does not move randomly — it is engineered by institutional traders (banks, hedge funds, and market makers) to hunt liquidity before making its real move. Understanding liquidity gives you the trader's edge.
                    </p>
                    <div className="mt-6 mx-auto w-16 h-1 gradient-gold rounded-full" />
                </div>

                {/* Intro Explainer */}
                <div className="mb-12 p-6 lg:p-8 rounded-2xl bg-gradient-to-r from-gold/10 via-gold/5 to-transparent border border-gold/20">
                    <div className="flex flex-col md:flex-row items-start gap-5">
                        <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                            <BarChart2 className="w-7 h-7 text-navy" />
                        </div>
                        <div>
                            <h3 className="font-display text-xl font-bold text-foreground mb-2">
                                What is Liquidity in Forex?
                            </h3>
                            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                                In Forex trading, <span className="text-gold font-semibold">liquidity</span> refers to the availability of buy and sell orders in the market. Large institutions need massive order flow to enter and exit positions — so they deliberately move price toward areas where retail traders have placed their stop-losses and pending orders. These areas are called <span className="text-gold font-semibold">liquidity pools</span>. Once the liquidity is collected (swept), price reverses sharply. Our course teaches you to identify these zones <em>before</em> the sweep happens — so you trade with institutions, not against them.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Visual Chart Diagram */}
                <div className="mb-14">
                    <div className="text-center mb-5">
                        <span className="text-muted-foreground text-sm uppercase tracking-widest font-medium">Visual Reference</span>
                        <h3 className="font-display text-xl font-bold text-foreground mt-1">Liquidity Zones on a Price Chart</h3>
                    </div>
                    <LiquidityChartDiagram />
                    <p className="text-center text-xs text-muted-foreground mt-3">
                        Diagram showing Buy-Side Liquidity (BSL), Sell-Side Liquidity (SSL), sweep points, and order blocks on a price chart.
                    </p>
                </div>

                {/* Concept Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
                    {concepts.map((concept, index) => {
                        const Icon = concept.icon;
                        return (
                            <Card
                                key={index}
                                className="bg-card border-border card-hover group cursor-default"
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-11 h-11 rounded-xl ${concept.bg} ${concept.hoverBg} flex items-center justify-center transition-colors flex-shrink-0`}>
                                            <Icon className={`w-5 h-5 ${concept.color}`} />
                                        </div>
                                        <Badge className="bg-gold/10 text-gold border-gold/25 text-xs">
                                            {concept.badge}
                                        </Badge>
                                    </div>

                                    <h3 className="font-display text-base font-bold text-foreground mb-2 leading-snug">
                                        {concept.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                        {concept.description}
                                    </p>

                                    <div className="flex flex-col gap-1.5">
                                        {concept.points.map((point) => (
                                            <div key={point} className="flex items-center gap-2">
                                                <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 ${concept.color}`} />
                                                <span className="text-xs text-muted-foreground">{point}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Why Liquidity Matters Callout */}
                <div className="mb-12 relative overflow-hidden rounded-2xl border border-gold/30 glow-gold-sm p-8 lg:p-10 bg-gradient-to-br from-gold/10 via-navy-light to-navy">
                    {/* Decorative glow blob */}
                    <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-gold/10 blur-3xl pointer-events-none" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center flex-shrink-0">
                                <AlertTriangle className="w-5 h-5 text-navy" />
                            </div>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                                Why Liquidity Matters for Every Trader
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                                    Most retail traders lose money because they trade <span className="text-foreground font-medium">patterns and indicators</span> without understanding <em>why</em> price moves. The truth is: price moves to collect liquidity. Banks and institutions need your stop-loss orders to fill their positions.
                                </p>
                                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                                    When you understand liquidity, you stop being the prey and start being the predator. You learn to <span className="text-gold font-semibold">anticipate sweeps</span>, identify high-probability reversal zones, and enter trades with precision — just like the institutions do.
                                </p>
                            </div>
                            <div className="flex flex-col gap-3">
                                {[
                                    { label: 'Stop being hunted by stop-loss raids', icon: '🛡️' },
                                    { label: 'Enter trades at institutional price levels', icon: '🎯' },
                                    { label: 'Understand market manipulation phases', icon: '🧠' },
                                    { label: 'Trade XAUUSD & NASDAQ with precision', icon: '📈' },
                                    { label: 'Achieve consistent, high R:R setups', icon: '💰' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl bg-navy-mid/60 border border-border">
                                        <span className="text-lg">{item.icon}</span>
                                        <span className="text-sm text-foreground font-medium">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                    <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-card border border-gold/20">
                        <div className="text-left">
                            <p className="text-foreground font-semibold text-base sm:text-lg">
                                Ready to Master Liquidity Trading?
                            </p>
                            <p className="text-muted-foreground text-sm mt-0.5">
                                Join our complete Liquidity Concept course and trade like the institutions.
                            </p>
                        </div>
                        <a
                            href="#contact"
                            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-gold text-navy font-bold text-sm hover:opacity-90 transition-opacity glow-gold-sm group"
                        >
                            Enroll in the Course
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}
