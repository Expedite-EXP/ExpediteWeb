import Button from "@/components/ui/Button";

export default function AboutCTA() {
    return (
        <section className="relative bg-orange-600 overflow-hidden py-24">
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                    backgroundSize: "28px 28px",
                }}
            />
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-400/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-orange-800/30 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-8">
                <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    Earlier Opportunity, Faster Growth
                </span>

                <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
                    Your university doesn't define your future.
                </h2>

                <p className="text-white/80 text-lg max-w-xl leading-relaxed">
                    If you're a driven student from a tier-3 university ready to build your career
                    early, Expedite is for you. Free mentorship, real connections, and a community
                    that believes in what you can do.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Button href="/admissions" variant="secondary" size="lg">
                        Become a Mentee
                    </Button>
                    <a
                        href="https://www.instagram.com/expedite.exp/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 active:scale-95 text-base px-7 py-3.5 bg-transparent text-white border border-white/40 hover:bg-white/10"
                    >
                        Follow us on Instagram
                    </a>
                </div>

                <p className="text-white/50 text-sm">No fees to apply.</p>
            </div>
        </section>
    );
}
