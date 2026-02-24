import { BookOpen, Video, FileText, GraduationCap, ArrowRight, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const resources = [
    {
        icon: BookOpen,
        category: 'Beginner Guide',
        badge: 'Free',
        badgeVariant: 'default' as const,
        title: 'Introduction to Forex Trading',
        description:
            'Learn the fundamentals of currency trading — what Forex is, how markets work, and how to place your first trade with confidence.',
        duration: '45 min read',
        topics: ['Currency Pairs', 'Pips & Spreads', 'Market Hours'],
    },
    {
        icon: Video,
        category: 'Video Series',
        badge: 'Popular',
        badgeVariant: 'secondary' as const,
        title: 'Technical Analysis Masterclass',
        description:
            'Master chart reading, candlestick patterns, support & resistance levels, and key technical indicators used by professional traders.',
        duration: '3 hr course',
        topics: ['Candlestick Patterns', 'RSI & MACD', 'Trend Lines'],
    },
    {
        icon: FileText,
        category: 'Market Insights',
        badge: 'Weekly',
        badgeVariant: 'outline' as const,
        title: 'Pakistan Forex Market Report',
        description:
            'Weekly analysis of USD/PKR, major currency pairs, and economic events affecting Pakistani traders — written by our expert analysts.',
        duration: '15 min read',
        topics: ['USD/PKR Analysis', 'Economic Calendar', 'Trade Signals'],
    },
    {
        icon: GraduationCap,
        category: 'Advanced Course',
        badge: 'New',
        badgeVariant: 'default' as const,
        title: 'Risk Management Strategies',
        description:
            'Protect your capital with proven risk management techniques including position sizing, stop-loss strategies, and portfolio diversification.',
        duration: '2 hr course',
        topics: ['Position Sizing', 'Stop-Loss', 'Risk/Reward Ratio'],
    },
];

export default function EducationalResources() {
    return (
        <section id="education" className="py-20 lg:py-28 bg-navy-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">Learn & Grow</span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                        Educational Resources
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
                        Whether you're just starting out or looking to sharpen your skills, our curated learning
                        materials are designed specifically for Pakistani traders entering the Forex market.
                    </p>
                    <div className="mt-6 mx-auto w-16 h-1 gradient-gold rounded-full" />
                </div>

                {/* Intro Banner */}
                <div className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-gold/15 via-gold/5 to-transparent border border-gold/20">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                            <GraduationCap className="w-6 h-6 text-navy-deep" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground text-lg mb-1">
                                New to Forex Trading? Start Here.
                            </h3>
                            <p className="text-muted-foreground text-sm">
                                Our beginner-friendly resources are crafted to guide you from zero knowledge to
                                confident trading. No prior experience required — just the willingness to learn.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Resource Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {resources.map((resource, index) => {
                        const Icon = resource.icon;
                        return (
                            <Card
                                key={index}
                                className="bg-card border-border card-hover group cursor-default"
                            >
                                <CardContent className="p-6 lg:p-8">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                                                <Icon className="w-5 h-5 text-gold" />
                                            </div>
                                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                                                {resource.category}
                                            </span>
                                        </div>
                                        <Badge
                                            variant={resource.badgeVariant}
                                            className={
                                                resource.badgeVariant === 'default'
                                                    ? 'bg-gold/20 text-gold border-gold/30 hover:bg-gold/30'
                                                    : resource.badgeVariant === 'secondary'
                                                    ? 'bg-chart-2/20 text-chart-2 border-chart-2/30'
                                                    : 'border-border text-muted-foreground'
                                            }
                                        >
                                            {resource.badge}
                                        </Badge>
                                    </div>

                                    <h3 className="font-display text-lg font-bold text-foreground mb-2">
                                        {resource.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                        {resource.description}
                                    </p>

                                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span>{resource.duration}</span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-5">
                                        {resource.topics.map((topic) => (
                                            <span
                                                key={topic}
                                                className="px-2.5 py-1 rounded-full bg-navy-mid text-xs text-muted-foreground border border-border"
                                            >
                                                {topic}
                                            </span>
                                        ))}
                                    </div>

                                    <button className="flex items-center gap-1.5 text-gold text-sm font-medium hover:gap-2.5 transition-all duration-200 group/btn">
                                        Start Learning
                                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
