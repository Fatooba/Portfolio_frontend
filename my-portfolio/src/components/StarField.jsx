import { useEffect, useRef, useState } from "react";

// ── Constellation data (normalized 0-1 coords) ──────────────────────────────
const CONSTELLATIONS = [
  {
    name: "Orion",
    stars: [
      { x: 0.12, y: 0.18, r: 2.4 },
      { x: 0.16, y: 0.28, r: 1.8 },
      { x: 0.10, y: 0.38, r: 2.0 },
      { x: 0.18, y: 0.45, r: 1.6 },
      { x: 0.14, y: 0.55, r: 1.8 },
      { x: 0.22, y: 0.58, r: 1.4 },
      { x: 0.08, y: 0.58, r: 1.4 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[4,6]],
  },
  {
    name: "Cassiopeia",
    stars: [
      { x: 0.72, y: 0.08, r: 2.2 },
      { x: 0.78, y: 0.14, r: 1.8 },
      { x: 0.84, y: 0.09, r: 2.0 },
      { x: 0.90, y: 0.16, r: 1.6 },
      { x: 0.96, y: 0.11, r: 2.2 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4]],
  },
  {
    name: "Lyra",
    stars: [
      { x: 0.55, y: 0.22, r: 2.8 },
      { x: 0.60, y: 0.30, r: 1.6 },
      { x: 0.65, y: 0.28, r: 1.6 },
      { x: 0.64, y: 0.36, r: 1.4 },
      { x: 0.59, y: 0.38, r: 1.4 },
    ],
    lines: [[0,1],[0,2],[1,4],[2,3],[3,4]],
  },
  {
    name: "Scorpius",
    stars: [
      { x: 0.38, y: 0.62, r: 2.6 },
      { x: 0.44, y: 0.58, r: 1.8 },
      { x: 0.50, y: 0.60, r: 1.6 },
      { x: 0.54, y: 0.66, r: 1.8 },
      { x: 0.50, y: 0.72, r: 1.6 },
      { x: 0.44, y: 0.76, r: 1.4 },
      { x: 0.40, y: 0.82, r: 1.6 },
      { x: 0.46, y: 0.86, r: 1.4 },
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]],
  },
];

// ── Utility ──────────────────────────────────────────────────────────────────
function rand(min, max) { return Math.random() * (max - min) + min; }

