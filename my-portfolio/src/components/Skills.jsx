import { useEffect, useRef, useState } from "react";
import { FaReact, FaNodeJs, FaGitAlt, FaFigma, FaDocker, FaPython, FaCode, FaServer, FaTools } from "react-icons/fa";
import { SiJavascript, SiTypescript, SiMongodb, SiTailwindcss, SiExpress } from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend",
    icon: <FaCode style={{ color: "#4f8fff", fontSize: "1.2rem" }} />,
    color: "#4f8fff",
    skills: [
      { name: "React.js",     level: 90 },
      { name: "JavaScript",   level: 88 },
      { name: "Tailwind CSS", level: 85 },
      { name: "HTML / CSS",   level: 95 },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer style={{ color: "#7ab8ff", fontSize: "1.2rem" }} />,
    color: "#7ab8ff",
    skills: [
      { name: "Node.js",    level: 75 },
      { name: "Express.js", level: 70 },
      { name: "MongoDB",    level: 68 },
      { name: "REST APIs",  level: 80 },
    ],
  },
  {
    title: "Tools",
    icon: <FaTools style={{ color: "#a8d4ff", fontSize: "1.2rem" }} />,
    color: "#a8d4ff",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "Figma",        level: 72 },
      { name: "VS Code",      level: 95 },
      { name: "Docker",       level: 55 },
    ],
  },
];

const techIcons = [
  { name: "React",       icon: <FaReact         style={{ color: "#61DAFB", fontSize: "1.1rem" }} /> },
  { name: "JavaScript",  icon: <SiJavascript    style={{ color: "#F7DF1E", fontSize: "1.1rem" }} /> },
  { name: "TypeScript",  icon: <SiTypescript    style={{ color: "#3178C6", fontSize: "1.1rem" }} /> },
  { name: "Node.js",     icon: <FaNodeJs        style={{ color: "#68A063", fontSize: "1.1rem" }} /> },
  { name: "MongoDB",     icon: <SiMongodb       style={{ color: "#47A248", fontSize: "1.1rem" }} /> },
  { name: "Tailwind",    icon: <SiTailwindcss   style={{ color: "#38BDF8", fontSize: "1.1rem" }} /> },
  { name: "Git",         icon: <FaGitAlt        style={{ color: "#F05032", fontSize: "1.1rem" }} /> },
  { name: "Figma",       icon: <FaFigma         style={{ color: "#A259FF", fontSize: "1.1rem" }} /> },
  { name: "Docker",      icon: <FaDocker        style={{ color: "#2496ED", fontSize: "1.1rem" }} /> },
  { name: "Python",      icon: <FaPython        style={{ color: "#3776AB", fontSize: "1.1rem" }} /> },
];

