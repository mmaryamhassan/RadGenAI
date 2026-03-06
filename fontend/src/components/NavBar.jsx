import { useState, useEffect, useRef } from "react";

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 18);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { label: "Dashboard", icon: "⬡" },
    { label: "Scan Analysis", icon: "◎" },
    { label: "Patient Records", icon: "⬜" },
    { label: "AI Reports", icon: "◈" },
    { label: "Research", icon: "◇" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;600;700;800&display=swap');

        :root {
          --teal: #0ABFA3;
          --teal-dim: #0ABFA320;
          --teal-mid: #0ABFA360;
          --navy: #020B18;
          --navy-mid: #071525;
          --navy-light: #0D2137;
          --slate: #A8C5DA;
          --white: #EDF4F8;
          --danger: #FF4D6D;
          --warn: #F4A261;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: var(--navy);
          font-family: 'Syne', sans-serif;
          min-height: 200vh;
        }

        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          transition: all 0.5s cubic-bezier(0.4,0,0.2,1);
          padding: 0 2rem;
        }

        .navbar-inner {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          height: 72px;
          gap: 2rem;
          position: relative;
          transition: all 0.5s cubic-bezier(0.4,0,0.2,1);
        }

        .navbar.scrolled .navbar-inner {
          height: 60px;
          background: rgba(2,11,24,0.88);
          border-radius: 0 0 20px 20px;
          padding: 0 1.5rem;
          backdrop-filter: blur(24px);
          border: 1px solid var(--teal-mid);
          border-top: none;
          box-shadow: 0 8px 40px rgba(10,191,163,0.12), 0 0 0 1px rgba(10,191,163,0.08) inset;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          flex-shrink: 0;
          text-decoration: none;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          position: relative;
          flex-shrink: 0;
        }

        .logo-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1.5px solid var(--teal);
          animation: spinRing 8s linear infinite;
        }

        .logo-ring::before {
          content: '';
          position: absolute;
          top: -3px; left: 50%;
          transform: translateX(-50%);
          width: 6px; height: 6px;
          background: var(--teal);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--teal);
        }

        .logo-core {
          position: absolute;
          inset: 7px;
          border-radius: 50%;
          background: radial-gradient(circle at 40% 35%, #0ABFA340, transparent 70%), var(--navy-mid);
          border: 1px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          color: var(--teal);
          font-family: 'DM Mono', monospace;
          font-weight: 500;
          letter-spacing: -0.5px;
          overflow: hidden;
        }

        .scan-overlay {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          overflow: hidden;
          pointer-events: none;
        }

        .scan-beam {
          position: absolute;
          left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--teal), transparent);
          opacity: 0.7;
          transition: top 0.018s linear;
        }

        @keyframes spinRing {
          to { transform: rotate(360deg); }
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .logo-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--white);
          letter-spacing: -0.02em;
        }

        .logo-sub {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          color: var(--teal);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .divider {
          width: 1px;
          height: 28px;
          background: linear-gradient(to bottom, transparent, var(--teal-mid), transparent);
          flex-shrink: 0;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          flex: 1;
        }

        .nav-item {
          position: relative;
          padding: 0.45rem 0.9rem;
          border-radius: 8px;
          cursor: pointer;
          font-family: 'DM Mono', monospace;
          font-size: 0.75rem;
          letter-spacing: 0.04em;
          color: var(--slate);
          border: 1px solid transparent;
          background: transparent;
          transition: all 0.25s cubic-bezier(0.4,0,0.2,1);
          display: flex;
          align-items: center;
          gap: 0.4rem;
          white-space: nowrap;
          user-select: none;
        }

        .nav-item-icon {
          font-size: 0.9rem;
          opacity: 0.6;
          transition: all 0.25s ease;
        }

        .nav-item:hover {
          color: var(--white);
          background: var(--teal-dim);
          border-color: var(--teal-mid);
        }

        .nav-item:hover .nav-item-icon {
          opacity: 1;
          color: var(--teal);
        }

        .nav-item.active {
          color: var(--teal);
          background: var(--teal-dim);
          border-color: var(--teal-mid);
        }

        .nav-item.active .nav-item-icon {
          opacity: 1;
        }

        .nav-item.active::after {
          content: '';
          position: absolute;
          bottom: -1px; left: 50%;
          transform: translateX(-50%);
          width: 40%;
          height: 1.5px;
          background: var(--teal);
          border-radius: 2px;
          box-shadow: 0 0 8px var(--teal);
        }

        .nav-item:hover .hover-corner { opacity: 1; }

        .hover-corner {
          position: absolute;
          width: 6px; height: 6px;
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .hover-corner.tl { top: 2px; left: 2px; border-top: 1.5px solid var(--teal); border-left: 1.5px solid var(--teal); border-radius: 1px 0 0 0; }
        .hover-corner.tr { top: 2px; right: 2px; border-top: 1.5px solid var(--teal); border-right: 1.5px solid var(--teal); border-radius: 0 1px 0 0; }
        .hover-corner.bl { bottom: 2px; left: 2px; border-bottom: 1.5px solid var(--teal); border-left: 1.5px solid var(--teal); border-radius: 0 0 0 1px; }
        .hover-corner.br { bottom: 2px; right: 2px; border-bottom: 1.5px solid var(--teal); border-right: 1.5px solid var(--teal); border-radius: 0 0 1px 0; }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.75rem;
          background: rgba(10,191,163,0.06);
          border: 1px solid rgba(10,191,163,0.2);
          border-radius: 99px;
          font-family: 'DM Mono', monospace;
          font-size: 0.65rem;
          color: var(--teal);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        .pulse-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--teal);
          box-shadow: 0 0 0 0 rgba(10,191,163,0.4);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(10,191,163,0.4); }
          50% { box-shadow: 0 0 0 5px rgba(10,191,163,0); }
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .icon-btn {
          width: 36px; height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(168,197,218,0.12);
          background: rgba(168,197,218,0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--slate);
          font-size: 0.85rem;
          transition: all 0.2s ease;
          position: relative;
        }

        .icon-btn:hover {
          border-color: var(--teal-mid);
          background: var(--teal-dim);
          color: var(--teal);
        }

        .notif-dot {
          position: absolute;
          top: 6px; right: 6px;
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--danger);
          box-shadow: 0 0 6px var(--danger);
        }

        .avatar {
          width: 36px; height: 36px;
          border-radius: 8px;
          background: linear-gradient(135deg, #0ABFA340, #071525);
          border: 1.5px solid var(--teal-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.75rem;
          color: var(--teal);
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.05em;
        }

        .avatar:hover {
          border-color: var(--teal);
          box-shadow: 0 0 12px var(--teal-mid);
        }

        .cta-btn {
          padding: 0.45rem 1.1rem;
          background: var(--teal);
          border: none;
          border-radius: 8px;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.75rem;
          color: var(--navy);
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
          white-space: nowrap;
        }

        .cta-btn::before {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
          transition: left 0.4s ease;
        }

        .cta-btn:hover::before { left: 100%; }
        .cta-btn:hover {
          box-shadow: 0 0 20px rgba(10,191,163,0.4);
          transform: translateY(-1px);
        }

        .top-line {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, var(--teal) 30%, #2ee8cf 60%, var(--teal) 80%, transparent 100%);
          z-index: 101;
          animation: topLineGlow 3s ease-in-out infinite;
        }

        @keyframes topLineGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; box-shadow: 0 0 12px var(--teal); }
        }

        .corner-mark {
          position: fixed;
          width: 16px; height: 16px;
          z-index: 101;
          opacity: 0.5;
        }
        .corner-mark.tl { top: 4px; left: 8px; border-top: 1.5px solid var(--teal); border-left: 1.5px solid var(--teal); }
        .corner-mark.tr { top: 4px; right: 8px; border-top: 1.5px solid var(--teal); border-right: 1.5px solid var(--teal); }

        .data-ticker {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          color: var(--slate);
          opacity: 0.6;
          flex-shrink: 0;
        }

        .ticker-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .ticker-val { color: var(--teal); }
        .ticker-warn { color: var(--warn); }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 4px;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          border: 1px solid rgba(168,197,218,0.12);
          background: transparent;
          transition: all 0.2s;
        }

        .hamburger:hover {
          border-color: var(--teal-mid);
          background: var(--teal-dim);
        }

        .ham-bar {
          width: 18px; height: 1.5px;
          background: var(--slate);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .hamburger.open .ham-bar:nth-child(1) { transform: translateY(5.5px) rotate(45deg); background: var(--teal); }
        .hamburger.open .ham-bar:nth-child(2) { opacity: 0; }
        .hamburger.open .ham-bar:nth-child(3) { transform: translateY(-5.5px) rotate(-45deg); background: var(--teal); }

        .mobile-menu {
          position: fixed;
          top: 72px; left: 0; right: 0;
          background: rgba(2,11,24,0.97);
          backdrop-filter: blur(24px);
          border-bottom: 1px solid var(--teal-mid);
          padding: 1rem;
          z-index: 99;
          transform: translateY(-10px);
          opacity: 0;
          pointer-events: none;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
        }

        .mobile-menu.open {
          transform: translateY(0);
          opacity: 1;
          pointer-events: all;
        }

        .mobile-nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 0.8rem;
          color: var(--slate);
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.2s;
        }

        .mobile-nav-item:hover, .mobile-nav-item.active {
          background: var(--teal-dim);
          border-color: var(--teal-mid);
          color: var(--teal);
        }

        @media (max-width: 900px) {
          .nav-links, .divider, .data-ticker, .status-badge { display: none; }
          .hamburger { display: flex; }
        }

        @media (max-width: 500px) {
          .cta-btn { display: none; }
        }

        .demo-bg {
          position: fixed;
          inset: 0;
          background: 
            radial-gradient(ellipse 80% 40% at 50% 0%, rgba(10,191,163,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 40% 60% at 90% 50%, rgba(10,191,163,0.03) 0%, transparent 50%),
            #020B18;
          pointer-events: none;
          z-index: 0;
        }

        .grid-overlay {
          position: fixed;
          inset: 0;
          background-image: 
            linear-gradient(rgba(10,191,163,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(10,191,163,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>

      <div className="demo-bg" />
      <div className="grid-overlay" />
      <div className="top-line" />
      <div className="corner-mark tl" />
      <div className="corner-mark tr" />

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="navbar-inner">

          <a className="logo" href="#">
            <div className="logo-icon">
              <div className="logo-ring" />
              <div className="logo-core">
                Rx
                <div className="scan-overlay">
                  <div className="scan-beam" style={{ top: `${scanLine}%` }} />
                </div>
              </div>
            </div>
            <div className="logo-text">
              <span className="logo-title">RadioAI</span>
              <span className="logo-sub">Diagnostic System</span>
            </div>
          </a>

          <div className="divider" />

          <nav className="nav-links">
            {navItems.map((item) => (
              <div
                key={item.label}
                className={`nav-item${activeItem === item.label ? " active" : ""}`}
                onClick={() => setActiveItem(item.label)}
              >
                <span className="hover-corner tl" />
                <span className="hover-corner tr" />
                <span className="hover-corner bl" />
                <span className="hover-corner br" />
                <span className="nav-item-icon">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </nav>

          <div className="data-ticker">
            <div className="ticker-item">
              <span>SCANS</span>
              <span className="ticker-val">1,284</span>
            </div>
            <div className="ticker-item">
              <span>PENDING</span>
              <span className="ticker-warn">12</span>
            </div>
            <div className="ticker-item">
              <span>ACC</span>
              <span className="ticker-val">98.7%</span>
            </div>
          </div>

          <div className="divider" />

          <div className="status-badge">
            <div className="pulse-dot" />
            AI Online
          </div>

          <div className="nav-actions">
            <div className="icon-btn" title="Notifications">
              🔔
              <div className="notif-dot" />
            </div>
            <div className="icon-btn" title="Settings">⚙️</div>
            <button className="cta-btn">+ New Scan</button>
            <div className="avatar" title="Dr. Kim">DK</div>

            <div
              className={`hamburger${menuOpen ? " open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div className="ham-bar" />
              <div className="ham-bar" />
              <div className="ham-bar" />
            </div>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navItems.map((item) => (
          <div
            key={item.label}
            className={`mobile-nav-item${activeItem === item.label ? " active" : ""}`}
            onClick={() => { setActiveItem(item.label); setMenuOpen(false); }}
          >
            <span>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </div>

      <div style={{ height: "200vh", paddingTop: "120px", display: "flex", alignItems: "flex-start", justifyContent: "center", position: "relative", zIndex: 1 }}>
        <p style={{ fontFamily: "'DM Mono', monospace", color: "rgba(168,197,218,0.2)", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
          SCROLL TO SEE NAVBAR TRANSFORM ↓
        </p>
      </div>
    </>
  );
};

export default NavBar;