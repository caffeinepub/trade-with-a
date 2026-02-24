import { useState, useEffect } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'What We Offer', href: '#offer' },
    { label: 'Trading Tools', href: '#tools' },
    { label: 'Education', href: '#education' },
    { label: 'Security', href: '#security' },
    { label: 'Contact', href: '#contact' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-navy/95 backdrop-blur-md border-b border-border shadow-lg'
                    : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
                        className="flex items-center gap-2.5 group"
                    >
                        <div className="w-9 h-9 rounded-lg gradient-gold flex items-center justify-center glow-gold-sm group-hover:glow-gold transition-all duration-300">
                            <TrendingUp className="w-5 h-5 text-navy-deep font-bold" strokeWidth={2.5} />
                        </div>
                        <span className="font-display font-bold text-xl text-foreground">
                            Trade <span className="text-gold">With A</span>
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-gold transition-colors duration-200 rounded-md hover:bg-navy-mid"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Button
                            onClick={() => handleNavClick('#contact')}
                            className="gradient-gold text-navy-deep font-semibold hover:opacity-90 transition-opacity glow-gold-sm border-0"
                        >
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-gold transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="lg:hidden bg-navy-light border-t border-border">
                    <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                                className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-gold hover:bg-navy-mid rounded-md transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="pt-3 border-t border-border mt-2">
                            <Button
                                onClick={() => handleNavClick('#contact')}
                                className="w-full gradient-gold text-navy-deep font-semibold border-0"
                            >
                                Get Started
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
