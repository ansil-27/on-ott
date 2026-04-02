"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MdMenu, MdClose } from "react-icons/md";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/language/malayalam", label: "Malayalam" },
    { href: "/language/hindi", label: "Hindi" },
    { href: "/language/english", label: "English" },
    { href: "/language/korean", label: "Korean" },
    { href: "/featured/indian", label: "Indian" },
];

export default function NavLinks() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
                {NAV_LINKS.map(({ href, label }) => {
                    const active = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${active
                                    ? "bg-primary text-primary-content shadow-md"
                                    : "text-base-content/70 hover:text-base-content hover:bg-base-content/10"
                                }`}
                        >
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {/* Mobile hamburger */}
            <div className="md:hidden">
                <button
                    onClick={() => setOpen((v) => !v)}
                    className="btn btn-ghost btn-sm btn-circle"
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    {open ? <MdClose size={20} /> : <MdMenu size={20} />}
                </button>

                {open && (
                    <div className="fixed inset-x-0 top-16 z-40 bg-base-100/98 backdrop-blur-md border-b border-base-content/10 shadow-xl">
                        <nav
                            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
                            aria-label="Mobile navigation"
                        >
                            {NAV_LINKS.map(({ href, label }) => {
                                const active = pathname === href;
                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={() => setOpen(false)}
                                        aria-current={active ? "page" : undefined}
                                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${active
                                                ? "bg-primary text-primary-content"
                                                : "text-base-content/70 hover:text-base-content hover:bg-base-content/10"
                                            }`}
                                    >
                                        {label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                )}
            </div>
        </>
    );
}
