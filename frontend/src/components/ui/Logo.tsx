import Link from "next/link";
import ExpediteSVG from "@/components/common/ExpediteSVG";

interface LogoProps {
    href?: string;
    className?: string;
    size?: "sm" | "md" | "lg";
    width?: number;
    height?: number;
    withText?: boolean;
}

const sizePresets: Record<"sm" | "md" | "lg", { width: number; height: number }> = {
    sm: { width: 80,  height: 24 },
    md: { width: 120, height: 36 },
    lg: { width: 160, height: 48 },
};

export default function Logo({ href, className = "", size = "md", width, height, withText = false }: LogoProps) {
    const preset = sizePresets[size];
    const resolvedWidth  = width  ?? preset.width;
    const resolvedHeight = height ?? preset.height;

    const textSize =
        resolvedHeight >= 44 ? "text-xl" :
        resolvedHeight >= 32 ? "text-lg" :
        resolvedHeight >= 24 ? "text-base" :
        "text-sm";

    const logoContent = (
        <span className={`inline-flex items-center gap-2 hover:opacity-90 transition-opacity ${className}`}>
            <ExpediteSVG
                width={resolvedWidth}
                height={resolvedHeight}
            />
            {withText && (
                <span className={`${textSize} font-semibold tracking-tight text-gray-900`}>
                    Expedite
                </span>
            )}
        </span>
    );

    if (href) {
        return (
            <Link href={href} className={className}>
                {logoContent}
            </Link>
        );
    }

    return logoContent;
}
