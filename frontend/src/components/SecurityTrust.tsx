import { Lock, Eye, CheckCircle, Award, Server, UserCheck } from 'lucide-react';

const trustItems = [
    {
        icon: Lock,
        title: 'Bank-Grade Encryption',
        description:
            'All data transmissions are protected with 256-bit SSL/TLS encryption — the same standard used by leading financial institutions worldwide.',
        highlight: '256-bit SSL',
    },
    {
        icon: Eye,
        title: 'Full Transparency',
        description:
            'Every transaction is logged and auditable. We maintain complete transparency in our operations, fees, and trading conditions — no hidden charges.',
        highlight: '100% Transparent',
    },
    {
        icon: CheckCircle,
        title: 'Regulatory Compliance',
        description:
            'Our platform operates in full compliance with applicable financial regulations, ensuring your trading activities are always within legal boundaries.',
        highlight: 'Fully Compliant',
    },
    {
        icon: Server,
        title: 'Secure Infrastructure',
        description:
            'Our servers are hosted in enterprise-grade data centers with 99.9% uptime guarantees, redundant systems, and continuous security monitoring.',
        highlight: '99.9% Uptime',
    },
    {
        icon: UserCheck,
        title: 'Identity Verification',
        description:
            'Robust KYC (Know Your Customer) processes protect our platform from fraud and ensure a safe trading environment for all users.',
        highlight: 'KYC Protected',
    },
    {
        icon: Award,
        title: 'Trusted by Thousands',
        description:
            'Over 10,000 Pakistani traders trust Trade With A for their Forex journey. Our reputation is built on reliability, integrity, and consistent performance.',
        highlight: '10K+ Traders',
    },
];

export default function SecurityTrust() {
    return (
        <section id="security" className="py-20 lg:py-28 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        Safety First
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                        Security & Trust
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
                        Your security is our top priority. We've built a platform you can trust with
                        industry-leading protections at every layer.
                    </p>
                    <div className="mt-6 mx-auto w-16 h-1 gradient-gold rounded-full" />
                </div>

                {/* Trust Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {trustItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className="relative p-6 rounded-2xl bg-navy-light border border-border hover:border-gold/30 transition-all duration-300 group card-hover"
                            >
                                {/* Highlight badge */}
                                <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-semibold">
                                    {item.highlight}
                                </div>

                                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                                    <Icon className="w-6 h-6 text-gold" />
                                </div>

                                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Trust Banner */}
                <div className="relative rounded-2xl overflow-hidden border border-gold/20 bg-gradient-to-r from-gold/10 via-gold/5 to-navy-light p-8 lg:p-12 text-center">
                    <div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-transparent pointer-events-none" />
                    <div className="relative z-10">
                        <div className="flex justify-center mb-4">
                            {[Lock, Shield, CheckCircle].map((Icon, i) => (
                                <div
                                    key={i}
                                    className={`w-10 h-10 rounded-full gradient-gold flex items-center justify-center ${
                                        i !== 0 ? '-ml-2' : ''
                                    } border-2 border-navy`}
                                >
                                    <Icon className="w-4 h-4 text-navy-deep" />
                                </div>
                            ))}
                        </div>
                        <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-3">
                            Trade With Complete Peace of Mind
                        </h3>
                        <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
                            At Trade With A, we believe that security and transparency are not optional — they are
                            the foundation of every successful trading relationship.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Need to import Shield for the banner
import { Shield } from 'lucide-react';
