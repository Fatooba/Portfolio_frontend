import { useEffect, useState } from "react";


const roles = [
  "Data Scientist",
  "React Specialist",
  "Python Developer",
  "Full Stack Developer",
];

const codeLines = [
  { indent: 0, tokens: [{ t: "keyword", v: "class " }, { t: "name", v: "Developer" }, { t: "dim", v: ":" }] },
  { indent: 1, tokens: [{ t: "prop", v: "name" },     { t: "dim", v: " = " }, { t: "str", v: '"Fatooba Rind"' }] },
  { indent: 1, tokens: [{ t: "prop", v: "role" },     { t: "dim", v: " = " }, { t: "str", v: '"Full Stack Dev"' }] },
  { indent: 1, tokens: [{ t: "prop", v: "location" }, { t: "dim", v: " = " }, { t: "str", v: '"Pakistan 🌍"' }] },
  { indent: 1, tokens: [{ t: "prop", v: "skills" },   { t: "dim", v: " = [" }] },
  { indent: 2, tokens: [{ t: "str", v: '"React"' },   { t: "dim", v: "," }] },
  { indent: 2, tokens: [{ t: "str", v: '"Python"' },  { t: "dim", v: "," }] },
  { indent: 2, tokens: [{ t: "str", v: '"Data Science"' }] },
  { indent: 1, tokens: [{ t: "dim", v: "]" }] },
  { indent: 1, tokens: [{ t: "prop", v: "status" }, { t: "dim", v: " = " }, { t: "green", v: '"open_to_work"' }] },
];

const tokenColor = {
  keyword: "#7ab8ff",
  name:    "#e8f4ff",
  prop:    "#a8d4ff",
  str:     "#c4b5fd",
  dim:     "rgba(140,180,255,0.4)",
  green:   "#4ade80",
};

