"use client";

import Image from "next/image";

interface Logo {
    name: string;
    src: string;
    width: number;
    height: number;
}

const logos: Logo[] = [
    { name: "Google",        src: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Google_Favicon_2025.svg",           width: 96,  height: 40 },
    { name: "P&G",           src: "https://upload.wikimedia.org/wikipedia/commons/8/85/Procter_%26_Gamble_logo.svg",       width: 96,  height: 40 },
    { name: "Unilever",      src: "https://cdn.simpleicons.org/unilever",         width: 96,  height: 40 },
    { name: "Siemens",       src: "https://cdn.simpleicons.org/siemens",          width: 80,  height: 40 },
    { name: "EY",            src: "https://cdn.simpleicons.org/buildkite",        width: 70,  height: 40 },
    { name: "Bank BRI",      src: "https://upload.wikimedia.org/wikipedia/commons/2/2e/BRI_2020.svg",            width: 70, height: 35 },
];

interface LogoMarqueeProps {
    speed?: number;
    className?: string;
}

export default function LogoMarquee({ speed = 40, className = "" }: LogoMarqueeProps) {
    const rendered = logos.map((logo, i) => (
        <div
            key={`${logo.name}-${i}`}
            className="flex items-center justify-center h-10 px-8 shrink-0 opacity-60 hover:opacity-100 transition-all duration-300"
        >
            <Image
                src={logo.src}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className="h-7 w-auto object-contain max-w-none"
                loading="lazy"
                unoptimized
            />
        </div>
    ));

    return (
        <div
            className={`marquee-container relative overflow-hidden ${className}`}
            style={{ "--marquee-speed": `${speed}s` } as React.CSSProperties}
        >
            <div className="marquee-track flex w-max">
                <div className="marquee-scroll flex shrink-0">{rendered}{rendered}{rendered}</div>
            </div>
        </div>
    );
}
