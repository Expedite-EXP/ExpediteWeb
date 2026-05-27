"use client";

import { useEffect, useRef, useState } from "react";
import { Zap, GraduationCap, Building2, BookOpen, Globe, Handshake, TrendingUp } from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Accelerated Matching",
        description: "A free bridge between early college students and corporate needs — connecting student talent with the right opportunities faster.",
        color: "bg-orange-500/10 text-orange-500",
    },
    {
        icon: GraduationCap,
        title: "Admissions Program",
        description: "Join a selective cohort through our \"Level Up Your EXP\" program — open to grades 11–12 and university students in semesters 1–6.",
        color: "bg-blue-500/10 text-blue-500",
    },
    {
        icon: Building2,
        title: "Multinational Partners",
        description: "We connect students directly with co-founders and professional networks across leading multinational companies.",
        color: "bg-emerald-500/10 text-emerald-500",
    },
    {
        icon: BookOpen,
        title: "Career Bootcamp",
        description: "A 2-week virtual \"Stand Out\" bootcamp covering career readiness, personal branding, and professional development.",
        color: "bg-purple-500/10 text-purple-500",
    },
    {
        icon: Globe,
        title: "CV & Portfolio Review",
        description: "Get hands-on feedback from recruiters and professionals to build a CV and portfolio that truly stands out.",
        color: "bg-amber-500/10 text-amber-500",
    },
    {
        icon: Handshake,
        title: "1-on-1 Mentorship",
        description: "Exclusive mentoring sessions with a plethora of professionals from diverse fields — guiding you toward your first career milestone.",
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