function CodeCard() {
  return (
    <div style={{
      width: "100%",
      borderRadius: "16px",
      overflow: "hidden",
      background: "rgba(6,14,55,0.75)",
      border: "1px solid rgba(60,100,220,0.28)",
      backdropFilter: "blur(20px)",
      boxShadow: "0 8px 50px rgba(20,50,200,0.2), inset 0 1px 0 rgba(100,150,255,0.06)",
    }}>

      {/* Title bar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 16px",
        background: "rgba(5,10,45,0.65)",
        borderBottom: "1px solid rgba(50,90,200,0.22)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {[["#ff5f57","#ff5f5766"],["#febc2e","#febc2e66"],["#28c840","#28c84066"]].map(([bg, sh], i) => (
            <div key={i} style={{ width: "11px", height: "11px", borderRadius: "50%", background: bg, boxShadow: `0 0 6px ${sh}` }} />
          ))}
        </div>
        <div style={{ display: "flex", gap: "2px" }}>
          {["fatooba.py", "skills.js"].map((f, i) => (
            <div key={i} style={{
              padding: "3px 12px",
              borderRadius: "6px 6px 0 0",
              background: i === 0 ? "rgba(30,60,160,0.4)" : "transparent",
              border: i === 0 ? "1px solid rgba(60,100,220,0.28)" : "1px solid transparent",
              borderBottom: "none",
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: "0.68rem", letterSpacing: "0.06em",
              color: i === 0 ? "rgba(160,205,255,0.8)" : "rgba(100,140,200,0.35)",
            }}>
              {f}
            </div>
          ))}
        </div>
        <span style={{ fontFamily: "'Courier New', monospace", fontSize: "0.65rem", color: "rgba(80,120,200,0.35)" }}>
          Ln 1, Col 1
        </span>
      </div>

      {/* Code body */}
      <div style={{ display: "flex", padding: "14px 0 10px" }}>
        {/* Line numbers */}
        <div style={{
          display: "flex", flexDirection: "column", alignItems: "flex-end",
          padding: "0 12px 0 14px",
          borderRight: "1px solid rgba(50,90,180,0.15)",
          minWidth: "38px",
        }}>
          {codeLines.map((_, i) => (
            <span key={i} style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "0.7rem", lineHeight: "1.85",
              color: "rgba(80,120,200,0.3)",
              userSelect: "none",
            }}>
              {i + 1}
            </span>
          ))}
        </div>
        {/* Code lines */}
        <div style={{ padding: "0 8px", flex: 1, textAlign: "left"}}>
          {codeLines.map((line, li) => (
            <div key={li} style={{
              fontFamily: "'Courier New', monospace",
              fontSize: "0.76rem", lineHeight: "1.85",
              paddingLeft: `${line.indent * 16}px`,
            }}>
              {line.tokens.map((tok, ti) => (
                <span key={ti} style={{ color: tokenColor[tok.t] }}>{tok.v}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Terminal bar */}
      <div style={{
        display: "flex", alignItems: "center", gap: "8px",
        padding: "7px 16px",
        background: "rgba(3,8,35,0.55)",
        borderTop: "1px solid rgba(50,90,180,0.15)",
      }}>
        <span style={{ color: "#4ade80", fontFamily: "'Courier New', monospace", fontSize: "0.68rem" }}>▶</span>
        <span style={{ color: "rgba(100,150,220,0.5)", fontFamily: "'Courier New', monospace", fontSize: "0.68rem" }}>
          python fatooba.py
        </span>
        <span style={{ marginLeft: "auto", color: "#4ade80", fontFamily: "'Courier New', monospace", fontSize: "0.68rem" }}>
          ✓ all systems go
        </span>
      </div>

      {/* VS Code status bar */}
      <div style={{
        display: "flex", alignItems: "center", gap: "14px",
        padding: "4px 14px",
        background: "rgba(26,79,214,0.38)",
        borderTop: "1px solid rgba(50,90,200,0.2)",
      }}>
        {["⎇  main", "Python 3.11", "UTF-8", "✓ 0 errors"].map((item, i) => (
          <span key={i} style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: "0.62rem", letterSpacing: "0.06em",
            color: "rgba(180,210,255,0.6)",
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;
    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => { setDisplay(current.slice(0, charIdx)); setCharIdx(c => c + 1); }, speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => { setDisplay(current.slice(0, charIdx)); setCharIdx(c => c - 1); }, speed / 2);
    } else {
      setDeleting(false);
      setWordIdx(w => (w + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function Hero() {
  const role = useTypewriter(roles);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const fadeUp = (delay = 0) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? "translateY(0)" : "translateY(30px)",
  transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
});

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative z-10 px-6 "
      style={{ paddingTop: "80px" }}
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16">

        {/* ── Left: Text ── */}
        <div
          className="flex-1 flex flex-col gap-6 max-w-xl text-left"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >

          {/* Name */}
          <div>
            <p
              className="text-sm tracking-widest uppercase mb-2"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                color: "rgba(160, 200, 255, 0.45)",
                letterSpacing: "0.2em",
              }}
            >
              Hello, I'm
            </p>
            <h1
              className="text-5xl lg:text-7xl font-black leading-none"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                // Ice blue → soft white → light periwinkle — matches the galaxy bg perfectly
                background: "linear-gradient(135deg, #e8f4ff 0%, #a8d4ff 45%, #c4b5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.02em",
                filter: "drop-shadow(0 0 30px rgba(100, 160, 255, 0.25))",
              }}
            >
              Fatooba Rind
            </h1>
          </div>

          {/* Typewriter */}
          <div className="flex items-center gap-3 h-10 ">
            <div
              className="w-8 h-px"
              style={{ background: "rgba(100, 160, 255, 0.55)" }}
            />
            <span
              className="text-xl lg:text-2xl font-medium"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                color: "#7ab8ff",
                textShadow: "0 0 22px rgba(100, 170, 255, 0.55)",
              }}
            >
              {role}
              <span
                className="inline-block w-0.5 h-5 ml-1 align-middle animate-pulse"
                style={{ background: "#7ab8ff" }}
              />
            </span>
          </div>

          {/* Description */}
          <p
            className="text-base leading-relaxed max-w-lg "
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "rgba(180, 215, 255, 0.55)",
              lineHeight: "1.85",
            }}
          >
            I craft immersive digital experiences that blend clean code with
            stunning visuals. Passionate about building products that live at
            the intersection of design and technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-2 ">
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                background: "linear-gradient(135deg, #1a4fd6, #4f8fff)",
                color: "#e8f4ff",
                boxShadow: "0 0 28px rgba(60, 120, 255, 0.4), inset 0 1px 0 rgba(255,255,255,0.12)",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 45px rgba(80, 150, 255, 0.65), inset 0 1px 0 rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 28px rgba(60, 120, 255, 0.4), inset 0 1px 0 rgba(255,255,255,0.12)";
              }}
            >
              View Projects
            </button>

            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold transition-all duration-300 hover:scale-105"
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                border: "1px solid rgba(100, 160, 255, 0.4)",
                color: "#a8d4ff",
                background: "rgba(30, 70, 180, 0.1)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 22px rgba(80, 150, 255, 0.3)";
                e.currentTarget.style.borderColor = "rgba(140, 190, 255, 0.65)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.borderColor = "rgba(100, 160, 255, 0.4)";
              }}
            >
              Contact Me
            </button>
          </div>
        </div>      
              
        {/* ══ RIGHT: Code card ══ */}
        <div className="hidden lg:flex flex-col gap-4 flex-shrink-0 mr-20" style={{ ...fadeUp(0.3), width: "420px" }}>

          <CodeCard />

          {/* Mini stat pills */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
            {[
              { val: "10+", lbl: "Projects"  },
              { val: "1.5+",  lbl: "Yrs Exp"   },
              { val: "5+",  lbl: "Tech Stack" },
            ].map((s, i) => (
              <div key={i} style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                padding: "12px 0", borderRadius: "12px",
                background: "rgba(10,28,100,0.2)",
                border: "1px solid rgba(55,90,190,0.18)",
                backdropFilter: "blur(10px)",
              }}>
                <span style={{ fontFamily: "'Orbitron', sans-serif", color: "#7ab8ff", fontSize: "1.05rem", fontWeight: 700, textShadow: "0 0 12px rgba(120,184,255,0.4)" }}>
                  {s.val}
                </span>
                <span style={{ fontFamily: "'Rajdhani', sans-serif", color: "rgba(120,168,255,0.38)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: "2px" }}>
                  {s.lbl}
                </span>
              </div>
            ))}
          </div>
        </div>

      
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}