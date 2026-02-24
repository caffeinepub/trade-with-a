import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeOffer from './components/WhatWeOffer';
import TradingTools from './components/TradingTools';
import EducationalResources from './components/EducationalResources';
import SecurityTrust from './components/SecurityTrust';
import CustomerSupport from './components/CustomerSupport';
import Footer from './components/Footer';

export default function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />
            <main>
                <Hero />
                <WhatWeOffer />
                <TradingTools />
                <EducationalResources />
                <SecurityTrust />
                <CustomerSupport />
            </main>
            <Footer />
            <Toaster richColors position="top-right" />
        </div>
    );
}
