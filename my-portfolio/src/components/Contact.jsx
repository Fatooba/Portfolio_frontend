import { useState, useRef, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

const socials = [
  {
    label: "GitHub",
    icon: <FaGithub />,
    href: "https://github.com/Fatooba",
    color: "#e8f4ff",
    hoverColor: "#ffffff",
  },
  {
    label: "LinkedIn",
    icon: <FaLinkedin />,
    href: "#",
    color: "#7ab8ff",
    hoverColor: "#a8d4ff",
  },
  {
    label: "Twitter",
    icon: <FaTwitter />,
    href: "#",
    color: "#7ab8ff",
    hoverColor: "#a8d4ff",
  },
  {
    label: "Email",
    icon: <FaEnvelope />,
    href: "mailto:you@email.com",
    color: "#7ab8ff",
    hoverColor: "#a8d4ff",
  },
];

const contactInfo = [
  {
    icon: <FaMapMarkerAlt />,
    label: "Location",
    value: "Dadu, Pakistan",
    color: "#4f8fff",
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "fatoobaniaz@gmail.com",
    color: "#7ab8ff",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+312 8808904",
    color: "#a8d4ff",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);
  const [hoveredSocial, setHoveredSocial] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:8081/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (response.ok) {
      setSent(true);

      setTimeout(() => {
        setSent(false);
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }, 3500);
    } else {
      alert("Failed to send message.");
    }
  } catch (error) {
    console.error(error);
    alert("Server error.");
  }
};

  const inputStyle = (field) => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    background:
      focused === field
        ? "rgba(25, 60, 180, 0.12)"
        : "rgba(15, 40, 140, 0.08)",
    border:
      focused === field
        ? "1px solid rgba(80, 140, 255, 0.5)"
        : "1px solid rgba(60, 100, 200, 0.18)",
    color: "rgba(220, 235, 255, 0.9)",
    fontFamily: "'Exo 2', sans-serif",
    fontSize: "0.88rem",
    outline: "none",
    transition: "all 0.3s ease",
  });

  const labelStyle = {
    fontFamily: "'Rajdhani', sans-serif",
    color: "rgba(140, 190, 255, 0.55)",
    fontSize: "0.75rem",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    marginBottom: "6px",
    display: "block",
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen relative z-10 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}

        <div
          className="flex flex-col items-center gap-3 mb-16 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "0.7s",
          }}
        >
          <span className="text-xs tracking-widest uppercase px-4 py-1.5 rounded-full border border-blue-400/40 bg-blue-500/10 text-blue-300">
            ✦ Get In Touch
          </span>

          <h2
            className="text-4xl lg:text-5xl font-black"
            style={{
              fontFamily: "'Orbitron', sans-serif",
              background:
                "linear-gradient(135deg,#e8f4ff,#a8d4ff,#c4b5fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            CONTACT
          </h2>

          <p className="text-blue-200/60 max-w-md text-sm">
            Have a project in mind or want to collaborate? I would
            love to hear from you.
          </p>
        </div>

        {/* Main grid */}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left side */}

          <div className="lg:col-span-2 flex flex-col gap-6">
            {contactInfo.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 rounded-2xl border border-blue-500/20 bg-blue-500/5"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ color: item.color }}
                >
                  {item.icon}
                </div>

                <div>
                  <p className="text-xs uppercase text-blue-300/40">
                    {item.label}
                  </p>

                  <p className="text-sm text-blue-200/70">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            {/* Socials */}

            <div className="p-5 rounded-2xl border border-blue-500/20 bg-blue-500/5">
              <p className="text-xs uppercase text-blue-300/40 mb-3">
                Find me on
              </p>

              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    onMouseEnter={() => setHoveredSocial(i)}
                    onMouseLeave={() => setHoveredSocial(null)}
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.1rem",
                      textDecoration: "none",
                      color:
                        hoveredSocial === i
                          ? s.hoverColor
                          : s.color,
                      background:
                        hoveredSocial === i
                          ? "rgba(25,65,200,0.22)"
                          : "rgba(15,40,140,0.14)",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right side form */}

          <div className="lg:col-span-3 rounded-2xl p-8 border border-blue-500/20 bg-blue-500/5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    placeholder="John Doe"
                    onChange={handleChange}
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("name")}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    placeholder="john@email.com"
                    onChange={handleChange}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle("email")}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  placeholder="Project Collaboration"
                  onChange={handleChange}
                  onFocus={() => setFocused("subject")}
                  onBlur={() => setFocused(null)}
                  style={inputStyle("subject")}
                />
              </div>

              <div>
                <label style={labelStyle}>Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  placeholder="Tell me about your project..."
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle("message"), resize: "none" }}
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-3 py-3 rounded-xl font-semibold uppercase tracking-widest"
                style={{
                  background: sent
                    ? "linear-gradient(135deg,#16a34a,#22c55e)"
                    : "linear-gradient(135deg,#1a4fd6,#4f8fff)",
                  color: "#fff",
                }}
              >
                {sent ? (
                  <>✓ Message Sent!</>
                ) : (
                  <>
                    <HiPaperAirplane
                      style={{
                        transform: "rotate(90deg)",
                      }}
                    />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}

        <div className="mt-20 pt-8 border-t border-blue-500/20 flex justify-between text-xs text-blue-300/40">
          <p>✦ Designed and built by Fatooba Rind</p>
          <p>© {new Date().getFullYear()} All rights reserved</p>
        </div>
      </div>
    </section>
  );
}