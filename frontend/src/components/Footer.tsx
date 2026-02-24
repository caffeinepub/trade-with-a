import { TrendingUp, ArrowUpRight, Heart, Mail, Phone } from 'lucide-react';
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from 'react-icons/si';

const navSections = [
    {
        title: 'Platform',
        links: [
            { label: 'Home', href: '#home' },
            { label: 'What We Offer', href: '#offer' },
            { label: 'Trading Tools', href: '#tools' },
        ],
    },
    {
        title: 'Resources',
        links: [
            { label: 'Education', href: '#education' },
            { label: 'Security', href: '#security' },
            { label: 'Contact Us', href: '#contact' },
        ],
    },
];

const socialLinks = [
    { icon: SiFacebook, href: '#', label: 'Facebook' },
    { icon: SiX, href: '#', label: 'X (Twitter)' },
    { icon: SiInstagram, href: '#', label: 'Instagram' },
    { icon: SiLinkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();
    const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'trade-with-a');

    const handleNavClick = (href: string) => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-navy-deep border-t border-border">
            {/* Main Footer */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <a
                            href="#home"
                            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
                            className="flex items-center gap-2.5 mb-4 group w-fit"
                        >
                            <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center glow-gold-sm">
                                <TrendingUp className="w-5 h-5 text-navy-deep" strokeWidth={2.5} />
                            </div>
                            <span className="font-display font-bold text-xl text-foreground">
                                Trade <span className="text-gold">With A</span>
                            </span>
                        </a>

                        <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-5">
                            Pakistan's premier Forex trading platform built on professionalism, innovation, and
                            integrity. Empowering traders across the nation to succeed in global currency markets.
                        </p>

                        {/* Contact Info */}
                        <div className="flex flex-col gap-2 mb-5">
                            <a
                                href="mailto:ma7129589@gmail.com"
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors group"
                            >
                                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                                <span>ma7129589@gmail.com</span>
                            </a>
                            <a
                                href="tel:+923414051132"
                                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors group"
                            >
                                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                                <span>+92 341 405 1132</span>
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-9 h-9 rounded-lg bg-navy-mid border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Nav Columns */}
                    {navSections.map((section) => (
                        <div key={section.title}>
                            <h4 className="font-semibold text-foreground text-sm uppercase tracking-widest mb-4">
                                {section.title}
                            </h4>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                                            className="text-muted-foreground text-sm hover:text-gold transition-colors flex items-center gap-1 group"
                                        >
                                            {link.label}
                                            <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-border">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
                        <p>© {currentYear} Trade With A. All rights reserved.</p>
                        <a
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 hover:text-gold transition-colors"
                        >
                            Built with <Heart className="w-3 h-3 text-gold fill-gold" /> using caffeine.ai
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
