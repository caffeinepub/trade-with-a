import { BarChart2, BookOpen, Shield, MapPin, Headphones } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
    {
        icon: BarChart2,
        title: 'Reliable Forex Trading Tools',
        description:
            'Advanced charts, real-time market data, and smart trading strategies designed to give you a competitive edge in global currency markets.',
        color: 'text-gold',
        bg: 'bg-gold/10',
    },
    {
        icon: BookOpen,
        title: 'Educational Resources',
        description:
            'Comprehensive guides, market insights, and step-by-step tutorials to help beginners understand Forex trading and build confidence.',
        color: 'text-chart-2',
        bg: 'bg-chart-2/10',
    },
    {
        icon: Shield,
        title: 'Secure Transactions',
        description:
            'Trusted systems with industry-leading security protocols ensuring every transaction is safe, transparent, and fully protected.',
        color: 'text-chart-3',
        bg: 'bg-chart-3/10',
    },
    {
        icon: MapPin,
        title: 'Nationwide Access',
        description:
            'Our services are available to traders across all provinces of Pakistan, bringing world-class Forex trading to your doorstep.',
        color: 'text-gold',
        bg: 'bg-gold/10',
    },
    {
        icon: Headphones,
        title: 'Customer Support',
        description:
            'Dedicated assistance available around the clock to help you trade with confidence, resolve issues, and maximize your potential.',
        color: 'text-chart-2',
        bg: 'bg-chart-2/10',
    },
];

export default function WhatWeOffer() {
    return (
        <section id="offer" className="py-20 lg:py-28 bg-navy-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">Our Services</span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                        What We Offer
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
                        Everything you need to succeed in the international Forex market — built for Pakistani traders
                        at every level.
                    </p>
                    <div className="mt-6 mx-auto w-16 h-1 gradient-gold rounded-full" />
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Card
                                key={index}
                                className="bg-card border-border card-hover group cursor-default"
                            >
                                <CardContent className="p-6 lg:p-8">
                                    <div
                                        className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                                    >
                                        <Icon className={`w-6 h-6 ${service.color}`} />
                                    </div>
                                    <h3 className="font-display text-lg font-bold text-foreground mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}

                    {/* CTA Card */}
                    <Card className="bg-gradient-to-br from-gold/20 to-gold/5 border-gold/30 card-hover group cursor-default sm:col-span-2 lg:col-span-1">
                        <CardContent className="p-6 lg:p-8 flex flex-col justify-between h-full">
                            <div>
                                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center mb-5">
                                    <BarChart2 className="w-6 h-6 text-navy-deep" />
                                </div>
                                <h3 className="font-display text-lg font-bold text-foreground mb-3">
                                    Ready to Start Trading?
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                    Join thousands of Pakistani traders who trust Trade With A for their Forex journey.
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    const el = document.querySelector('#contact');
                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="w-full py-3 px-6 gradient-gold text-navy-deep font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm"
                            >
                                Contact Us Today
                            </button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
