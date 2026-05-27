"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/ui/Logo";
import { ChevronDown, X, Menu } from "lucide-react";

type NavChild = { href: string; label: string; description?: string; external?: boolean };
type NavLink  = { href?: string; label: string; children?: NavChild[] };

const navLinks: NavLink[] = [
    { href: "/", label: "Home" },
    {
        label: "About",
        children: [
            { href: "/about",      label: "About Us",   description: "Our mission and story"       },
            { href: "/admissions", label: "Admissions", description: "Join the Expedite program"   },
            // { href: "/impact",     label: "Impact",     description: "See what we have achieved"   },
        ],
    },
    {
        label: "Contact",
        children: [
            { href: "https://www.instagram.com/expedite.exp/",        label: "Instagram", description: "@expedite.exp",        external: true },
            { href: "https://www.linkedin.com/company/expedite-exp/", label: "LinkedIn",  description: "Expedite on LinkedIn", external: true },
        ],
    },
];

function ChevronDownIcon({ open }: { open?: boolean }) {
    return (
        <ChevronDown
            className={`ml-1 w-3.5 h-3.5 inline-block transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
            strokeWidth={2.5}
        />
    );
}

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);

    const toggleMobileSubmenu = (label: string) =>
        setOpenMobileMenu((prev) => (prev === label ? null : label));

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    <Logo href="/" height={32} />

                    <ul className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <li key={link.label} className="relative group">
                                {link.href ? (
                                    <Link
                                        href={link.href}
                                        className="relative text-gray-700 font-medium px-4 py-2 rounded-md hover:text-orange-600 transition-colors duration-200 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-0 after:bg-orange-600 after:rounded-full after:transition-all after:duration-300 hover:after:w-4/5"
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <span className="relative text-gray-700 font-medium px-4 py-2 rounded-md cursor-pointer select-none hover:text-orange-600 transition-colors duration-200 inline-flex items-center after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-0 after:bg-orange-600 after:rounded-full after:transition-all after:duration-300 group-hover:after:w-4/5">
                                        {link.label}
                                        <ChevronDownIcon />
                                    </span>
                                )}

                                {link.children && (
                                    <ul className="absolute left-0 top-full mt-2 min-w-[220px] bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 ease-out z-50 overflow-hidden">
                                        {link.children.map((child) => (
                                            <li key={child.href}>
                                                {child.external ? (
                                                    <a
                                                        href={child.href}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex flex-col px-4 py-3 hover:bg-orange-50 border-b border-gray-50 last:border-b-0 transition-colors duration-150 group/item"
                                                    >
                                                        <span className="text-sm font-semibold text-gray-800 group-hover/item:text-orange-600 transition-colors">
                                                            {child.label}
                                                        </span>
                                                        {child.description && (
                                                            <span className="text-xs text-gray-400 mt-0.5">
                                                                {child.description}
                                                            </span>
                                                        )}
                                                    </a>
                                                ) : (
                                                    <Link
                                                        href={child.href}
                                                        className="flex flex-col px-4 py-3 hover:bg-orange-50 border-b border-gray-50 last:border-b-0 transition-colors duration-150 group/item"
                                                    >
                                                        <span className="text-sm font-semibold text-gray-800 group-hover/item:text-orange-600 transition-colors">
                                                            {child.label}
                                                        </span>
                                                        {child.description && (
                                                            <span className="text-xs text-gray-400 mt-0.5">
                                                                {child.description}
                                                            </span>
                                                        )}
                                                    </Link>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}

                        <li>
                            <Link
                                href="/admissions"
                                className="ml-2 bg-orange-600 text-white font-semibold px-5 py-2 rounded-lg text-sm hover:bg-orange-700 hover:shadow-md active:scale-95 transition-all duration-200"
                            >
                                Become a Mentee
                            </Link>
                        </li>
                    </ul>

                    <div className="flex items-center gap-2 md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-gray-700 p-2 rounded-md hover:bg-gray-100 transition-colors duration-200 focus:outline-none"
                            aria-label="Toggle navigation menu"
                            aria-expanded={mobileMenuOpen}
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" strokeWidth={2} />
                            ) : (
                                <Menu className="w-6 h-6" strokeWidth={2} />
                            )}
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-100 py-3">
                        <ul className="flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    {link.href ? (
                                        <Link
                                            href={link.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="block text-gray-700 font-medium px-4 py-3 rounded-md hover:bg-gray-50 transition-colors duration-150"
                                        >
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => toggleMobileSubmenu(link.label)}
                                                className="w-full flex items-center justify-between text-gray-700 font-medium px-4 py-3 rounded-md hover:bg-gray-50 transition-colors duration-150"
                                            >
                                                {link.label}
                                                <ChevronDownIcon open={openMobileMenu === link.label} />
                                            </button>
                                            {openMobileMenu === link.label && link.children && (
                                                <ul className="mt-1 ml-4 border-l-2 border-gray-200 pl-3 flex flex-col gap-1">
                                                    {link.children.map((child) => (
                                                        <li key={child.href}>
                                                            {child.external ? (
                                                                <a
                                                                    href={child.href}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    onClick={() => { setMobileMenuOpen(false); setOpenMobileMenu(null); }}
                                                                    className="block text-gray-500 text-sm font-medium px-3 py-2 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150"
                                                                >
                                                                    {child.label}
                                                                </a>
                                                            ) : (
                                                                <Link
                                                                    href={child.href}
                                                                    onClick={() => { setMobileMenuOpen(false); setOpenMobileMenu(null); }}
                                                                    className="block text-gray-500 text-sm font-medium px-3 py-2 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150"
                                                                >
                                                                    {child.label}
                                                                </Link>
                                                            )}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </>
                                    )}
                                </li>
                            ))}
                            <li className="pt-2 px-4">
                                <Link
                                    href="/admissions"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-center bg-orange-600 text-white font-semibold px-5 py-3 rounded-lg hover:bg-orange-700 transition-colors duration-200"
                                >
                                    Become a Mentee
                                </Link>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}
