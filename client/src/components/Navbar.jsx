import { Link, NavLink } from "react-router-dom";
import { Zap } from "lucide-react";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 ${
      isActive
        ? "text-yellow-400"
        : "text-zinc-300 hover:text-yellow-400"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-wide text-white"
        >
          <span>ICHINOKATA</span>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/explore" className={navLinkClass}>
            Forge
          </NavLink>

          <NavLink to="/flashcards" className={navLinkClass}>
            Flashcards
          </NavLink>
        </div>

        {/* CTA */}
        <Link
          to="/explore"
          className="rounded-xl bg-yellow-400 px-5 py-2.5 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-300"
        >
          Get Started
        </Link>
      </nav>
    </header>
  );
}