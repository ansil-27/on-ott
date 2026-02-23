import Link from "next/link";
import { headers } from "next/headers";
import { MdOutlineLocalMovies } from "react-icons/md";

const NAV_LINKS = [
  { href: "/language/malayalam", label: "Malayalam" },
  { href: "/language/english", label: "English" },
  { href: "/language/korean", label: "Korean" },
  { href: "/language/japanese", label: "Japanese" },
  { href: "/featured/indian", label: "Indian" },
];

export default async function Navbar() {
  const headersList = await headers();
  const pathname = headersList.get("x-invoke-path") ?? headersList.get("x-pathname") ?? "";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-base-100/90 backdrop-blur-md border-b border-base-content/8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            >
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:scale-110 group-hover:shadow-primary/40 transition-all duration-300">
                <MdOutlineLocalMovies size={18} className="text-primary-content" />
              </div>
              <span className="text-lg font-black tracking-tight group-hover:text-primary transition-colors duration-200">
                on<span className="text-primary">OTT</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-primary text-primary-content shadow-md shadow-primary/20"
                        : "text-base-content/70 hover:text-base-content hover:bg-base-content/8"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu — pure CSS checkbox toggle */}
            <div className="md:hidden relative">
              <input type="checkbox" id="mobile-menu-toggle" className="peer hidden" />
              <label
                htmlFor="mobile-menu-toggle"
                className="btn btn-ghost btn-sm btn-circle hover:bg-base-content/10 cursor-pointer flex flex-col items-center justify-center gap-1"
                aria-label="Toggle menu"
              >
                <span className="block w-4 h-0.5 bg-current transition-all duration-300" />
                <span className="block w-4 h-0.5 bg-current transition-all duration-300" />
                <span className="block w-4 h-0.5 bg-current transition-all duration-300" />
              </label>

              {/* Dropdown */}
              <div className="peer-checked:max-h-96 peer-checked:opacity-100 max-h-0 opacity-0 overflow-hidden transition-all duration-300 ease-in-out fixed left-0 right-0">
                <nav
                  className="px-4 pb-4 pt-1 flex flex-col gap-1 bg-base-100/95 backdrop-blur-md border-t border-base-content/5 shadow-lg"
                  aria-label="Mobile navigation"
                >
                  {NAV_LINKS.map(({ href, label }) => {
                    const active = pathname === href;
                    return (
                      <Link
                        key={href}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          active
                            ? "bg-primary text-primary-content"
                            : "text-base-content/70 hover:text-base-content hover:bg-base-content/8"
                        }`}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </div>

          </div>
        </div>
      </header>

      <div className="h-16" />
    </>
  );
}