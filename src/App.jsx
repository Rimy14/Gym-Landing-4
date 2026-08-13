import React, { useState, useEffect } from "react";
import {
  Flame,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Check,
  Star,
  Activity,
  Shield,
  Users,
  Heart,
  ChevronRight,
  ChevronLeft,
  Zap,
  Quote,
  Dumbbell,
  Bell,
  ArrowRight,
  List,
} from "lucide-react";

const PROGRAMS = [
  { num: "01", icon: Users, title: "1-ON-1 TRAINING", desc: "Personalized sessions with full trainer focus on every rep and movement pattern." },
  { num: "02", icon: Heart, title: "ELDERLY TRAINING", desc: "Gentle strength and balance programs for longevity, dignity and daily independence." },
  { num: "03", icon: Activity, title: "PRE & POSTNATAL", desc: "Expert-safe conditioning through pregnancy and the post-birth recovery phase." },
  { num: "04", icon: Flame, title: "BODY CONDITIONING", desc: "Sweat-driven circuits engineered for visible fat loss and full-body endurance." },
  { num: "05", icon: Shield, title: "MUSCLE REHAB", desc: "Clinical rehab meets gym floor. Restoring movement patterns after injury." },
];

const TRAINERS = [
  {
    name: "Kamal Perera",
    role: "Director of Powerlifting",
    exp: "11+ Years",
    specialty: "Compounds & Heavy Lifts",
    bio: "Kamal built his craft competing across South Asia. His programming specializes in heavy compound lifts, squat mechanics, and hypertrophy block cycling.",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=700",
    tag: "STRENGTH",
  },
  {
    name: "Sanduni Fernando",
    role: "Metabolic Circuit Lead",
    exp: "7+ Years",
    specialty: "Conditioning & Fat Loss",
    bio: "Sanduni designs HIIT and lactic acid circuits for real-world cardiovascular transformation and aggressive body recomposition.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=700",
    tag: "CONDITIONING",
  },
  {
    name: "Ajith Silva",
    role: "Biomechanical Specialist",
    exp: "9+ Years",
    specialty: "Orthopaedic Rehab",
    bio: "Ajith bridges physiotherapy and performance, rebuilding structural integrity through controlled progressive loading.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=700",
    tag: "REHAB",
  },
];

const REVIEWS = [
  { name: "Kasun Silva", role: "Powerlifter, 2yr member", stars: 5, text: "Added 35kg to my squat in under 6 months. Kamal doesn't let you plateau — he programs around it." },
  { name: "Dilhani Perera", role: "Triathlete, 1yr member", stars: 5, text: "Sanduni's circuits are no joke. Best cardio transformation I've had. She pushes you past what you think is possible." },
  { name: "Nimal Silva", role: "Post-surgery rehab, 8mo", stars: 5, text: "Ajith had me back on full squats after knee surgery in 4 months. Exceptional orthopaedic expertise." },
  { name: "Shenal Fernando", role: "General member, 3yr", stars: 4, text: "Direct, no-nonsense environment. Great pricing, heavy machinery, and zero ego on the floor." },
];

const EQUIPMENT = [
  { image: "/hacksquat.jpg", label: "HACK SQUAT", sub: "Commercial Grade" },
  { image: "/benchpress.png", label: "SMITH MACHINE", sub: "Full Olympic Setup" },
  { image: "/freeweights.jpg", label: "FREE WEIGHTS", sub: "5kg – 120kg Rack" },
];

const PRICING_FEATURES = [
  { label: "Gym Access", iron: "Operating Hours", steel: "Daily until 11 PM", titanium: "24/7 Priority" },
  { label: "Equipment Access", iron: "Basic Stations", steel: "Full Equipment", titanium: "Full + VIP Section" },
  { label: "Trainer Guidance", iron: "—", steel: "Monthly Assessment", titanium: "Weekly 1-on-1" },
  { label: "Nutrition Planning", iron: "—", steel: "—", titanium: "Personalized Plan" },
  { label: "Showers & Locker", iron: "✓", steel: "✓", titanium: "✓" },
  { label: "Peak Hour Booking", iron: "—", steel: "Standard", titanium: "Priority" },
];



