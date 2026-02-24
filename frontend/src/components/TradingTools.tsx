import { TrendingUp, Activity, Zap, BarChart, LineChart, Target } from 'lucide-react';

const features = [
    {
        icon: LineChart,
        title: 'Advanced Charting',
        description:
            'Professional-grade candlestick charts with multiple timeframes, technical indicators, and drawing tools for precise market analysis.',
    },
    {
        icon: Activity,
        title: 'Real-Time Market Data',
        description:
            'Live price feeds, bid/ask spreads, and market depth data across 50+ currency pairs to keep you informed at all times.',
    },
    {
        icon: Target,
        title: 'Smart Trading Strategies',
        description:
            'Pre-built and customizable trading strategies with risk management tools, stop-loss, and take-profit automation.',
    },
    {
        icon: BarChart,
        title: 'Market Analytics',
        description:
            'In-depth market analysis, economic calendar integration, and sentiment indicators to support data-driven decisions.',
    },
    {
        icon: Zap,
        title: 'Fast Execution',
        description:
            'Lightning-fast order execution with minimal slippage, ensuring you enter and exit positions at your desired price.',
    },
    {
        icon: TrendingUp,
        title: 'Performance Tracking',
        description:
            'Comprehensive portfolio analytics, trade history, and performance metrics to help you continuously improve.',
    },
];

export default function TradingTools() {
    return (
        <section id="tools" className="py-20 lg:py-28 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left: Content */}
                    <div>
                        <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                            Professional Tools
                        </span>
                        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                            Forex Trading Tools Built for{' '}
                            <span className="text-gold">Professionals</span>
                        </h2>
                        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                            Our platform equips you with everything needed to analyze markets, execute trades, and
                            manage risk — all in one powerful, intuitive interface designed for Pakistani traders.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <div
                                        key={index}
                                        className="flex gap-3 p-4 rounded-xl bg-navy-light border border-border hover:border-gold/30 transition-colors group"
                                    >
                                        <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                                            <Icon className="w-4 h-4 text-gold" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-foreground mb-1">
                                                {feature.title}
                                            </h4>
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right: Visual */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden border border-border glow-gold-sm">
                            <img
                                src="/assets/generated/trading-tools-preview.dim_800x500.png"
                                alt="Trading Tools Dashboard Preview"
                                className="w-full h-auto object-cover"
                            />
                            {/* Overlay with stats */}
                            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { label: 'EUR/USD', value: '+0.42%', positive: true },
                                        { label: 'GBP/PKR', value: '+1.18%', positive: true },
                                        { label: 'USD/PKR', value: '-0.23%', positive: false },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className="bg-navy-light/90 backdrop-blur-sm rounded-lg p-3 border border-border"
                                        >
                                            <div className="text-xs text-muted-foreground">{item.label}</div>
                                            <div
                                                className={`text-sm font-bold mt-0.5 ${
                                                    item.positive ? 'text-chart-2' : 'text-destructive'
                                                }`}
                                            >
                                                {item.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gold/10 blur-2xl pointer-events-none" />
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-chart-3/10 blur-2xl pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
