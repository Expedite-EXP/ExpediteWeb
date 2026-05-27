import { Zap, GraduationCap, Handshake, Globe } from "lucide-react";

const pillars = [
    {
        icon: GraduationCap,
        title: "Made for Every Campus",
        description:
            "Expedite focuses on students at tier-3 universities across Indonesia — bright, motivated people looking to build early momentum in their careers.",
        color: "bg-orange-500/10 text-orange-500",
    },
    {
        icon: Handshake,
        title: "Dedicated 1-on-1 Mentorship",
        description:
            "Every mentee is paired with a working professional from companies like Unilever, GoTo Financial, Bank BRI, and more — completely free of charge.",
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        icon: Zap,
        title: "What You Bring, Not Where You're From",
        description:
            "Our admissions process looks at ambition, curiosity, and work ethic. Your drive matters more than your GPA or the university you attend.",
        color: "bg-emerald-500/10 text-emerald-500",
    },
    {
        icon: Globe,
        title: "Connections That Open Doors",
        description:
            "Beyond guidance, Expedite gives mentees real introductions and pathways to roles at multinational companies spanning Banking, FMCG, Tech, and more.",
        color: "bg-amber-500/10 text-amber-500",
    },
];

export default function AboutPillars() {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 flex flex-col gap-4">
                    <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                        What We Do
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Access shouldn't depend on{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                            where you study
                        </span>
                    </h2>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
                        Everything Expedite does is built around one idea — that early career
                        opportunities should be available to any student with the drive to pursue them.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                    {pillars.map((p) => (
                        <div
                            key={p.title}
                            className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:border-orange-200 hover:shadow-md transition-all duration-300 group cursor-default"
                        >
                            <div className={`w-12 h-12 ${p.color} rounded-xl flex items-center justify-center mb-6`}>
                                <p.icon className="w-6 h-6" strokeWidth={2.5} />
                            </div>
                            <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-orange-600 transition-colors duration-200">
                                {p.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {p.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
