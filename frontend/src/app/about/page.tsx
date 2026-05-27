import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/pages/about/AboutHero";
import AboutStory from "@/components/pages/about/AboutStory";
import AboutPillars from "@/components/pages/about/AboutPillars";
import AboutCTA from "@/components/pages/about/AboutCTA";

export const metadata = {
    title: "About Us — Expedite",
    description:
        "Learn about Expedite, a non-profit on a mission to accelerate the careers of ambitious Indonesian college students through mentorship, matching, and opportunity.",
};

export default function AboutPage() {
    return (
        <>
            <Header />
            <main>
                <AboutHero />
                <AboutStory />
                <AboutPillars />
                <AboutCTA />
            </main>
            <Footer />
        </>
    );
}
