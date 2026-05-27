type BadgeVariant = "orange" | "green" | "blue" | "gray";

interface BadgeProps {
    label: string;
    variant?: BadgeVariant;
    className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
    orange: "bg-orange-100 text-orange-700",
    green:  "bg-emerald-100 text-emerald-700",
    blue:   "bg-blue-100 text-blue-700",
    gray:   "bg-gray-100 text-gray-600",
};

export default function Badge({ label, variant = "orange", className = "" }: BadgeProps) {
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}>
            {label}
        </span>
    );
}
