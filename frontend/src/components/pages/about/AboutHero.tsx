export default function AboutHero() {
    return (
        <section className="relative bg-white overflow-hidden py-24 sm:py-32">
            <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-60px] left-[-60px] w-[400px] h-[400px] bg-orange-300/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-6">
                <span className="inline-flex items-center gap-2 w-fit bg-orange-100 border border-orange-200 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full">
                    <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                    Non-profit · Founded 2023 · Based in Indonesia
                </span>

                <h1 className="text-5xl sm:text-6xl lg:text-[64px] font-extrabold text-gray-900 leading-[1.08] tracking-tight">
                    Great talent exists{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                        everywhere
                    </span>
                </h1>

                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                    Expedite is a non-profit program built for students at tier-3 universities across Indonesia.
                    We connect driven, curious people with mentors at top companies and give them
                    the early career experience to grow — because ambition deserves a runway,
                    regardless of where you study.
                </p>
            </div>
        </section>
    );
}
