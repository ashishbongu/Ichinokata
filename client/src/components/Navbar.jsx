import { Link, NavLink } from "react-router-dom";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 ${
      isActive
        ? "text-yellow-400"
        : "text-zinc-300 hover:text-yellow-400"
    }`;

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold tracking-wider text-white"
        >
          
          ICHINOKATA
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-10 md:flex">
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

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute left-4 right-4 top-20 rounded-2xl border border-white/10 bg-black/80 p-6 backdrop-blur-xl md:hidden">

            <div className="flex flex-col gap-5">

              <NavLink
                to="/"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>

              <NavLink
                to="/explore"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Forge
              </NavLink>

              <NavLink
                to="/flashcards"
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                Flashcards
              </NavLink>

            </div>

          </div>
        )}
      </nav>
    </header>
  );
}