import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

import Container from "../ui/Container";
import { personal } from "../../data/personal";
import { navigation } from "../../data/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="text-3xl font-bold text-white"
          >
            {"<"}
            <span className="text-blue-400">
              {personal.shortName}
            </span>
            {"/>"}
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <li key={item.to}>
                <a
                  href={item.to}
                  className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Resume */}
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg bg-blue-500 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-600 lg:block"
          >
            Resume
          </a>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-white lg:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 lg:hidden">
          <Container>
            <div className="flex flex-col gap-6 py-6">
              {navigation.map((item) => (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg text-slate-300 hover:text-blue-400"
                >
                  {item.label}
                </a>
              ))}

              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-blue-500 px-4 py-3 text-center font-medium text-white hover:bg-blue-600"
              >
                Download Resume
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

export default Navbar;