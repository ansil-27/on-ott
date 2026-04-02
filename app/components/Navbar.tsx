import Link from "next/link";
import { MdOutlineLocalMovies } from "react-icons/md";
import NavLinks from "./NavLinks";

export default function Navbar() {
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

            {/* NavLinks handles both desktop and mobile */}
            <NavLinks />
          </div>
        </div>
      </header>
      {/* Spacer for fixed header */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}