export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [programIdx, setProgramIdx] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [bmiWeight, setBmiWeight] = useState(70);
  const [bmiHeight, setBmiHeight] = useState(175);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Auto-rotate reviews
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const bmi = (() => {
    const h = bmiHeight / 100;
    return (bmiWeight / (h * h)).toFixed(1);
  })();

  const bmiLabel = (() => {
    const v = parseFloat(bmi);
    if (v < 18.5) return { text: "UNDERWEIGHT", color: "#3B82F6" };
    if (v < 25) return { text: "OPTIMAL RANGE", color: "#00F2FE" };
    if (v < 30) return { text: "OVERWEIGHT", color: "#F59E0B" };
    return { text: "OBESE RANGE", color: "#FF007F" };
  })();

  const scrollTo = (id) => {
    setSidebarOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <style>{extraStyles}</style>

      {/* MOBILE DRAWER */}
      {sidebarOpen && (
        <>
          <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
          <div className="sidebar-panel">
            {/* Drawer Header */}
            <div className="sidebar-header">
              <div className="sidebar-logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7L12 22L21 7L12 2Z" stroke="#FF9F0A" strokeWidth="2.5" fill="rgba(255, 159, 10, 0.15)" strokeLinejoin="round" />
                  <path d="M6.5 8.5H17.5" stroke="#FF9F0A" strokeWidth="1.5" />
                  <path d="M8.5 12.5H15.5" stroke="#FF9F0A" strokeWidth="1.5" />
                </svg>
                <span className="sidebar-logo-text">APEX FIT</span>
              </div>
              <button className="sidebar-close-btn" onClick={() => setSidebarOpen(false)}>
                <X size={24} color="#ffffff" />
              </button>
            </div>

            {/* Drawer Links List */}
            <div className="sidebar-links-list">
              {[
                { id: "hero", label: "HOME" },
                { id: "programs", label: "PROGRAMS" },
                { id: "equipment", label: "EQUIPMENT" },
                { id: "trainers", label: "TRAINERS" },
                { id: "reviews", label: "REVIEWS" },
                { id: "pricing", label: "PRICING" }
              ].map((link) => (
                <button
                  key={link.id}
                  className={`sidebar-menu-btn ${link.id === "hero" ? "active-gold" : ""}`}
                  onClick={() => scrollTo(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Drawer Bottom CTA Button */}
            <button onClick={() => { setSidebarOpen(false); scrollTo("pricing"); }} className="sidebar-join-btn">
              JOIN NOW
            </button>
          </div>
        </>
      )}

      {/* STICKY GLASS NAVIGATION BAR */}
      <header className={`nav-header ${scrolled ? "scrolled" : ""}`}>
        <button onClick={() => scrollTo("hero")} className="nav-logo-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: "8px" }}>
            <path d="M12 2L3 7L12 22L21 7L12 2Z" stroke="#FF9F0A" strokeWidth="2.5" fill="rgba(255, 159, 10, 0.15)" strokeLinejoin="round" />
            <path d="M6.5 8.5H17.5" stroke="#FF9F0A" strokeWidth="1.5" />
            <path d="M8.5 12.5H15.5" stroke="#FF9F0A" strokeWidth="1.5" />
          </svg>
          <span style={{ fontSize: "18px", fontWeight: "900", color: "#ffffff", letterSpacing: "1px" }}>APEX FIT</span>
        </button>
        <nav className="nav-links">
          {[
            { id: "hero", label: "HOME" },
            { id: "programs", label: "PROGRAMS" },
            { id: "equipment", label: "EQUIPMENT" },
            { id: "trainers", label: "TRAINERS" },
            { id: "reviews", label: "REVIEWS" },
            { id: "pricing", label: "PRICING" }
          ].map((link) => (
            <button key={link.id} className="nav-link" onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button onClick={() => scrollTo("pricing")} className="nav-join-btn">
            JOIN NOW
          </button>
          <button className="mobile-menu-trigger" onClick={() => setSidebarOpen(true)} style={{ display: "none", color: "#ffffff" }}>
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* HERO SECTION — PREMIUM GLASSMORPHISM DASHBOARD */}
      <section id="hero" className="db-hero-section">
        {/* Colorful Gradient Blobs matching the screenshot mesh */}
        <div className="db-blob db-blob-pink" />
        <div className="db-blob db-blob-purple" />
        <div className="db-blob db-blob-cyan" />
        <div className="db-blob db-blob-blue" />

        <div className="db-container">
          {/* Main Glass Dashboard Card Wrapper */}
          <div className="dashboard-glass-wrapper">
            
            {/* 1. Header Row */}
            <div className="db-header">
              <div className="db-menu-btn">
                <List size={20} color="#ffffff" />
              </div>
              <div className="db-header-right">
                <div className="db-bell-btn">
                  <Bell size={20} color="#ffffff" />
                  <span className="db-bell-dot"></span>
                </div>
                <div className="db-avatar">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" alt="Profile avatar" />
                </div>
              </div>
            </div>

            {/* 2. Top Row: Greeting & Progress Circle Chart */}
            <div className="db-top-row">
              {/* Left welcome text block */}
              <div className="db-greeting-block">
                <span className="db-welcome">WELCOME TO APEX FIT 👋</span>
                <h1 className="db-heading">
                  Forge Your<br />
                  Elite Physique.
                </h1>
                <p className="db-subheading">Experience Colombo's premier fitness facility engineered for high-performance progression.</p>
                <div>
                  <button onClick={() => scrollTo("contact")} className="db-start-btn">
                    <span>Claim Free Guest Pass</span>
                    <span className="db-start-btn-circle">
                      <ArrowRight size={16} color="#ffffff" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Progress Circle Card */}
              <div className="db-progress-card">
                <span className="db-progress-title">Client Success Rate</span>
                <div className="db-progress-chart-container">
                  <svg width="110" height="110" viewBox="0 0 110 110">
                    <circle cx="55" cy="55" r="46" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="8" />
                    <circle
                      cx="55"
                      cy="55"
                      r="46"
                      fill="none"
                      stroke="url(#dbCyanGrad)"
                      strokeWidth="8"
                      strokeDasharray="289"
                      strokeDashoffset={289 - (289 * 96) / 100}
                      strokeLinecap="round"
                      transform="rotate(-90 55 55)"
                    />
                    <defs>
                      <linearGradient id="dbCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00F2FE" />
                        <stop offset="100%" stopColor="#4FACFE" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="db-progress-percentage">96%</div>
                </div>
                <span className="db-progress-footer">Based on client progressions</span>
              </div>
            </div>

            {/* 3. Middle Row: Stats Cards Grid */}
            <div className="db-stats-row">
              {/* Card 1: Today's Plan */}
              <div className="db-stat-card">
                <div className="db-stat-content">
                  <span className="db-stat-label">Facility Access</span>
                  <span className="db-stat-value">Open 24/7</span>
                  <span className="db-stat-desc">365 Days a Year</span>
                </div>
                <div className="db-stat-icon-btn">
                  <Dumbbell size={18} color="var(--accent-cyan)" />
                </div>
              </div>

              {/* Card 2: Calories Burned with line graph */}
              <div className="db-stat-card">
                <div className="db-stat-content">
                  <span className="db-stat-label">Active Community</span>
                  <span className="db-stat-value">500+ <span className="db-stat-unit">Members</span></span>
                </div>
                <div className="db-stat-graph">
                  <svg width="100%" height="32" viewBox="0 0 160 32" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="dbChartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(0, 242, 254, 0.35)" />
                        <stop offset="100%" stopColor="rgba(0, 242, 254, 0)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,28 C20,24 40,29 60,20 C80,11 100,22 120,9 C140,0 150,8 160,2"
                      fill="none"
                      stroke="var(--accent-cyan)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M0,28 C20,24 40,29 60,20 C80,11 100,22 120,9 C140,0 150,8 160,2 L160,32 L0,32 Z"
                      fill="url(#dbChartGrad)"
                    />
                  </svg>
                </div>
              </div>

              {/* Card 3: Training Streak with Flame */}
              <div className="db-stat-card db-streak-card">
                <div className="db-stat-content">
                  <span className="db-stat-label">Coaching Protocols</span>
                  <span className="db-stat-value">1-on-1 Cycling</span>
                  <button className="db-stat-arrow-btn" onClick={() => scrollTo("trainers")}>
                    Meet Coaches &gt;
                  </button>
                </div>
                <div className="db-stat-icon-btn db-streak-icon-btn">
                  <Flame size={18} color="var(--accent-magenta)" />
                </div>
              </div>
            </div>

            {/* 4. Lower Row: Popular Workouts Cards Grid */}
            <div className="db-workouts-section">
              <div className="db-workouts-header">
                <h2 className="db-workouts-title">Popular Workouts</h2>
                <button onClick={() => scrollTo("programs")} className="db-workouts-see-all">See All</button>
              </div>
              <div className="db-workouts-grid">
                {[
                  { title: "Chest Strength", img: "/chest_press.jpg" },
                  { title: "Back Builder", img: "/back_pulldown.jpg" },
                  { title: "Legs Power", img: "/barbell_squat.jpg" },
                  { title: "Shoulders Shred", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400" },
                ].map((workout, index) => (
                  <div key={index} className="db-workout-card">
                    <img src={workout.img} alt={workout.title} className="db-workout-img" />
                    <div className="db-workout-overlay">
                      <span className="db-workout-title-text">{workout.title}</span>
                      <button className="db-workout-btn">
                        <ArrowRight size={16} color="#120c24" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TICKER TAPE BAR */}
      <div style={{ background: "rgba(15, 11, 30, 0.5)", backdropFilter: "blur(10px)", overflow: "hidden", padding: "14px 0", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="ticker-track">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} style={{ display: "flex", alignItems: "center" }}>
              {["300+ ACTIVE MEMBERS", "OPEN SINCE 2019", "5 TRAINING PROGRAMS", "COLOMBO, SRI LANKA", "FROM RS.2,500/MO", "1-ON-1 TRAINING"].map((item) => (
                <span key={item + k} style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "0 28px", color: "rgba(255,255,255,0.6)", fontWeight: 700, fontSize: 13, letterSpacing: 1.5 }}>
                  <Zap size={13} color="var(--accent-cyan)" />{item}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* BENTO FEATURES GRID */}
      <section style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ WHY APEX FIT</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1.1 }}>Built for Elite Performance</h2>
          </div>

          <div className="bento-grid">
            <div className="glass-card bento-big" style={{ gridColumn: "1 / 3", padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 250 }}>
              <div style={{ width: "50px", height: "50px", borderRadius: "14px", background: "rgba(0, 242, 254, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Dumbbell size={24} color="var(--accent-cyan)" />
              </div>
              <div>
                <h3 style={{ fontSize: 24, marginBottom: 8, color: "#ffffff" }}>Industrial-Grade Machines</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.5)", maxWidth: 520 }}>Hack squat rigs, Smith machines, and a full free weights rack from 5–120kg. Engineered for body recomposition and pure strength progression.</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 250 }}>
              <div style={{ width: "50px", height: "50px", borderRadius: "14px", background: "rgba(255, 0, 127, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={22} color="var(--accent-magenta)" />
              </div>
              <div>
                <h3 style={{ fontSize: 20, marginBottom: 8, color: "#ffffff" }}>Coach-Led Routines</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>Dedicated biomechanics and coaching staff active on the floor, correcting patterns, not just pacing behind desks.</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 220 }}>
              <div style={{ width: "50px", height: "50px", borderRadius: "14px", background: "rgba(112, 0, 255, 0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Flame size={22} color="var(--accent-purple)" />
              </div>
              <div>
                <h3 style={{ fontSize: 20, marginBottom: 8, color: "#ffffff" }}>HIIT Metabolic Blocks</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.5)" }}>Calibrated conditioning and circuits designed to trigger lactic thresholds and maximize calorie burn.</p>
              </div>
            </div>

            <div className="glass-card" style={{ padding: "36px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", minHeight: 220, textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", fontSize: 48, fontWeight: 900, color: "#ffffff" }}>
                4.8 <Star size={24} fill="#ffffff" color="#ffffff" style={{ marginLeft: 6 }} />
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.4)", marginTop: 8, letterSpacing: 1 }}>GOOGLE RATINGS</div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS: ACCORDION LIST */}
      <section id="programs" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 44, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ OUR PROGRAMS</div>
              <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Training Protocols</h2>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setProgramIdx(i => Math.max(0, i - 1))} className="dashboard-icon-btn">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => setProgramIdx(i => Math.min(PROGRAMS.length - 1, i + 1))} className="dashboard-icon-btn">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PROGRAMS.map((p, i) => {
              const active = programIdx === i;
              return (
                <div
                  key={i}
                  className={`glass-card program-row-card ${active ? "active" : ""}`}
                  onClick={() => setProgramIdx(i)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "80px 1fr auto",
                    alignItems: "center",
                    gap: 24,
                    padding: "24px 32px",
                    cursor: "pointer",
                    border: active ? "1px solid rgba(0, 242, 254, 0.4)" : "1px solid rgba(255,255,255,0.08)",
                    boxShadow: active ? "0 0 20px rgba(0, 242, 254, 0.15)" : "none"
                  }}
                >
                  <span style={{
                    fontSize: "18px",
                    fontWeight: "800",
                    color: active ? "var(--accent-cyan)" : "rgba(255,255,255,0.5)",
                    background: active ? "rgba(0,242,254,0.1)" : "rgba(255,255,255,0.02)",
                    borderRadius: "12px",
                    width: "48px",
                    height: "48px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: active ? "1px solid rgba(0,242,254,0.2)" : "1px solid rgba(255,255,255,0.05)"
                  }}>{p.num}</span>
                  <div>
                    <h3 style={{ color: "#ffffff", fontSize: "18px", fontWeight: "700", marginBottom: active ? "6px" : "0" }}>{p.title}</h3>
                    {active && <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", lineHeight: "1.6" }}>{p.desc}</p>}
                  </div>
                  <p.icon size={22} color={active ? "var(--accent-cyan)" : "rgba(255,255,255,0.3)"} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EQUIPMENT: MOSAIC */}
      <section id="equipment" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44 }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ GYM FLOOR</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Premium Equipment</h2>
          </div>
          <div className="equipment-mosaic-grid">
            <div className="glass-card equipment-item large" style={{ gridRow: "1 / 3" }}>
              <img src={EQUIPMENT[0].image} alt={EQUIPMENT[0].label} className="equipment-img" />
              <div className="equipment-card-badge">
                <span className="badge-sub">{EQUIPMENT[0].sub}</span>
                <span className="badge-main">{EQUIPMENT[0].label}</span>
              </div>
            </div>
            {EQUIPMENT.slice(1).map((e, i) => (
              <div key={i} className="glass-card equipment-item">
                <img src={e.image} alt={e.label} className="equipment-img" />
                <div className="equipment-card-badge">
                  <span className="badge-sub">{e.sub}</span>
                  <span className="badge-main">{e.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI: BIOMETRIC SCREEN */}
      <section id="bmi" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ BIOMETRIC LAB</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Body Mass Index</h2>
          </div>
          <div className="bmi-dashboard-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
            
            {/* Input Sliders */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px", justifyContent: "center" }}>
              {[{ label: "HEIGHT", unit: "CM", value: bmiHeight, setter: setBmiHeight, min: 120, max: 220 }, { label: "WEIGHT", unit: "KG", value: bmiWeight, setter: setBmiWeight, min: 40, max: 150 }].map(({ label, unit, value, setter, min, max }) => (
                <div key={label} className="glass-card" style={{ padding: "28px 32px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "1.5px", color: "rgba(255,255,255,0.6)" }}>{label}</span>
                    <span style={{ fontSize: "22px", fontWeight: "800", color: "#ffffff" }}>{value} <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>{unit}</span></span>
                  </div>
                  <input type="range" min={min} max={max} value={value} onChange={e => setter(parseInt(e.target.value))} className="glass-slider" />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "11px", color: "rgba(255,255,255,0.3)", fontWeight: "600" }}>
                    <span>{min}</span><span>{max}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Readout panel */}
            <div className="glass-card bmi-readout-panel" style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center", border: "1px solid rgba(0, 242, 254, 0.25)" }}>
              <div style={{ fontSize: "11px", color: "var(--accent-cyan)", fontWeight: "800", letterSpacing: "2px", marginBottom: "16px", fontFamily: "monospace" }}>&gt; BIOMETRIC_SCAN.RUN()</div>
              <div style={{ fontSize: "72px", fontWeight: "900", color: "#ffffff", lineHeight: "1", marginBottom: "4px" }}>{bmi}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", fontFamily: "monospace", marginBottom: "24px" }}>kg/m² — BODY MASS INDEX</div>
              
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "12px 20px", fontWeight: "800", fontSize: "14px", color: bmiLabel.color, letterSpacing: "1px", marginBottom: "28px", display: "inline-block", alignSelf: "flex-start", boxShadow: `0 0 10px rgba(${bmiLabel.color === "#00F2FE" ? "0, 242, 254" : "255, 0, 127"}, 0.15)` }}>
                {bmiLabel.text}
              </div>

              {/* Progress gauge */}
              <div style={{ height: "6px", background: "rgba(255,255,255,0.08)", position: "relative", borderRadius: "3px" }}>
                <div style={{ height: "100%", width: `${Math.min(100, Math.max(5, ((parseFloat(bmi) - 15) / 20) * 100))}%`, background: `linear-gradient(to right, var(--accent-blue), ${bmiLabel.color})`, borderRadius: "3px", transition: "width 0.3s ease", boxShadow: `0 0 8px ${bmiLabel.color}` }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "10px", color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
                <span>15.0</span><span>25.0 OPTIMAL</span><span>35.0</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TRAINERS: CARDS GRID */}
      <section id="trainers" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ THE TEAM</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Your Coaches</h2>
          </div>
          <div className="trainers-grid">
            {TRAINERS.map((t, i) => (
              <div key={i} className="glass-card trainer-card" style={{ overflow: "hidden", padding: "0" }}>
                <div style={{ height: "260px", overflow: "hidden", position: "relative" }}>
                  <img src={t.img} alt={t.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} className="trainer-img" />
                  <span className="trainer-tag">{t.tag}</span>
                </div>
                <div style={{ padding: "28px" }}>
                  <span style={{ fontSize: "12px", color: "var(--accent-cyan)", fontWeight: "700", display: "block", marginBottom: "4px" }}>{t.role}</span>
                  <h3 style={{ fontSize: "22px", color: "#ffffff", fontWeight: "700", marginBottom: "12px" }}>{t.name}</h3>
                  <p style={{ fontSize: "13px", lineHeight: "1.6", color: "rgba(255,255,255,0.5)", marginBottom: "20px" }}>{t.bio}</p>
                  
                  <div style={{ display: "flex", gap: "24px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                    <div>
                      <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", display: "block" }}>EXPERIENCE</span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#ffffff" }}>{t.exp}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", display: "block" }}>SPECIALTY</span>
                      <span style={{ fontSize: "13px", fontWeight: "700", color: "#ffffff" }}>{t.specialty}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS: MAGNIFICENT CARD */}
      <section id="reviews" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div className="glass-card" style={{ padding: "48px", textAlign: "center", position: "relative" }}>
            <Quote size={40} color="var(--accent-cyan)" style={{ opacity: 0.15, position: "absolute", top: "28px", left: "28px" }} />
            <div style={{ marginBottom: "24px" }}>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ TESTIMONIALS</div>
              <h2 style={{ fontSize: "28px", color: "#ffffff" }}>Member Voices</h2>
            </div>
            
            <p style={{ fontSize: "clamp(18px, 2.5vw, 24px)", lineHeight: "1.4", fontStyle: "italic", color: "#ffffff", marginBottom: "28px" }}>
              “{REVIEWS[activeReview].text}”
            </p>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <span style={{ fontWeight: "700", fontSize: "16px", color: "#ffffff" }}>{REVIEWS[activeReview].name}</span>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>{REVIEWS[activeReview].role}</span>
              <div style={{ display: "flex", gap: "4px", marginTop: "4px" }}>
                {[...Array(REVIEWS[activeReview].stars)].map((_, i) => <Star key={i} size={14} color="#FFC107" fill="#FFC107" />)}
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "32px" }}>
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReview(i)}
                  style={{
                    background: activeReview === i ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                    width: activeReview === i ? "32px" : "10px",
                    height: "10px",
                    borderRadius: "5px",
                    transition: "all 0.3s ease"
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING: 3-COLUMN Grid */}
      <section id="pricing" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ MEMBERSHIPS</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Choose Your Plan</h2>
          </div>
          
          <div className="pricing-grid">
            
            {/* Plan 1 */}
            <div className="glass-card pricing-card" style={{ padding: "40px 32px" }}>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: "16px" }}>BASIC</span>
              <div style={{ display: "flex", alignItems: "baseline", marginBottom: "28px" }}>
                <span style={{ fontSize: "20px", fontWeight: "600" }}>Rs. </span>
                <span style={{ fontSize: "48px", fontWeight: "900", color: "#ffffff", margin: "0 4px" }}>2,500</span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>/mo</span>
              </div>
              <ul className="pricing-features-list">
                <li><Check size={16} color="var(--accent-cyan)" /> Operating Hours Gym Access</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Basic Equipment Access</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Locker Room & Showers</li>
              </ul>
              <button onClick={() => scrollTo("contact")} className="btn-glass" style={{ width: "100%", marginTop: "24px" }}>GET STARTED</button>
            </div>

            {/* Plan 2: FEATURED */}
            <div className="glass-card pricing-card glass-featured featured-accent-glow" style={{ padding: "40px 32px", position: "relative" }}>
              <div style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-cyan) 100%)", color: "#0f0b1e", fontSize: "10px", fontWeight: "800", padding: "4px 16px", borderRadius: "20px", letterSpacing: "1px" }}>POPULAR</div>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "var(--accent-cyan)", display: "block", marginBottom: "16px" }}>PRO</span>
              <div style={{ display: "flex", alignItems: "baseline", marginBottom: "28px" }}>
                <span style={{ fontSize: "20px", fontWeight: "600" }}>Rs. </span>
                <span style={{ fontSize: "48px", fontWeight: "900", color: "#ffffff", margin: "0 4px" }}>5,000</span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>/mo</span>
              </div>
              <ul className="pricing-features-list">
                <li><Check size={16} color="var(--accent-cyan)" /> Daily access until 11 PM</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Full Equipment access</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Monthly Trainer Assessment</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Showers & Lockers</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Standard Peak hour booking</li>
              </ul>
              <button onClick={() => scrollTo("contact")} className="btn-gradient" style={{ width: "100%", marginTop: "24px" }}>GET PRO &rarr;</button>
            </div>

            {/* Plan 3 */}
            <div className="glass-card pricing-card" style={{ padding: "40px 32px" }}>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: "16px" }}>ELITE</span>
              <div style={{ display: "flex", alignItems: "baseline", marginBottom: "28px" }}>
                <span style={{ fontSize: "20px", fontWeight: "600" }}>Rs. </span>
                <span style={{ fontSize: "48px", fontWeight: "900", color: "#ffffff", margin: "0 4px" }}>9,500</span>
                <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>/mo</span>
              </div>
              <ul className="pricing-features-list">
                <li><Check size={16} color="var(--accent-cyan)" /> 24/7 Priority Gym Access</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Full Equipment + VIP Section</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Weekly 1-on-1 Trainer Session</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Personalized Nutrition Plan</li>
                <li><Check size={16} color="var(--accent-cyan)" /> Priority Peak Hour booking</li>
              </ul>
              <button onClick={() => scrollTo("contact")} className="btn-glass" style={{ width: "100%", marginTop: "24px" }}>GET ELITE</button>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "80px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: 44, textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2, color: "var(--accent-cyan)", marginBottom: 8 }}>/ FIND US</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", lineHeight: 1 }}>Get In Touch</h2>
          </div>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "40px" }}>
            
            {/* Info cards list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {[{ Icon: Phone, label: "CALL US", value: "123 456 7890", href: "tel:1234567890" }, { Icon: Mail, label: "EMAIL", value: "info@apexfit.lk", href: "mailto:info@apexfit.lk" }, { Icon: MapPin, label: "VISIT", value: "123, Colombo", href: "#" }].map(({ Icon, label, value, href }) => (
                <div key={label} className="glass-card" style={{ display: "flex", gap: "20px", alignItems: "center", padding: "20px" }}>
                  <div style={{ width: "48px", height: "48px", background: "rgba(0, 242, 254, 0.1)", borderRadius: "12px", border: "1px solid rgba(0, 242, 254, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={20} color="var(--accent-cyan)" />
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", color: "rgba(255,255,255,0.4)", marginBottom: "2px" }}>{label}</div>
                    <a href={href} style={{ fontSize: "18px", fontWeight: "700", color: "#ffffff" }}>{value}</a>
                  </div>
                </div>
              ))}
              <div className="glass-card" style={{ padding: "24px" }}>
                <div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>OPERATING HOURS</div>
                <div style={{ fontSize: "14px", fontWeight: "600", color: "rgba(255,255,255,0.6)" }}>Monday – Sunday</div>
                <div style={{ fontSize: "28px", fontWeight: "800", color: "var(--accent-cyan)", marginTop: "4px" }}>6 AM – 11 PM</div>
              </div>
            </div>

            {/* Input fields form */}
            <form onSubmit={e => e.preventDefault()} className="glass-card" style={{ padding: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <h3 style={{ fontSize: "22px", color: "#ffffff", marginBottom: "8px" }}>Send a Message</h3>
              {[{ label: "FULL NAME", type: "text", ph: "John Doe" }, { label: "EMAIL", type: "email", ph: "john@example.com" }].map(({ label, type, ph }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", color: "rgba(255,255,255,0.5)" }}>{label}</label>
                  <input type={type} placeholder={ph} className="glass-input" />
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", color: "rgba(255,255,255,0.5)" }}>MESSAGE</label>
                <textarea rows={4} placeholder="How can we help?" className="glass-input" style={{ resize: "vertical" }} />
              </div>
              <button type="submit" className="btn-gradient" style={{ width: "100%", padding: "16px", marginTop: "8px" }}>
                SEND MESSAGE <ArrowUpRight size={18} />
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="glass-panel" style={{ borderLeft: "none", borderRight: "none", borderBottom: "none", borderTop: "1px solid rgba(255,255,255,0.08)", borderRadius: "0", padding: "32px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", marginTop: "40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <button onClick={() => scrollTo("hero")} style={{ fontSize: "24px", fontWeight: "900", color: "#ffffff", letterSpacing: "-1px" }}>
            APEX FIT<span style={{ color: "var(--accent-cyan)" }}>.</span>
          </button>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", fontWeight: "500" }}>&copy; {new Date().getFullYear()} APEX FIT. Colombo, Sri Lanka.</span>
        </div>
        <div className="footer-links" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          {[
            ["hero", "HOME"],
            ["programs", "PROGRAMS"],
            ["equipment", "EQUIPMENT"],
            ["bmi", "BMI"],
            ["trainers", "TRAINERS"],
            ["pricing", "PRICING"],
            ["contact", "CONTACT"]
          ].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", fontWeight: "700", letterSpacing: "1px", transition: "color 0.2s" }} className="hover-white">{label}</button>
          ))}
        </div>
      </footer>
    </div>
  );
}

const extraStyles = `
  /* Ticker animation */
  @keyframes ticker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  .ticker-track { animation: ticker 25s linear infinite; display: flex; width: max-content; }
  .ticker-track:hover { animation-play-state: paused; }

  /* Mobile menu sidebar matching mockup */
  .sidebar-overlay {
    position: fixed;
    inset: 0;
    background: rgba(10, 5, 20, 0.6);
    backdrop-filter: blur(8px);
    z-index: 1500;
  }
  
  .sidebar-panel {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: #0d0a1b;
    border-bottom-left-radius: 28px;
    border-bottom-right-radius: 28px;
    border-bottom: 2px solid rgba(255, 255, 255, 0.08);
    border-left: 1px solid rgba(255, 255, 255, 0.05);
    border-right: 1px solid rgba(255, 255, 255, 0.05);
    z-index: 2000;
    padding: 24px 20px 32px 20px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6);
    animation: slide-down-drawer 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes slide-down-drawer {
    from { transform: translateY(-100%); }
    to { transform: translateY(0); }
  }

  .sidebar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .sidebar-logo-text {
    font-size: 18px;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: 1px;
  }

  .sidebar-close-btn {
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.2s;
  }

  .sidebar-close-btn:hover {
    opacity: 0.8;
  }

  .sidebar-links-list {
    display: flex;
    flex-direction: column;
  }

  .sidebar-menu-btn {
    width: 100%;
    background: none;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    color: #ffffff;
    font-size: 16px;
    font-weight: 800;
    padding: 18px 0;
    text-align: center;
    cursor: pointer;
    transition: color 0.25s, background 0.25s;
    letter-spacing: 0.5px;
  }

  .sidebar-menu-btn:hover {
    color: #FF9F0A;
    background: rgba(255, 255, 255, 0.01);
  }

  .active-gold {
    color: #FF9F0A !important;
  }

  .sidebar-join-btn {
    width: 100%;
    background: #FF9F0A;
    color: #000000;
    border: none;
    border-radius: 14px;
    font-size: 15px;
    font-weight: 800;
    padding: 15px 0;
    cursor: pointer;
    text-align: center;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 15px rgba(255, 159, 10, 0.25);
    transition: all 0.25s ease;
  }

  .sidebar-join-btn:hover {
    background: #e08b00;
    box-shadow: 0 6px 20px rgba(255, 159, 10, 0.4);
    transform: translateY(-1px);
  }

  /* Sticky Navbar custom additions */
  .nav-logo-btn {
    display: flex;
    align-items: center;
    background: none;
    border: none;
    cursor: pointer;
  }

  .nav-join-btn {
    background: #FF9F0A;
    color: #000000;
    border: none;
    font-weight: 800;
    padding: 10px 24px;
    border-radius: 30px;
    transition: all 0.25s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 15px rgba(255, 159, 10, 0.25);
    cursor: pointer;
  }

  .nav-join-btn:hover {
    background: #e08b00;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 159, 10, 0.4);
  }

  /* Bento Grid */
  .bento-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }

  /* Dashboard icon button */
  .dashboard-icon-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s;
  }
  .dashboard-icon-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
  }

  /* Programs, Equipment, Trainers Grids */
  .equipment-mosaic-grid { display: grid; grid-template-columns: 2fr 1fr; grid-template-rows: 200px 200px; gap: 16px; }
  .equipment-item { position: relative; overflow: hidden; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); }
  .equipment-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
  .equipment-item:hover .equipment-img { transform: scale(1.04); }
  .equipment-card-badge { position: absolute; bottom: 16px; left: 16px; right: 16px; background: rgba(15, 11, 30, 0.65); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 12px 18px; display: flex; flex-direction: column; }
  .badge-sub { font-size: 10px; color: var(--accent-cyan); fontWeight: 700; letter-spacing: 1px; margin-bottom: 2px; }
  .badge-main { font-size: 16px; color: #ffffff; fontWeight: 800; }

  .trainers-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .trainer-img { transition: transform 0.4s ease; }
  .trainer-card:hover .trainer-img { transform: scale(1.03); }
  .trainer-tag { position: absolute; top: 16px; left: 16px; background: rgba(15, 11, 30, 0.7); border: 1px solid rgba(255,255,255,0.1); padding: 4px 12px; border-radius: 20px; font-size: 10px; fontWeight: 700; color: var(--accent-cyan); letter-spacing: 0.5px; }

  /* Pricing features */
  .pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .pricing-card { display: flex; flex-direction: column; justify-content: space-between; min-height: 480px; transition: border 0.3s, transform 0.3s; }
  .featured-accent-glow { border: 1px solid rgba(0, 242, 254, 0.3) !important; box-shadow: 0 10px 30px rgba(0, 242, 254, 0.1) !important; }
  .featured-accent-glow:hover { border-color: rgba(0, 242, 254, 0.5) !important; box-shadow: 0 15px 40px rgba(0, 242, 254, 0.2) !important; }
  .pricing-features-list { list-style: none; display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
  .pricing-features-list li { display: flex; alignItems: center; gap: 10px; font-size: 14px; color: rgba(255,255,255,0.7); }

  .hover-white:hover { color: #ffffff !important; }

  /* Dynamic CSS Active rows */
  .program-row-card { transition: all 0.25s ease; }
  .program-row-card:hover { border-color: rgba(0, 242, 254, 0.3) !important; background: rgba(255,255,255,0.07) !important; }

  /* Media Queries */
  @media (max-width: 1024px) {
    .bento-grid { grid-template-columns: repeat(2, 1fr); }
    .bento-big { grid-column: span 2 !important; }
    .trainers-grid { grid-template-columns: repeat(2, 1fr); }
    .pricing-grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; gap: 32px; }
    .pricing-card { min-height: auto; }
    .mobile-menu-trigger { display: block !important; }
  }

  @media (max-width: 768px) {
    .nav-header { padding: 0 18px; top: 12px; }
    .bento-grid { grid-template-columns: 1fr; }
    .bento-big { grid-column: span 1 !important; }
    .equipment-mosaic-grid { grid-template-columns: 1fr; grid-template-rows: auto; gap: 16px; }
    .equipment-item.large { grid-row: auto !important; }
    .equipment-item { height: 200px; }
    .bmi-dashboard-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
    .trainers-grid { grid-template-columns: 1fr; max-width: 400px; margin: 0 auto; }
    .contact-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
    .program-row-card { grid-template-columns: 1fr auto !important; padding: 18px 20px !important; }
    .program-row-card span { display: none !important; }
  }
`;
