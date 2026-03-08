"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, GraduationCap, Building2, BarChart3, Globe, Handshake, TrendingUp } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Accelerated Matching",
        description: "Our matching engine connects early college students with relevant roles at top companies in hours, not weeks.",
        color: "bg-orange-500/10 text-orange-500",
    },
    {
        icon: GraduationCap,
        title: "Admissions Program",
        description: "Join a selective cohort of early college students. Get mentorship from professionals at Google, Unilever, and more.",
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        icon: Building2,
        title: "Multinational Partners",
        description: "120+ partner companies including Bank BRI, P&G, SIEMENS, GoTo Financial, and other industry leaders.",
        color: "bg-emerald-500/10 text-emerald-500",
    },
    {
        icon: BarChart3,
        title: "Career Analytics",
        description: "Track application status, gain salary insights, and see market demand for your skill set — all in one place.",
        color: "bg-purple-500/10 text-purple-500",
    },
    {
        icon: Globe,
        title: "Global Significance",
        description: "Based in Indonesia with multinational relevance — roles available across Jakarta, Bandung, and remote-first positions.",
        color: "bg-amber-500/10 text-amber-500",
    },
    {
        icon: Handshake,
        title: "1-on-1 Mentorship",
        description: "Get paired with experienced professionals who will guide your career journey and help you grow faster.",
        color: "bg-rose-500/10 text-rose-500",
    },
];

export default function FeaturesSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLSpanElement>(null);
    const [visibleFeatures, setVisibleFeatures] = useState<number[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    lineRef.current?.classList.add("active");
                    // Animate features cards in sequence
                    features.forEach((_, index) => {
                        setTimeout(() => {
                            setVisibleFeatures((prev) => [...prev, index]);
                        }, index * 80);
                    });
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 flex flex-col gap-4">
                    <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                        Why Expedite
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Everything you need to{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 inline-flex items-center">
                            grow faster
                            <span
                                ref={lineRef}
                                className="ml-1 text-orange-500"
                            >
                                <TrendingUp className="w-7 h-7" strokeWidth={2.5} />
                            </span>
                        </span>
                    </h2>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
                        From discovery to offer letter — Expedite handles the heavy lifting so you
                        can focus on building your career.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, index) => (
                        <div
                            key={f.title}
                            className={`bg-white border border-gray-100 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all duration-500 group cursor-default ${
                                visibleFeatures.includes(index)
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-8"
                            }`}
                        >
                            <div className={`w-11 h-11 ${f.color} rounded-xl flex items-center justify-center mb-5`}>
                                <f.icon className="w-6 h-6" strokeWidth={2.5} />
                            </div>

                            <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-orange-600 transition-colors duration-200">
                                {f.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {f.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
