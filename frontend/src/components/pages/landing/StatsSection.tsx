"use client";

import { useRef, useState, useEffect } from "react";
import { Target, Briefcase, Handshake, TrendingUp } from "lucide-react";

const stats = [
    { value: "2,000+", label: "Students Placed",        icon: Target },
    { value: "500+",   label: "Active Opportunities",   icon: Briefcase },
    { value: "120+",   label: "Partner Companies",      icon: Handshake },
    { value: "94%",    label: "Placement Success Rate",  icon: TrendingUp },
];

export default function StatsSection() {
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
        <section ref={sectionRef} className="bg-white border-y border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <p className="text-center text-xs text-gray-400 uppercase tracking-widest font-semibold mb-10">
                    Our Impact in Numbers
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`flex flex-col items-center text-center gap-2 group transition-all duration-500 ${
                                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                            }`}
                            style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
                        >
                            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-1 group-hover:bg-orange-100 transition-colors duration-200">
                                <stat.icon className="w-6 h-6 text-orange-500" strokeWidth={2.5} />
                            </div>

                            <span className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
                                {stat.value}
                            </span>

                            <span className="text-sm text-gray-500 font-medium max-w-[120px]">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
