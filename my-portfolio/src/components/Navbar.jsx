import { useEffect, useState } from "react";

const links = ["Home", "Skills", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(4, 7, 26, 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(100, 160, 255, 0.15)" : "none",
        boxShadow: scrolled ? "0 0 40px rgba(60, 120, 255, 0.08)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{
              background: "linear-gradient(135deg, #1a4fd6, #4f8fff)",
              boxShadow: "0 0 16px rgba(79, 143, 255, 0.55)",
            }}
          >
            ✦
          </div>
          <span
            className="text-lg font-bold tracking-wider"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background: "linear-gradient(90deg, #a8d4ff, #d0e8ff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Fatooba Rind
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm tracking-widest uppercase transition-all duration-300 relative group"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                color: "rgba(180, 215, 255, 0.65)",
                letterSpacing: "0.14em",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white"
                style={{ textShadow: "none" }}
                onMouseEnter={e => e.currentTarget.style.textShadow = "0 0 12px rgba(160,210,255,0.7)"}
                onMouseLeave={e => e.currentTarget.style.textShadow = "none"}
              >
                {link}
              </span>
              <span
                className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                style={{
                  background: "linear-gradient(90deg, #4f8fff, #a8d4ff)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Hire Me Button */}
        <button
          onClick={() => scrollTo("contact")}
          className="hidden md:block px-5 py-2 text-xs tracking-widest uppercase rounded-full transition-all duration-300 hover:scale-105"
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            border: "1px solid rgba(100, 160, 255, 0.45)",
            color: "#a8d4ff",
            background: "rgba(30, 80, 200, 0.12)",
            boxShadow: "0 0 18px rgba(60, 120, 255, 0.18)",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 0 28px rgba(80, 150, 255, 0.45)";
            e.currentTarget.style.background = "rgba(40, 90, 220, 0.28)";
            e.currentTarget.style.borderColor = "rgba(140, 190, 255, 0.7)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 0 18px rgba(60, 120, 255, 0.18)";
            e.currentTarget.style.background = "rgba(30, 80, 200, 0.12)";
            e.currentTarget.style.borderColor = "rgba(100, 160, 255, 0.45)";
          }}
        >
          Hire Me
        </button>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-6 h-0.5 transition-all duration-300"
              style={{
                background: "rgba(168, 212, 255, 0.8)",
                transform:
                  menuOpen && i === 0 ? "rotate(45deg) translate(4px, 4px)"
                  : menuOpen && i === 2 ? "rotate(-45deg) translate(4px, -4px)"
                  : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden transition-all duration-300 overflow-hidden"
        style={{
          maxHeight: menuOpen ? "300px" : "0",
          background: "rgba(4, 7, 26, 0.96)",
          backdropFilter: "blur(18px)",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left text-sm tracking-widest uppercase py-2"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                color: "rgba(168, 212, 255, 0.7)",
                borderBottom: "1px solid rgba(80, 130, 255, 0.12)",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}