import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size    = "sm" | "md" | "lg";

interface ButtonProps {
    children: ReactNode;
    variant?: Variant;
    size?: Size;
    href?: string;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
    primary:   "bg-orange-600 text-white hover:bg-orange-700 shadow-sm hover:shadow-md",
    secondary: "bg-white text-orange-600 hover:bg-orange-50 shadow-sm hover:shadow-md border border-orange-200",
    ghost:     "bg-transparent text-orange-600 hover:bg-orange-50",
    outline:   "bg-transparent text-gray-900 border border-gray-300 hover:bg-gray-50",
};

const sizeClasses: Record<Size, string> = {
    sm: "text-sm px-4 py-2",
    md: "text-sm px-5 py-2.5",
    lg: "text-base px-7 py-3.5",
};

export default function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    onClick,
    className = "",
    type = "button",
    disabled = false,
}: ButtonProps) {
    const base = `
        inline-flex items-center justify-center gap-2 font-semibold rounded-lg
        transition-all duration-200 active:scale-95 cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2
        disabled:opacity-50 disabled:pointer-events-none
        ${variantClasses[variant]} ${sizeClasses[size]} ${className}
    `;

    if (href) {
        return <Link href={href} className={base}>{children}</Link>;
    }

    return (
        <button type={type} onClick={onClick} disabled={disabled} className={base}>
            {children}
        </button>
    );
}
