const milestones = [
    { year: "2023", label: "Founded", detail: "Expedite launched with a clear focus: open up mentorship and career access for students at tier-3 universities who are ready to grow but haven't had the right connections yet." },
    { year: "2024", label: "First Cohort", detail: "Our inaugural cohort of mentees was matched with professionals at Bank BRI, Unilever, GoTo Financial, and more — gaining the guidance and exposure to kick-start their careers early." },
    { year: "Now",  label: "Growing Fast", detail: "We're expanding across Indonesia, connecting more students from diverse campuses with mentors who value drive and potential above everything else." },
];

export default function AboutStory() {
    return (
        <section className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <div className="flex flex-col gap-6">
                        <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                            Our Story
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            A head start shouldn't depend on{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                                where you study
                            </span>
                        </h2>
                        <p className="text-gray-500 text-base leading-relaxed">
                            Students at well-known universities often have a natural advantage — alumni
                            networks, on-campus career fairs, and industry connections built into the
                            experience. Students at tier-3 universities are just as driven, but those
                            same early connections aren't always easy to come by. That's the gap
                            Expedite is here to bridge.
                        </p>
                        <p className="text-gray-500 text-base leading-relaxed">
                            We connect high-potential students from universities across Indonesia with
                            experienced professionals at multinational companies — giving them the
                            mentorship, exposure, and introductions to build a career on their own terms,
                            starting now.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {milestones.map((m, i) => (
                            <div
                                key={m.year}
                                className="flex gap-5 bg-white border border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all duration-300"
                            >
                                <div className="shrink-0 w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center">
                                    <span className="text-orange-600 font-extrabold text-sm">{m.year}</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-gray-900 font-bold text-base">{m.label}</span>
                                    <p className="text-gray-500 text-sm leading-relaxed">{m.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
