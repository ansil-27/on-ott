import Link from "next/link";
import { MdOutlineLocalMovies } from "react-icons/md";

const LANGUAGE_LINKS = [
    { href: "/language/malayalam", label: "Malayalam" },
    { href: "/language/hindi", label: "Hindi" },
    { href: "/language/tamil", label: "Tamil" },
    { href: "/language/telugu", label: "Telugu" },
    { href: "/language/kannada", label: "Kannada" },
    { href: "/language/english", label: "English" },
    { href: "/language/korean", label: "Korean" },
    { href: "/language/japanese", label: "Japanese" },
    { href: "/language/bengali", label: "Bengali" },
    { href: "/language/gujarati", label: "Gujarati" },
    { href: "/language/marathi", label: "Marathi" },
    { href: "/language/spanish", label: "Spanish" },
];

const FEATURED_LINKS = [
    { href: "/featured/indian", label: "Indian Movies" },
    { href: "/featured/top-rated", label: "Top Rated" },
    { href: "/featured/trending-now", label: "Trending Now" },
];

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-base-200 border-t border-base-content/10 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div className="space-y-3">
                        <Link href="/" className="flex items-center gap-2 w-fit">
                            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-md">
                                <MdOutlineLocalMovies size={18} className="text-primary-content" />
                            </div>
                            <span className="text-lg font-black">
                                on<span className="text-primary">OTT</span>
                            </span>
                        </Link>
                        <p className="text-sm text-base-content/60 leading-relaxed max-w-xs">
                            Discover top-rated, trending, and curated movies across all major OTT platforms and languages.
                        </p>
                        <p className="text-xs text-base-content/35">
                            Not affiliated with any OTT platform. For informational purposes only.
                        </p>
                    </div>

                    {/* Languages */}
                    <div>
                        <h3 className="font-bold text-xs uppercase tracking-widest text-base-content/40 mb-4">
                            By Language
                        </h3>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                            {LANGUAGE_LINKS.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="text-sm text-base-content/65 hover:text-primary transition-colors duration-150"
                                >
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Featured */}
                    <div>
                        <h3 className="font-bold text-xs uppercase tracking-widest text-base-content/40 mb-4">
                            Featured
                        </h3>
                        <div className="flex flex-col gap-2">
                            {FEATURED_LINKS.map(({ href, label }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className="text-sm text-base-content/65 hover:text-primary transition-colors duration-150"
                                >
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-base-content/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-base-content/35">
                    <span>© {year} onOTT. All rights reserved.</span>
                    <span>Powered by TMDB</span>
                </div>
            </div>
        </footer>
    );
}