function SkillBar({ name, level, animate, color }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            color: "rgba(180, 215, 255, 0.8)",
            fontSize: "0.88rem",
            letterSpacing: "0.06em",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: "'Orbitron', sans-serif",
            color: color,
            fontSize: "0.7rem",
            textShadow: `0 0 10px ${color}88`,
          }}
        >
          {level}%
        </span>
      </div>

      {/* Track */}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{
          height: "5px",
          background: "rgba(60, 100, 200, 0.12)",
          border: "1px solid rgba(80, 140, 255, 0.1)",
        }}
      >
        {/* Fill */}
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animate ? `${level}%` : "0%",
            background: `linear-gradient(90deg, #1a4fd6, ${color})`,
            boxShadow: `0 0 10px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [animate, setAnimate]     = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen relative z-10 py-28 px-6"
    >
      {/* Nebula glows */}
      <div className="absolute pointer-events-none" style={{ width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(30,80,200,0.07) 0%, transparent 70%)", top: "20%", right: "-10%", filter: "blur(80px)" }} />
      <div className="absolute pointer-events-none" style={{ width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(20,50,160,0.06) 0%, transparent 70%)", bottom: "10%", left: "-5%", filter: "blur(60px)" }} />

      <div className="max-w-6xl mx-auto">

        {/* ── Section Header ── */}
        <div
          className="flex flex-col items-center gap-3 mb-10 text-center"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span
            className="text-xs tracking-widest uppercase px-4 py-1.5 rounded-full"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              border: "1px solid rgba(80, 140, 255, 0.28)",
              background: "rgba(20, 60, 180, 0.08)",
              color: "rgba(160, 210, 255, 0.8)",
              letterSpacing: "0.2em",
            }}
          >
            ✦ My Arsenal
          </span>

          <h2
            className="text-4xl lg:text-5xl font-black"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background: "linear-gradient(135deg, #e8f4ff 0%, #a8d4ff 50%, #c4b5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 25px rgba(100, 160, 255, 0.2))",
            }}
          >
            SKILL SET
          </h2>

          {/* Divider */}
          <div className="flex items-center gap-3 mt-1">
            <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(80,140,255,0.5))" }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4f8fff", boxShadow: "0 0 6px #4f8fff" }} />
            <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, rgba(80,140,255,0.5), transparent)" }} />
          </div>

          <p
            className="text-sm max-w-md mt-1"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              color: "rgba(160, 200, 255, 0.45)",
              lineHeight: "1.8",
            }}
          >
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>

        {/* ── Skill Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {skillCategories.map((cat, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-5 cursor-default"
              style={{
                background: activeCard === i
                  ? "linear-gradient(135deg, rgba(20,60,180,0.18) 0%, rgba(30,70,200,0.1) 100%)"
                  : "linear-gradient(135deg, rgba(15,40,140,0.1) 0%, rgba(20,50,160,0.05) 100%)",
                border: activeCard === i
                  ? "1px solid rgba(80, 140, 255, 0.4)"
                  : "1px solid rgba(60, 100, 200, 0.15)",
                backdropFilter: "blur(14px)",
                boxShadow: activeCard === i
                  ? "0 10px 50px rgba(40, 100, 255, 0.14), inset 0 1px 0 rgba(120,180,255,0.06)"
                  : "0 0 20px rgba(20, 50, 180, 0.04)",
                transform: activeCard === i ? "translateY(-4px)" : "translateY(0)",
                opacity: animate ? 1 : 0,
                transition: "opacity 0.7s ease, transform 0.4s ease, border 0.3s ease, box-shadow 0.3s ease, background 0.3s ease",
                transitionDelay: `${i * 0.12}s`,
              }}
              onMouseEnter={() => setActiveCard(i)}
              onMouseLeave={() => setActiveCard(null)}
            >
              {/* Card header */}
              <div className="flex items-center gap-3">

                {/* Icon box — now renders React Icon JSX */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(20, 55, 160, 0.18)",
                    border: "1px solid rgba(80, 140, 255, 0.2)",
                    boxShadow: activeCard === i ? `0 0 16px ${cat.color}33` : "none",
                    transition: "box-shadow 0.3s ease",
                  }}
                >
                  {cat.icon}
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: "'Orbitron', sans-serif",
                      color: cat.color,
                      fontSize: "1rem",
                      letterSpacing: "0.08em",
                      textShadow: activeCard === i ? `0 0 16px ${cat.color}66` : "none",
                      transition: "text-shadow 0.3s ease",
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Rajdhani', sans-serif",
                      color: "rgba(140, 185, 255, 0.35)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {cat.skills.length} technologies
                  </p>
                </div>

                {/* Glow dot */}
                <div className="ml-auto">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: cat.color,
                      boxShadow: `0 0 ${activeCard === i ? "10px" : "4px"} ${cat.color}`,
                      transition: "box-shadow 0.3s ease",
                    }}
                  />
                </div>
              </div>

              {/* Separator */}
              <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(80,140,255,0.2), transparent)" }} />

              {/* Skill bars */}
              <div className="flex flex-col gap-4">
                {cat.skills.map((sk, j) => (
                  <SkillBar key={j} name={sk.name} level={sk.level} animate={animate} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Tech Icon Pills ── */}
        <div
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
          }}
        >
          <p
            className="text-center mb-5 text-xs tracking-widest uppercase"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              color: "rgba(120, 170, 255, 0.35)",
              letterSpacing: "0.2em",
            }}
          >
            Also familiar with
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {techIcons.map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full cursor-default"
                style={{
                  background: "rgba(15, 40, 140, 0.1)",
                  border: "1px solid rgba(60, 100, 200, 0.18)",
                  backdropFilter: "blur(8px)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background  = "rgba(25, 65, 180, 0.2)";
                  e.currentTarget.style.borderColor = "rgba(100, 160, 255, 0.4)";
                  e.currentTarget.style.boxShadow   = "0 0 18px rgba(60, 120, 255, 0.18)";
                  e.currentTarget.style.transform   = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background  = "rgba(15, 40, 140, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(60, 100, 200, 0.18)";
                  e.currentTarget.style.boxShadow   = "none";
                  e.currentTarget.style.transform   = "translateY(0)";
                }}
              >
                {/* React Icon renders here */}
                <span className="flex items-center justify-center">
                  {tech.icon}
                </span>

                <span
                  style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    color: "rgba(160, 205, 255, 0.7)",
                    fontSize: "0.82rem",
                    letterSpacing: "0.06em",
                  }}
                >
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}