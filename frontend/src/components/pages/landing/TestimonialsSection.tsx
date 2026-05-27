"use client";

import { useRef, useState, useEffect } from "react";
import { User } from "lucide-react";

const testimonials = [
    {
        quote: "Expedite placed me at a top multinational within 3 weeks of completing the program. The process was seamless and the team genuinely cared about fit.",
        name: "Sarah Wijaya",
        role: "Business Analyst",
        company: "Unilever",
        color: "bg-blue-500",
    },
    {
        quote: "I had multiple job offers before even graduating. The mentorship program gave me confidence and the connections I needed to succeed.",
        name: "Raka Pratama",
        role: "Software Engineer",
        company: "GoTo Financial",
        color: "bg-orange-500",
    },
    {
        quote: "I was still early in college when I joined Expedite. Their mentorship program gave me structure, guidance, and ultimately a role I'm proud of.",
        name: "Dina Maharani",
        role: "Data Analyst",
        company: "Bank BRI",
        color: "bg-emerald-500",
    },
];

export default function TestimonialsSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 flex flex-col gap-3">
                    <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                        Success Stories
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Hear from our community
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, index) => (
                        <div
                            key={t.name}
                            className={`bg-white border border-gray-100 rounded-2xl p-7 flex flex-col gap-6 hover:border-orange-200 transition-all duration-500 ${
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                            style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
                        >
                            <span className="text-5xl font-serif text-orange-500/40 leading-none select-none">&ldquo;</span>

                            <p className="text-gray-600 text-[15px] leading-relaxed flex-1">
                                {t.quote}
                            </p>

                            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                                <div className={`w-9 h-9 ${t.color} rounded-full flex items-center justify-center text-white shrink-0`}>
                                    <User className="w-5 h-5" strokeWidth={2.5} />
                                </div>
                                <div>
                                    <p className="text-gray-900 text-sm font-semibold">{t.name}</p>
                                    <p className="text-gray-500 text-xs">{t.role} · {t.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
