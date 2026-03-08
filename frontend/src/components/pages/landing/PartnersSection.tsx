"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";

const LogoMarquee = dynamic(() => import("@/components/ui/LogoMarquee"), { ssr: false });

export default function PartnersSection() {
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
        <section ref={sectionRef} className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <span className="text-orange-600 text-sm font-semibold uppercase tracking-widest">
                        Our Partners
                    </span>
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mt-3">
                        Get Mentored by Professionals from Top Companies
                    </h2>
                    <p className="text-gray-500 text-base max-w-2xl mx-auto mt-3">
                        Connect with experienced mentors from leading companies across Indonesia and beyond
                    </p>
                </div>

                {isVisible && <LogoMarquee speed={45} className="w-full" />}
            </div>
        </section>
    );
}