export default function StarField({ children }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);
  const mouse     = useRef({ x: -9999, y: -9999 });
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    let W, H;

    // ── Stars ─────────────────────────────────────────────────────────────
    let stars = [];
    function buildStars() {
      stars = Array.from({ length: 320 }, () => ({
        x:      rand(0, W),
        y:      rand(0, H),
        r:      rand(0.3, 1.6),
        alpha:  rand(0.3, 1),
        speed:  rand(0.002, 0.006),
        phase:  rand(0, Math.PI * 2),
      }));
    }

    // ── Shooting star ─────────────────────────────────────────────────────
    let shooters = [];
    function spawnShooter() {
      shooters.push({
        x:   rand(0, W),
        y:   rand(0, H * 0.4),
        vx:  rand(4, 8),
        vy:  rand(2, 5),
        len: rand(80, 160),
        alpha: 1,
      });
    }

    // ── Nebula blobs (static, painted once) ───────────────────────────────
    function drawNebula() {
      const blobs = [
        { x: W * 0.15, y: H * 0.35, r: W * 0.18, c1: "rgba(100,40,180,0.18)", c2: "transparent" },
        { x: W * 0.82, y: H * 0.25, r: W * 0.14, c1: "rgba(30,80,200,0.14)", c2: "transparent" },
        { x: W * 0.50, y: H * 0.70, r: W * 0.20, c1: "rgba(60,20,140,0.12)", c2: "transparent" },
        { x: W * 0.70, y: H * 0.55, r: W * 0.12, c1: "rgba(20,100,180,0.10)", c2: "transparent" },
      ];
      blobs.forEach(({ x, y, r, c1, c2 }) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, c1);
        g.addColorStop(1, c2);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // ── Constellation rendering ────────────────────────────────────────────
    function drawConstellations(t) {
      CONSTELLATIONS.forEach((con, ci) => {
        const isHov = hovered === ci;
        const px = con.stars.map(s => ({ x: s.x * W, y: s.y * H, r: s.r }));

        // lines
        con.lines.forEach(([a, b]) => {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(px[a].x, px[a].y);
          ctx.lineTo(px[b].x, px[b].y);
          ctx.strokeStyle = isHov
            ? "rgba(160,210,255,0.75)"
            : "rgba(120,170,255,0.30)";
          ctx.lineWidth   = isHov ? 1.2 : 0.7;
          ctx.shadowColor = "rgba(120,200,255,0.6)";
          ctx.shadowBlur  = isHov ? 8 : 0;
          ctx.stroke();
          ctx.restore();
        });

        // stars
        px.forEach((p, i) => {
          const pulse = 1 + 0.12 * Math.sin(t * 0.001 + ci * 1.3 + i * 0.7);
          const rr    = p.r * pulse * (isHov ? 1.6 : 1);

          ctx.save();
          // glow
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr * 5);
          glow.addColorStop(0, isHov ? "rgba(160,220,255,0.5)" : "rgba(160,200,255,0.2)");
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rr * 5, 0, Math.PI * 2);
          ctx.fill();

          // core
          ctx.fillStyle = isHov ? "#d0efff" : "#aaccff";
          ctx.shadowColor = "#88ccff";
          ctx.shadowBlur  = isHov ? 14 : 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        // label on hover
        if (isHov) {
          const cx = px.reduce((s, p) => s + p.x, 0) / px.length;
          const cy = Math.min(...px.map(p => p.y)) - 16;
          ctx.save();
          ctx.font         = "13px 'Cinzel', serif";
          ctx.fillStyle    = "rgba(180,230,255,0.95)";
          ctx.shadowColor  = "rgba(100,180,255,0.9)";
          ctx.shadowBlur   = 10;
          ctx.textAlign    = "center";
          ctx.fillText(con.name.toUpperCase(), cx, cy);
          ctx.restore();
        }
      });
    }

    // ── Main draw loop ─────────────────────────────────────────────────────
    function draw(t) {
      ctx.clearRect(0, 0, W, H);

      // deep space gradient
      const bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
      bg.addColorStop(0, "#04071a");
      bg.addColorStop(0.5, "#060d2e");
      bg.addColorStop(1, "#030818");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      drawNebula();

      // twinkle stars
      stars.forEach(s => {
        const alpha = s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed + s.phase));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle   = "#cce4ff";
        ctx.shadowColor = "#88aaff";
        ctx.shadowBlur  = 4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // shooting stars
      shooters = shooters.filter(s => s.alpha > 0.02);
      shooters.forEach(s => {
        ctx.save();
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 12, s.y - s.vy * 12);
        grad.addColorStop(0, `rgba(200,230,255,${s.alpha})`);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len * (s.vx / 8), s.y - s.len * (s.vy / 8));
        ctx.stroke();
        ctx.restore();
        s.x     += s.vx;
        s.y     += s.vy;
        s.alpha -= 0.012;
      });

      // mouse-parallax subtle star drift
      const mx = (mouse.current.x / W - 0.5) * 6;
      const my = (mouse.current.y / H - 0.5) * 6;
      ctx.save();
      ctx.translate(mx, my);
      drawConstellations(t);
      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    }

    // ── Resize ─────────────────────────────────────────────────────────────
    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      buildStars();
    }

    resize();
    window.addEventListener("resize", resize);

    // shooting star interval
    const shootInterval = setInterval(() => {
      if (Math.random() < 0.6) spawnShooter();
    }, 2800);

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      clearInterval(shootInterval);
    };
  }, [hovered]);

  // ── Mouse tracking for hover ─────────────────────────────────────────────
  function handleMouseMove(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    mouse.current = { x: mx, y: my };

    // check proximity to any constellation centroid
    const W = rect.width, H = rect.height;
    let closest = null, minDist = 80;
    CONSTELLATIONS.forEach((con, ci) => {
      const cx = con.stars.reduce((s, p) => s + p.x * W, 0) / con.stars.length;
      const cy = con.stars.reduce((s, p) => s + p.y * H, 0) / con.stars.length;
      const d  = Math.hypot(mx - cx, my - cy);
      if (d < minDist) { minDist = d; closest = ci; }
    });
    setHovered(closest);
  }

  function handleMouseLeave() {
    mouse.current = { x: -9999, y: -9999 };
    setHovered(null);
  }

  return (
    <>
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Raleway:wght@300;400;600&display=swap');

       // In StarField.jsx, find the <style> tag and replace ONLY these two classes:

.galaxy-wrap { 
  position: relative; 
  width: 100%; 
  min-height: 100vh;    /* ← was height: 100vh */
  overflow: visible;    /* ← was overflow: hidden */
  font-family: 'Raleway', sans-serif; 
}

.galaxy-canvas { 
  position: fixed;      /* ← was position: absolute */
  inset: 0; 
  width: 100%; 
  height: 100%;         /* covers full viewport always */
  display: block; 
  z-index: 0;
}
        .galaxy-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          padding: 0 1.5rem;
        }

        .galaxy-eyebrow {
          font-family: 'Cinzel', serif;
          font-size: 0.72rem;
          letter-spacing: 0.35em;
          color: rgba(140,200,255,0.7);
          text-transform: uppercase;
          margin-bottom: 1.2rem;
          animation: fadeUp 1s ease both;
        }

        .galaxy-title {
          font-family: 'Cinzel', serif;
          font-size: clamp(2.4rem, 6vw, 5rem);
          font-weight: 600;
          line-height: 1.15;
          background: linear-gradient(135deg, #e8f4ff 30%, #7ab8ff 60%, #b08cff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1.2rem;
          animation: fadeUp 1s 0.2s ease both;
        }

        .galaxy-sub {
          font-size: clamp(0.95rem, 2vw, 1.15rem);
          font-weight: 300;
          color: rgba(180,215,255,0.75);
          max-width: 520px;
          line-height: 1.75;
          margin-bottom: 2.4rem;
          animation: fadeUp 1s 0.4s ease both;
        }

        .galaxy-btn {
          display: inline-block;
          padding: 0.8rem 2.4rem;
          border: 1px solid rgba(130,190,255,0.45);
          border-radius: 2px;
          font-family: 'Cinzel', serif;
          font-size: 0.8rem;
          letter-spacing: 0.2em;
          color: rgba(200,235,255,0.9);
          text-transform: uppercase;
          cursor: pointer;
          background: rgba(30,60,120,0.25);
          backdrop-filter: blur(8px);
          transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
          animation: fadeUp 1s 0.6s ease both;
          text-decoration: none;
        }
        .galaxy-btn:hover {
          background: rgba(60,100,200,0.35);
          border-color: rgba(160,210,255,0.7);
          box-shadow: 0 0 22px rgba(100,170,255,0.35);
        }

        .galaxy-hint {
          position: absolute;
          bottom: 1.6rem;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.68rem;
          letter-spacing: 0.22em;
          color: rgba(120,170,220,0.4);
          text-transform: uppercase;
          z-index: 10;
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%,100% { opacity: 0.3; }
          50%      { opacity: 0.7; }
        }
      `}</style>

      <div className="galaxy-wrap">
        <canvas
          ref={canvasRef}
          className="galaxy-canvas"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />

        {/* ── Hero content — replace with your own ── */}
        <div className="galaxy-content">
          {children || (
            <>
              <p className="galaxy-eyebrow">Portfolio · 2026</p>
              <h1 className="galaxy-title">Crafting Digital<br />Universes</h1>
              <p className="galaxy-sub">
                Full-stack developer & designer exploring the intersection
                of code, creativity, and cosmic wonder.
              </p>
              <a href="#work" className="galaxy-btn">Explore My Work</a>
            </>
          )}
        </div>

        
      </div>
    </>
  );
}