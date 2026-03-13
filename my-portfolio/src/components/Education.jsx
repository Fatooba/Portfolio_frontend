import { useEffect, useRef, useState } from "react";
import { FaGraduationCap, FaLaptopCode, FaUniversity } from "react-icons/fa";
import { SiCoursera } from "react-icons/si";
import { HiAcademicCap } from "react-icons/hi";

const education = [
  {
    degree: "Bachelor of Software Engineering",
    institution: "Mehran University of Engineering and Technology",
    period: "2023 — 2027",
    status: "In Progress",
    description:
      "Focused on software engineering, data structures, algorithms, and web technologies. Graduated with distinction.",
    subjects: ["DSA", "Web Dev", "Databases", "OS", "AI"],
    icon: <FaUniversity />,
    accentColor: "#4f8fff",
  },
  {
    degree: "Full Stack Web Development",
    institution: "Online Platform / Bootcamp",
    period: "2025",
    status: "Completed",
    description:
      "Intensive program covering React, Node.js, MongoDB, REST APIs, and deployment best practices.",
    subjects: ["React", "Node.js", "MongoDB", "REST APIs"],
    icon: <FaLaptopCode />,
    accentColor: "#7ab8ff",
  },
  {
    degree: "Intermediate — Pre Engineering",
    institution: "Government Degree Collage Dadu",
    period: "2021 — 2023",
    status: "Completed",
    description:
      "Completed pre-engineering with focus on Mathematics and Physics. Built strong analytical and problem-solving skills.",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    icon: <HiAcademicCap />,
    accentColor: "#a8d4ff",
  },
];

