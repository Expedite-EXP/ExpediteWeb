import Header            from "@/components/layout/Header";
import Footer            from "@/components/layout/Footer";
import HeroSection       from "@/components/pages/landing/HeroSection";
import PartnersSection   from "@/components/pages/landing/PartnersSection";
import StatsSection      from "@/components/pages/landing/StatsSection";
import FeaturesSection   from "@/components/pages/landing/FeaturesSection";
import JobPreviewSection from "@/components/pages/landing/JobPreviewSection";
import TestimonialsSection from "@/components/pages/landing/TestimonialsSection";
import RegisterCTA       from "@/components/pages/landing/RegisterCTA";

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <PartnersSection />
                {/* <StatsSection /> */}
                <FeaturesSection />
                {/* <JobPreviewSection /> */}
                {/* <TestimonialsSection /> */}
                <RegisterCTA />
            </main>
            <Footer />
        </>
    );
}

