import { useState } from 'react';
import { MessageCircle, Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useSubmitContactForm } from '../hooks/useQueries';
import { toast } from 'sonner';

const supportChannels = [
    {
        icon: MessageCircle,
        title: 'Live Chat',
        description: 'Chat with our support team in real-time',
        availability: 'Available 24/7',
    },
    {
        icon: Mail,
        title: 'Email Support',
        description: 'Send us a detailed message anytime',
        availability: 'Response within 24 hrs',
    },
    {
        icon: Phone,
        title: 'Phone Support',
        description: 'Speak directly with a trading specialist',
        availability: 'Mon–Fri, 9am–6pm PKT',
    },
];

export default function CustomerSupport() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const submitMutation = useSubmitContactForm();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !message.trim()) {
            toast.error('Please fill in all fields.');
            return;
        }

        try {
            await submitMutation.mutateAsync({ name: name.trim(), email: email.trim(), message: message.trim() });
            setSubmitted(true);
            setName('');
            setEmail('');
            setMessage('');
            toast.success('Message sent successfully! We\'ll get back to you soon.');
        } catch {
            toast.error('Failed to send message. Please try again.');
        }
    };

    return (
        <section id="contact" className="py-20 lg:py-28 bg-navy-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                        We're Here to Help
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-5">
                        Customer Support
                    </h2>
                    <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
                        Our dedicated support team is ready to assist you at every step of your trading journey.
                        Reach out anytime — we're always here for you.
                    </p>
                    <div className="mt-6 mx-auto w-16 h-1 gradient-gold rounded-full" />
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left: Support Info */}
                    <div>
                        <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                            Multiple Ways to Reach Us
                        </h3>
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-8">
                            Whether you have a question about trading, need technical assistance, or want to learn
                            more about our services, our expert team is available through multiple channels to
                            provide you with the help you need.
                        </p>

                        {/* Direct Contact Info */}
                        <div className="flex flex-col gap-3 mb-6">
                            <a
                                href="mailto:ma7129589@gmail.com"
                                className="flex items-center gap-3 p-3 rounded-xl bg-gold/5 border border-gold/20 hover:border-gold/50 hover:bg-gold/10 transition-all group"
                            >
                                <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                                    <Mail className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">Email Us</p>
                                    <span className="text-sm font-semibold text-gold">ma7129589@gmail.com</span>
                                </div>
                            </a>
                            <a
                                href="tel:+923414051132"
                                className="flex items-center gap-3 p-3 rounded-xl bg-gold/5 border border-gold/20 hover:border-gold/50 hover:bg-gold/10 transition-all group"
                            >
                                <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                                    <Phone className="w-4 h-4 text-gold" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-0.5">Call Us</p>
                                    <span className="text-sm font-semibold text-gold">+92 341 405 1132</span>
                                </div>
                            </a>
                        </div>

                        <div className="space-y-4 mb-8">
                            {supportChannels.map((channel, index) => {
                                const Icon = channel.icon;
                                return (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border hover:border-gold/30 transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                                            <Icon className="w-5 h-5 text-gold" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground text-sm mb-0.5">
                                                {channel.title}
                                            </h4>
                                            <p className="text-muted-foreground text-xs mb-1">
                                                {channel.description}
                                            </p>
                                            <div className="flex items-center gap-1.5 text-xs text-gold">
                                                <Clock className="w-3 h-3" />
                                                <span>{channel.availability}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Pakistan-specific note */}
                        <div className="p-4 rounded-xl bg-gold/5 border border-gold/20">
                            <p className="text-sm text-muted-foreground">
                                <span className="text-gold font-semibold">🇵🇰 Pakistan Traders:</span> Our support
                                team includes Urdu-speaking specialists who understand the local market and can
                                assist you in your preferred language.
                            </p>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <Card className="bg-card border-border">
                        <CardContent className="p-6 lg:p-8">
                            {submitted ? (
                                <div className="text-center py-8">
                                    <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-8 h-8 text-gold" />
                                    </div>
                                    <h3 className="font-display text-xl font-bold text-foreground mb-2">
                                        Message Received!
                                    </h3>
                                    <p className="text-muted-foreground text-sm mb-6">
                                        Thank you for reaching out. Our team will get back to you within 24 hours.
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={() => setSubmitted(false)}
                                        className="border-gold/40 text-gold hover:bg-gold/10"
                                    >
                                        Send Another Message
                                    </Button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center">
                                            <Send className="w-5 h-5 text-navy-deep" />
                                        </div>
                                        <div>
                                            <h3 className="font-display text-lg font-bold text-foreground">
                                                Send Us a Message
                                            </h3>
                                            <p className="text-xs text-muted-foreground">
                                                We'll respond within 24 hours
                                            </p>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="space-y-1.5">
                                            <Label htmlFor="name" className="text-sm font-medium text-foreground">
                                                Full Name
                                            </Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                placeholder="Enter your full name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="bg-navy-mid border-border focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="email" className="text-sm font-medium text-foreground">
                                                Email Address
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="Enter your email address"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="bg-navy-mid border-border focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground"
                                                required
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <Label htmlFor="message" className="text-sm font-medium text-foreground">
                                                Message
                                            </Label>
                                            <Textarea
                                                id="message"
                                                placeholder="Tell us how we can help you..."
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                rows={5}
                                                className="bg-navy-mid border-border focus:border-gold focus:ring-gold/20 text-foreground placeholder:text-muted-foreground resize-none"
                                                required
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            disabled={submitMutation.isPending}
                                            className="w-full gradient-gold text-navy-deep font-semibold border-0 hover:opacity-90 transition-opacity py-5"
                                        >
                                            {submitMutation.isPending ? (
                                                <span className="flex items-center gap-2">
                                                    <span className="w-4 h-4 border-2 border-navy-deep/30 border-t-navy-deep rounded-full animate-spin" />
                                                    Sending...
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-2">
                                                    <Send className="w-4 h-4" />
                                                    Send Message
                                                </span>
                                            )}
                                        </Button>
                                    </form>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
