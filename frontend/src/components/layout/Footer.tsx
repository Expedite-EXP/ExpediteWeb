import Link from "next/link";

import Logo from "@/components/ui/Logo";

const footerLinks = {
    Programs: [
        { href: "/admissions",  label: "Apply to Expedite" },
        { href: "/impact",      label: "Our Impact" },
        { href: "/jobs",        label: "Browse Jobs" },
    ],
    Company: [
        { href: "/about",   label: "About Us" },
        { href: "/contact", label: "Contact" },
        { href: "/blog",    label: "Blog" },
    ],
    Legal: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms",   label: "Terms of Use" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-200">
                    <div className="col-span-2 lg:col-span-1 flex flex-col gap-5">
                        <Logo href="/" height={28} withText={true}/>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            A non-profit founded in 2023, dedicated to connecting early college students
                            with career opportunities at multinational companies.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://www.linkedin.com/company/expedite-exp/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-orange-600 transition-colors duration-200 text-sm font-medium"
                            >
                                LinkedIn
                            </a>
                            <a
                                href="https://www.instagram.com/expedite.exp/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-500 hover:text-orange-600 transition-colors duration-200 text-sm font-medium"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([group, links]) => (
                        <div key={group} className="flex flex-col gap-4">
                            <h4 className="text-gray-900 text-sm font-semibold uppercase tracking-widest">
                                {group}
                            </h4>
                            <ul className="flex flex-col gap-3">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-500 hover:text-gray-900 text-sm transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} Expedite. All rights reserved.
                    </p>
                    <p className="text-gray-400 text-xs">
                        Based in Indonesia. Multinational impact.
                    </p>
                </div>
            </div>
        </footer>
    );
}
