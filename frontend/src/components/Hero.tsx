import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
    const scrollToOffer = () => {
        const el = document.querySelector('#offer');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        const el = document.querySelector('#contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1440x600.png')" }}
            />

            {/* Overlay gradients */}
            <div className="absolute inset-0 bg-navy/80" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-transparent to-navy" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/70 via-transparent to-navy/70" />

            {/* Decorative gold glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-medium mb-8">
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    Pakistan's Premier Forex Trading Platform
                </div>

                {/* Headline */}
                <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                    Trade With{' '}
                    <span className="text-gold relative">
                        Confidence
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 gradient-gold rounded-full" />
                    </span>
                    <br />
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground/80">
                        Grow With Purpose
                    </span>
                </h1>

                {/* Mission Statement */}
                <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                    Secure, transparent, and innovative solutions that make global currency trading
                    accessible to everyone — from beginners to experienced investors across Pakistan.
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        size="lg"
                        onClick={scrollToContact}
                        className="gradient-gold text-navy-deep font-bold text-base px-8 py-6 glow-gold border-0 hover:opacity-90 transition-all duration-300 group"
                    >
                        Get Started Today
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        onClick={scrollToOffer}
                        className="border-gold/40 text-gold hover:bg-gold/10 hover:border-gold text-base px-8 py-6 transition-all duration-300"
                    >
                        Explore Our Services
                    </Button>
                </div>

                {/* Stats */}
                <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
                    {[
                        { value: '10K+', label: 'Active Traders' },
                        { value: '50+', label: 'Currency Pairs' },
                        { value: '24/7', label: 'Support' },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl sm:text-3xl font-bold text-gold font-display">{stat.value}</div>
                            <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll indicator */}
            <button
                onClick={scrollToOffer}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold/60 hover:text-gold transition-colors animate-bounce"
                aria-label="Scroll down"
            >
                <ChevronDown className="w-8 h-8" />
            </button>
        </section>
    );
}
