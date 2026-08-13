import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

import Container from "../ui/Container";
import Button from "../ui/Button";

import { personal } from "../../data/personal";
import { navigation } from "../../data/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "home",
        "about",
        "skills",
        "experience",
        "projects",
        "publication",
        "education",
        "contact",
      ];

      let currentSection = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (!element) return;

        const top = element.offsetTop - 120;

        if (window.scrollY >= top) {
          currentSection = section;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800 bg-slate-950/90 backdrop-blur-xl"
          : "bg-slate-950/70 backdrop-blur-md"
      }`}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between">

          {/* Logo */}

          <a
            href="#home"
            className="text-3xl font-bold tracking-tight"
          >
            {"<"}
            <span className="text-blue-400">
              {personal.shortName}
            </span>
            {"/>"}
          </a>

          {/* Desktop Navigation */}

          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => {
              const section = item.to.replace("#", "");
console.log(navigation);
              return (
                <li key={item.to}>
                  <a
                    href={item.to}
                    className={`relative text-sm font-medium transition-all duration-300 ${
                      activeSection === section
                        ? "text-blue-400"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {item.label}

                    <span
                      className={`absolute -bottom-2 left-0 h-0.5 rounded-full bg-blue-400 transition-all duration-300 ${
                        activeSection === section
                          ? "w-full"
                          : "w-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Resume */}

          <div className="hidden lg:block">
            <Button href={personal.resume}>
              Download Resume
            </Button>
          </div>

          {/* Mobile Toggle */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-white lg:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[500px] border-t border-slate-800 bg-slate-950"
            : "max-h-0"
        }`}
      >
        <Container>

          <div className="flex flex-col py-6">

            {navigation.map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={closeMenu}
                className="border-b border-slate-800 py-4 text-slate-300 transition hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}

            <Button
              href={personal.resume}
              className="mt-6 w-full"
            >
              Download Resume
            </Button>

          </div>

        </Container>
      </div>
    </header>
  );
};

export default Navbar;