export default function Education() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="min-h-screen relative z-10 py-28 px-6"
    >
      {/* Nebula glows */}
      <div className="absolute pointer-events-none" style={{ width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(30,80,200,0.08) 0%, transparent 70%)", top: "15%", right: "-10%", filter: "blur(80px)" }} />
      <div className="absolute pointer-events-none" style={{ width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(20,50,160,0.07) 0%, transparent 70%)", bottom: "20%", left: "-5%", filter: "blur(70px)" }} />

      <div className="max-w-5xl mx-auto">

        {/* ── Header ── */}
        <div
          className="flex flex-col items-center gap-3 mb-16 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span
            className="text-xs tracking-widest uppercase px-4 py-1.5 rounded-full"
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              border: "1px solid rgba(80,140,255,0.28)",
              background: "rgba(20,60,180,0.08)",
              color: "rgba(160,210,255,0.8)",
              letterSpacing: "0.2em",
            }}
          >
            ✦ My Journey
          </span>

          <h2
            className="text-4xl lg:text-5xl font-black"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background: "linear-gradient(135deg, #e8f4ff 0%, #a8d4ff 50%, #c4b5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 25px rgba(100,160,255,0.2))",
            }}
          >
            EDUCATION
          </h2>

          <div className="flex items-center gap-3">
            <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(80,140,255,0.5))" }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4f8fff", boxShadow: "0 0 6px #4f8fff" }} />
            <div className="w-12 h-px" style={{ background: "linear-gradient(90deg, rgba(80,140,255,0.5), transparent)" }} />
          </div>

          <p style={{ fontFamily: "'Exo 2', sans-serif", color: "rgba(160,200,255,0.45)", fontSize: "0.88rem", lineHeight: "1.8", maxWidth: "400px" }}>
            My academic background and the learning path that shaped my skills.
          </p>
        </div>

        {/* ── Timeline ── */}
        <div className="relative">

          {/* Vertical line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: "linear-gradient(180deg, transparent 0%, rgba(79,143,255,0.35) 10%, rgba(79,143,255,0.35) 90%, transparent 100%)",
            }}
          />

          <div className="flex flex-col gap-8">
            {education.map((edu, i) => (
              <div
                key={i}
                className="relative flex gap-6 md:gap-10 group"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateX(0)" : "translateX(-30px)",
                  transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s`,
                }}
                onMouseEnter={() => setActiveIdx(i)}
                onMouseLeave={() => setActiveIdx(null)}
              >
                {/* ── Timeline node ── */}
                <div className="hidden md:flex flex-col items-center flex-shrink-0" style={{ width: "64px" }}>
                  {/* Icon circle */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl z-10 transition-all duration-300"
                    style={{
                      background: activeIdx === i
                        ? `linear-gradient(135deg, ${edu.accentColor}30, ${edu.accentColor}15)`
                        : "rgba(15, 40, 140, 0.2)",
                      border: activeIdx === i
                        ? `1px solid ${edu.accentColor}66`
                        : "1px solid rgba(60,100,200,0.2)",
                      color: edu.accentColor,
                      boxShadow: activeIdx === i
                        ? `0 0 24px ${edu.accentColor}33`
                        : "none",
                      fontSize: "1.3rem",
                    }}
                  >
                    {edu.icon}
                  </div>
                </div>

                {/* ── Card ── */}
                <div
                  className="flex-1 rounded-2xl p-6 relative overflow-hidden cursor-default"
                  style={{
                    background: activeIdx === i
                      ? "linear-gradient(135deg, rgba(20,60,180,0.18) 0%, rgba(30,70,200,0.1) 100%)"
                      : "linear-gradient(135deg, rgba(15,40,140,0.1) 0%, rgba(20,50,160,0.05) 100%)",
                    border: activeIdx === i
                      ? `1px solid ${edu.accentColor}55`
                      : "1px solid rgba(60,100,200,0.15)",
                    backdropFilter: "blur(14px)",
                    boxShadow: activeIdx === i
                      ? `0 12px 50px rgba(40,100,255,0.12), inset 0 1px 0 rgba(120,180,255,0.05)`
                      : "0 0 20px rgba(20,50,180,0.04)",
                    transform: activeIdx === i ? "translateY(-3px)" : "translateY(0)",
                    transition: "all 0.35s ease",
                  }}
                >
                  {/* Card inner glow */}
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      width: "250px", height: "250px",
                      borderRadius: "50%",
                      background: `radial-gradient(circle, ${edu.accentColor}10 0%, transparent 70%)`,
                      top: "-60px", right: "-30px",
                      filter: "blur(30px)",
                      opacity: activeIdx === i ? 1 : 0.3,
                      transition: "opacity 0.35s ease",
                    }}
                  />

                  <div className="relative z-10 flex flex-col gap-4">

                    {/* Top row: title + period badge */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {/* Mobile icon */}
                        <div
                          className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: "rgba(15,40,140,0.2)", border: "1px solid rgba(60,100,200,0.2)", color: edu.accentColor, fontSize: "1rem" }}
                        >
                          {edu.icon}
                        </div>

                        <div>
                          <h3
                            style={{
                              fontFamily: "'Orbitron', sans-serif",
                              color: edu.accentColor,
                              fontSize: "0.95rem",
                              letterSpacing: "0.04em",
                              lineHeight: "1.4",
                              textShadow: activeIdx === i ? `0 0 18px ${edu.accentColor}55` : "none",
                              transition: "text-shadow 0.3s ease",
                            }}
                          >
                            {edu.degree}
                          </h3>
                          <p
                            style={{
                              fontFamily: "'Rajdhani', sans-serif",
                              color: "rgba(160,200,255,0.55)",
                              fontSize: "0.82rem",
                              letterSpacing: "0.06em",
                              marginTop: "3px",
                            }}
                          >
                            {edu.institution}
                          </p>
                        </div>
                      </div>

                      {/* Period + status */}
                      <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                        <span
                          className="text-xs px-3 py-1 rounded-full whitespace-nowrap"
                          style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            background: `${edu.accentColor}14`,
                            border: `1px solid ${edu.accentColor}33`,
                            color: edu.accentColor,
                            letterSpacing: "0.08em",
                          }}
                        >
                          {edu.period}
                        </span>
                        <span
                          className="text-xs px-2.5 py-0.5 rounded-full"
                          style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            background: "rgba(34,197,94,0.08)",
                            border: "1px solid rgba(34,197,94,0.2)",
                            color: "rgba(134,239,172,0.7)",
                            fontSize: "0.68rem",
                            letterSpacing: "0.1em",
                          }}
                        >
                          ✓ {edu.status}
                        </span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: "1px", background: `linear-gradient(90deg, transparent, ${edu.accentColor}25, transparent)` }} />

                    {/* Description */}
                    <p style={{ fontFamily: "'Exo 2', sans-serif", color: "rgba(180,215,255,0.5)", fontSize: "0.86rem", lineHeight: "1.85" }}>
                      {edu.description}
                    </p>

                    {/* Subject tags */}
                    <div className="flex flex-wrap gap-2">
                      {edu.subjects.map((subj, si) => (
                        <span
                          key={si}
                          className="text-xs px-3 py-1 rounded-full"
                          style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            background: "rgba(15,40,140,0.14)",
                            border: "1px solid rgba(60,100,200,0.18)",
                            color: "rgba(160,205,255,0.65)",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {subj}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom quote ── */}
        <div
          className="mt-16 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s ease 0.6s",
          }}
        >
          <div
            className="inline-block px-8 py-5 rounded-2xl"
            style={{
              background: "rgba(15,40,140,0.08)",
              border: "1px solid rgba(60,100,200,0.14)",
              backdropFilter: "blur(10px)",
            }}
          >
            <p
              style={{
                fontFamily: "'Exo 2', sans-serif",
                color: "rgba(160,205,255,0.4)",
                fontSize: "0.85rem",
                fontStyle: "italic",
                letterSpacing: "0.04em",
                lineHeight: "1.7",
              }}
            >
              "The more I learn, the more I realise how much I don't know."
            </p>
            <p
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                color: "rgba(120,170,255,0.35)",
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginTop: "6px",
              }}
            >
              — Albert Einstein
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}