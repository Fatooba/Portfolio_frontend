import { useState } from "react";
import { FaPython, FaReact, FaGithub, FaExternalLinkAlt, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiPandas, SiNumpy, SiPlotly } from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";

const techMap = {
  Python: { icon: <FaPython />, color: "#3776AB" },
  Pandas: { icon: <SiPandas />, color: "#150458" },
  Numpy: { icon: <SiNumpy />, color: "#4DABCF" },
  Plotly: { icon: <SiPlotly />, color: "#3F4F75" },
  "React.js": { icon: <FaReact />, color: "#61DAFB" },
  JavaScript: { icon: <SiJavascript />, color: "#F7DF1E" },
  TailwindCSS: { icon: <SiTailwindcss />, color: "#38BDF8" },
  HTML: { icon: <FaHtml5 />, color: "#E34F26" },
  CSS: { icon: <FaCss3Alt />, color: "#1572B6" },
  Tkinter: { icon: <FaPython />, color: "#3776AB" },
  "Framer Motion": { icon: <TbBrandFramerMotion />, color: "#BB4FFF" },
};

const projects = [
  {
    title: "COVID-19 Dashboard",
    subtitle: "Turning Data into Visualization",
    description:
      "Interactive COVID-19 Dashboard built using Dash, Plotly, and Pandas to visualize continent-wise statistics, country-level maps, gender and age group distributions, death vs. recovery trends, and global patterns.",
    tech: ["Python", "Pandas", "Numpy", "Plotly"],
    live: null,
    github: "https://github.com/Fatooba/covid19-dashboard",
    featured: true,
    emoji: "🦠",
    accentColor: "#4f8fff",
  },
  {
    title: "Fan-made Genshin Impact",
    subtitle: "Interactive Landing Page",
    description:
      "A Genshin Impact inspired interactive landing page built with React and Framer Motion, featuring cinematic scroll animations and dynamic character reveals.",
    tech: ["React.js", "JavaScript", "TailwindCSS"],
    live: "https://my-genshin-impact-website.netlify.app/",
    github: "https://github.com/Fatooba/genshin-impact-fan-site",
    featured: false,
    emoji: "⚔️",
    accentColor: "#7ab8ff",
  },
  {
    title: "Python Tkinter Projects",
    subtitle: "GUI Apps and Visualizers",
    description:
      "A collection of Python GUI projects built with Tkinter, including a Binary Search Visualizer, Rock Paper Scissors game, and a Number Guessing game.",
    tech: ["Python", "Tkinter"],
    live: null,
    github: "https://github.com/Fatooba/Python_Tkinter_Projects",
    featured: false,
    emoji: "🐍",
    accentColor: "#a8d4ff",
  },
  {
    title: "CHE? KHARCHO",
    subtitle: "Russian Restaurant Website",
    description:
      "A modern restaurant website designed for Chekharcho, showcasing traditional Russian cuisine with an elegant layout, warm aesthetics, and smooth user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://chekharchorussianrest.netlify.app/",
    github: "https://github.com/Fatooba/Che_Kharcho_Website",
    featured: false,
    emoji: "🍽️",
    accentColor: "#c4b5fd",
  },
];

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const techTag = (t) => {
    const tech = techMap[t];

    return (
      <div
        key={t}
        className="flex items-center gap-1.5 rounded-full px-3 py-1"
        style={{
          background: "rgba(15,40,140,0.12)",
          border: "1px solid rgba(60,100,200,0.18)",
        }}
      >
        {tech && <span style={{ color: tech.color }}>{tech.icon}</span>}
        <span
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            color: "rgba(160,205,255,0.7)",
            fontSize: "0.75rem",
          }}
        >
          {t}
        </span>
      </div>
    );
  };

  return (
    <section id="projects" className="min-h-screen py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* SECTION TITLE */}

        <div className="text-center mb-16">
          <h2
            className="text-4xl font-black"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background:
                "linear-gradient(135deg, #e8f4ff 0%, #a8d4ff 50%, #c4b5fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            PROJECTS
          </h2>
        </div>

        {/* FEATURED PROJECT */}

        {featured && (
          <div
            className="rounded-2xl p-8 mb-10"
            style={{
              background:
                "linear-gradient(135deg, rgba(15,40,140,0.14), rgba(20,50,160,0.07))",
              border: "1px solid rgba(60,100,200,0.18)",
            }}
          >
            <div className="flex flex-col lg:flex-row gap-8">

              <div className="flex-1 flex flex-col gap-5">

                <div className="flex items-center gap-4">

                  <div className="text-3xl">{featured.emoji}</div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-blue-300/60">
                      {featured.subtitle}
                    </p>

                    <h3
                      className="text-lg"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        color: featured.accentColor,
                      }}
                    >
                      {featured.title}
                    </h3>
                  </div>
                </div>

                <p className="text-blue-200/70">{featured.description}</p>

                <div className="flex flex-wrap gap-2">
                  {featured.tech.map((t) => techTag(t))}
                </div>
              </div>

              <div className="flex flex-col gap-3">

                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-2 rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #1a4fd6, #4f8fff)",
                    color: "#e8f4ff",
                  }}
                >
                  <FaGithub />
                  GitHub
                </a>

                {featured.live && (
                  <a
                    href={featured.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-2 rounded-xl border"
                    style={{
                      borderColor: "rgba(80,140,255,0.35)",
                      color: "#a8d4ff",
                    }}
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* OTHER PROJECTS */}

        <div className="grid md:grid-cols-3 gap-6">

          {rest.map((p, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col gap-4"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background:
                  "linear-gradient(135deg, rgba(15,40,140,0.1), rgba(20,50,160,0.05))",
                border: "1px solid rgba(60,100,200,0.15)",
              }}
            >
              <div className="text-2xl">{p.emoji}</div>

              <div>
                <p className="text-xs uppercase text-blue-300/60 tracking-widest">
                  {p.subtitle}
                </p>

                <h3
                  style={{
                    fontFamily: "'Orbitron', sans-serif",
                    color: p.accentColor,
                  }}
                >
                  {p.title}
                </h3>
              </div>

              <p className="text-blue-200/70 text-sm">{p.description}</p>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => techTag(t))}
              </div>

              <div className="flex gap-2 pt-2">

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #1a4fd6, #4f8fff)",
                    color: "#e8f4ff",
                  }}
                >
                  <FaGithub />
                  GitHub
                </a>

                {p.live ? (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border"
                    style={{
                      borderColor: "rgba(80,140,255,0.3)",
                      color: "#a8d4ff",
                    }}
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>
                ) : (
                  <div className="flex-1 text-center text-blue-300/40 border rounded-xl py-2">
                    No Demo
                  </div>
                )}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}