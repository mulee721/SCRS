import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  CalendarCheck, BarChart3, ShieldCheck, Bell, Gauge, GraduationCap,
  ArrowRight, CheckCircle2, Users, BookOpen, Star, Zap, Clock,
  CalendarDays, Moon, Mail, MapPin,
} from "lucide-react";
import { SiteLayout } from "@/components/site/Site";
import { CampusBackground } from "@/components/app/CampusBackground";
import { useTheme } from "@/lib/ThemeContext";
import { SITE_STATS, SOCIAL_PROOF, HERO_CHECKLIST, CONTACT_INFO, API_BASE as SITE_CONSTANTS_API } from "@/lib/site-constants";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SCRS – Student Course Registration System" },
      { name: "description", content: "Register for courses, view timetables and track grades at the University." },
    ],
  }),
  component: Home,
});

/* ── theme-aware palette ── */
function getColors(isDark: boolean) {
  return {
    bg:          isDark ? "#0b1626"                : "#ffffff",
    card:        isDark ? "rgba(255,255,255,0.04)" : "#ffffff",
    cardSolid:   isDark ? "#13243a"               : "#ffffff",
    cardBorder:  isDark ? "rgba(255,255,255,0.10)" : "#e2e8f0",
    accent:      isDark ? "#00e5ff" : "#0891b2",
    accent2:     isDark ? "#00bfd4" : "#06b6d4",
    labelAccent: isDark ? "#00e5ff" : "#0e7490",
    border:      isDark ? "rgba(255,255,255,0.10)" : "#e2e8f0",
    text:        isDark ? "#ffffff" : "#334155",
    textMuted:   isDark ? "#cbd5e1" : "#475569",
    sectionBg:   isDark ? "rgba(15,31,53,0.5)" : "#f8fafc",
    inputBg:     isDark ? "rgba(255,255,255,0.06)" : "#ffffff",
    btnText:     isDark ? "#0b1626" : "#ffffff",
  };
}
type Colors = ReturnType<typeof getColors>;

/* ─── data ─────────────────────────────────────────────────── */
const platformFeatures = [
  { icon: CalendarCheck, title: "Conflict Detection",  desc: "Overlapping classes blocked automatically before you confirm registration." },
  { icon: Gauge,         title: "Credit Limits",       desc: "Automatic enforcement of per-semester credit-hour maximums per student." },
  { icon: Bell,          title: "Live Notifications",  desc: "Instant alerts for approvals, grade posts and registration deadlines." },
  { icon: BarChart3,     title: "Reports & Analytics", desc: "Enrollment charts and department stats — export to CSV in one click." },
  { icon: ShieldCheck,   title: "Role-based Access",   desc: "Secure, separate workspaces for students, lecturers and administrators." },
  { icon: GraduationCap, title: "Grade Management",    desc: "Lecturers post grades online; students see results the same moment." },
  { icon: CalendarDays,  title: "Smart Timetable",     desc: "Visual weekly schedule auto-built from your confirmed registrations." },
  { icon: Moon,          title: "Light & Dark Mode",   desc: "Comfortable on every screen, day or night — toggle in one click." },
];

const heroStats = [
  { value: SITE_STATS[0].value, label: SITE_STATS[0].label, icon: Users    },
  { value: SITE_STATS[1].value, label: SITE_STATS[1].label, icon: BookOpen },
  { value: SITE_STATS[2].value, label: SITE_STATS[2].label, icon: Zap      },
];

const roles = [
  { emoji: "🎓", role: "Students",  items: ["Browse & register for courses", "Auto conflict & credit checks", "View GPA, transcript & timetable", "Get instant grade notifications"] },
  { emoji: "📚", role: "Lecturers", items: ["View full class rosters", "Enter and manage grades online", "Track real-time enrollment numbers", "Communicate with students"] },
  { emoji: "🏛️", role: "Admins",    items: ["Manage depts, courses & semesters", "Approve or reject registrations", "Provision lecturer login accounts", "Generate & export detailed reports"] },
];

const steps = [
  { n: "01", title: "Create your account",   desc: "Register in under 2 minutes — name, email, department and a secure password." },
  { n: "02", title: "Browse & pick courses", desc: "Search by department or semester. Conflicts and credit limits are checked automatically." },
  { n: "03", title: "Register & track",      desc: "Submit your selections and track grades, notifications and academic progress live." },
];

const testimonials = [
  { q: "Course registration used to take a full day at the registrar's office. Now it takes 3 minutes online.", name: "Hana Tesfaye",      role: "3rd year, Computer Science", ini: "H" },
  { q: "Managing class rosters, posting grades and seeing dashboards — all in one place. Saves me hours weekly.", name: "Dr. Robert Taylor", role: "Professor, CS Department",    ini: "R" },
  { q: "The admin dashboard replaced 5 spreadsheets. We have real-time visibility into every registration.",      name: "Mekdes Alemu",     role: "Academic Registrar",         ini: "M" },
];

const avatarLetters = ["H", "R", "M", "A"];

const teamMembers = [
  { name: "Prof. Abebe Girma",    role: "Rector, The University",        ini: "AG" },
  { name: "Dr. Sara Tadesse",     role: "Academic Registrar",              ini: "ST" },
  { name: "Mulugeta Kebede",      role: "Lead Engineer",                   ini: "MK" },
  { name: "Tigist Haile",         role: "UX & Product Design",             ini: "TH" },
];

/* ─── shared components ─────────────────────────────────────── */
function Btn({ to, children, outline, C }: { to: string; children: ReactNode; outline?: boolean; C: Colors }) {
  return (
    <Link to={to} style={{ textDecoration: "none" }}>
      <button
        style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "12px 28px", borderRadius: "10px", fontWeight: 700,
          fontSize: "15px", cursor: "pointer", transition: "all 200ms ease-out",
          ...(outline
            ? { background: "transparent", border: `1.5px solid ${C.labelAccent}`, color: C.labelAccent }
            : { background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, border: "none", color: C.btnText, boxShadow: `0 4px 12px ${C.accent}40` }),
        }}
        onMouseEnter={(e) => {
          if (outline) e.currentTarget.style.background = `${C.labelAccent}10`;
          else { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = `0 6px 18px ${C.accent}50`; }
        }}
        onMouseLeave={(e) => {
          if (outline) e.currentTarget.style.background = "transparent";
          else { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 4px 12px ${C.accent}40`; }
        }}
        onMouseDown={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
      >
        {children}
      </button>
    </Link>
  );
}

function SectionBadge({ icon: Icon, label, C }: { icon: typeof Zap; label: string; C: Colors }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: `${C.accent}15`, border: `1px solid ${C.accent}35`, borderRadius: "100px", padding: "5px 16px", marginBottom: "16px" }}>
      <Icon size={12} color={C.accent} />
      <span style={{ color: C.accent, fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px" }}>{label}</span>
    </div>
  );
}

/* ─── page ──────────────────────────────────────────────────── */
function Home() {
  const [mounted, setMounted] = useState(false);
  
  // Ensure component is mounted before accessing theme context
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const C = getColors(isDark);
  const navigate = useNavigate();
  
  // Avoid rendering during SSR
  if (!mounted) return null;

  /* contact form state */
  const [cf, setCf] = useState({ name: "", email: "", msg: "", honeypot: "" });
  const [cfErr, setCfErr] = useState("");
  const [cfLoading, setCfLoading] = useState(false);
  const [cfSent, setCfSent] = useState(false);

  /* handle nav click: scroll to section */
  const handleNavClick = (hash: string) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <SiteLayout>

      {/* ══════════ HERO ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.3 : 0.08} parallax theme={theme} pageType="landing">
        <section id="home" style={{ position: "relative", overflow: "hidden", padding: "clamp(60px, 8vw, 120px) 24px" }}>
          <div style={{ maxWidth: "90rem", margin: "0 auto" }}>
            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Content */}
              <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {/* Badge */}
                <div className="animate-slide-down" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: `${C.accent}20`, border: `1px solid ${C.accent}40`, borderRadius: "100px", padding: "8px 20px", marginBottom: "28px", width: "fit-content" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: C.accent, display: "inline-block" }} />
                  <span style={{ color: C.labelAccent, fontSize: "13px", fontWeight: 700, letterSpacing: "0.5px" }}>MODERN ACADEMIC PLATFORM</span>
                </div>

                {/* Main Headline */}
                <h1 className="animate-fade-up" style={{ color: C.text, fontSize: "clamp(2.75rem, 6vw, 4.5rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em", margin: "0 0 24px", animationDelay: "0.1s" }}>
                  Course Registration<br />
                  <span style={{ background: `linear-gradient(120deg, ${C.accent}, ${C.accent2})`, backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent", display: "inline" }}>Made Simple</span>
                </h1>

                {/* Subheading */}
                <p className="animate-fade-up" style={{ color: C.textMuted, fontSize: "clamp(16px, 2vw, 20px)", lineHeight: 1.7, maxWidth: "540px", margin: "0 0 32px", fontWeight: 500, animationDelay: "0.15s" }}>
                  Streamlined course registration with intelligent conflict detection, real-time grade tracking, and role-based dashboards for students, lecturers, and administrators.
                </p>

                {/* Stats Row */}
                <div className="animate-fade-up" style={{ display: "flex", gap: "24px", marginBottom: "40px", flexWrap: "wrap", animationDelay: "0.2s" }}>
                  {[
                    { num: "10K+", label: "Students Served" },
                    { num: "500+", label: "Courses" },
                    { num: "99.9%", label: "Uptime" },
                  ].map(({ num, label }) => (
                    <div key={label}>
                      <p style={{ color: C.accent, fontSize: "28px", fontWeight: 800, margin: 0, fontFamily: "Plus Jakarta Sans, sans-serif" }}>{num}</p>
                      <p style={{ color: C.textMuted, fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", margin: "4px 0 0" }}>{label}</p>
                    </div>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="animate-fade-up" style={{ display: "flex", gap: "16px", marginBottom: "40px", flexWrap: "wrap", animationDelay: "0.25s" }}>
                  <button style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", borderRadius: "12px", fontWeight: 700, fontSize: "16px", background: `linear-gradient(135deg, ${C.accent}, ${C.accent2})`, color: C.btnText, border: "none", cursor: "pointer", boxShadow: `0 8px 24px ${C.accent}40`, transition: "all 200ms ease-out" }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${C.accent}50`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = `0 8px 24px ${C.accent}40`; }}
                    onClick={() => navigate({ to: "/register" })}>
                    Get Started Free
                    <ArrowRight size={18} />
                  </button>
                  <button style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", borderRadius: "12px", fontWeight: 700, fontSize: "16px", background: "transparent", color: C.labelAccent, border: `2px solid ${C.labelAccent}`, cursor: "pointer", transition: "all 200ms ease-out" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = `${C.labelAccent}10`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateY(0)"; }}
                    onClick={() => handleNavClick("#features")}>
                    Learn More
                  </button>
                </div>

                {/* Features List */}
                <div className="animate-fade-up" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 20px", animationDelay: "0.3s" }}>
                  {["Auto Conflict Detection", "Smart Credit Limits", "Real-Time Grades", "Mobile Optimized"].map((feature) => (
                    <div key={feature} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: `${C.accent}25`, border: `1.5px solid ${C.accent}50`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <CheckCircle2 size={12} color={C.accent} />
                      </div>
                      <span style={{ color: C.text, fontSize: "14px", fontWeight: 600 }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual Section */}
              <div className="hidden lg:flex items-center justify-center" style={{ position: "relative", height: "600px" }}>
                {/* Gradient Background */}
                <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 60% 40%, ${C.accent}15 0%, transparent 65%)`, borderRadius: "24px", zIndex: 0 }} />

                {/* Image Area with Students Photo */}
                <div className="animate-slide-right" style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{
                    width: "100%", 
                    height: "100%", 
                    borderRadius: "20px", 
                    border: `2px solid ${C.border}`,
                    background: isDark ? "linear-gradient(135deg, #1a3a4a, #0f2a3a)" : "linear-gradient(135deg, #e0f7fa, #b3e5fc)",
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    boxShadow: `0 20px 60px ${isDark ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.1)"}`,
                    position: "relative", 
                    overflow: "hidden",
                    backgroundSize: "cover", 
                    backgroundPosition: "center",
                    backgroundImage: `url('/university-campus-bg.svg')`
                  }}>
                    {/* Dark Overlay */}
                    <div style={{ position: "absolute", inset: 0, background: isDark ? "linear-gradient(135deg, rgba(8,145,178,0.2) 0%, rgba(6,182,212,0.1) 100%)" : "linear-gradient(135deg, rgba(8,145,178,0.1) 0%, rgba(6,182,212,0.05) 100%)" }} />
                    
                    {/* Content - Students Illustration */}
                    <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", width: "100%", textAlign: "center" }}>
                      {/* Main Title */}
                      <h3 style={{ color: C.text, fontSize: "28px", fontWeight: 800, margin: "0 0 20px", zIndex: 10, position: "relative" }}>
                        Meet Our Students
                      </h3>

                      {/* Students Group Visualization */}
                      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "-12px", position: "relative", marginBottom: "30px" }}>
                        {/* Student 1 */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: "translateY(16px)" }}>
                          <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: `linear-gradient(135deg, #FFB6C1, #FFC0CB)`, border: `2px solid ${C.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", marginBottom: "4px" }}>👩</div>
                          <div style={{ width: "44px", height: "60px", background: `linear-gradient(135deg, #4a5568, #2d3748)`, borderRadius: "6px" }} />
                        </div>

                        {/* Student 2 (Center - highlighted) */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "24px", zIndex: 10 }}>
                          <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: `linear-gradient(135deg, #87CEEB, #B0E0E6)`, border: `3px solid ${C.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", marginBottom: "6px", boxShadow: `0 8px 24px ${C.accent}40` }}>🧑</div>
                          <div style={{ width: "54px", height: "72px", background: `linear-gradient(135deg, #3b82f6, #1e40af)`, borderRadius: "8px" }} />
                        </div>

                        {/* Student 3 */}
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: "translateY(16px)" }}>
                          <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: `linear-gradient(135deg, #D2B48C, #DEB887)`, border: `2px solid ${C.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", marginBottom: "4px" }}>👨</div>
                          <div style={{ width: "44px", height: "60px", background: `linear-gradient(135deg, #4a5568, #2d3748)`, borderRadius: "6px" }} />
                        </div>
                      </div>

                      {/* Subtitle */}
                      <p style={{ color: C.textMuted, fontSize: "16px", fontWeight: 600, margin: 0, position: "relative", zIndex: 10 }}>
                        Ready to register courses
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </CampusBackground>

      {/* ══════════ ABOUT ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.18 : 0.1} parallax={false} theme={theme} pageType="landing">
        <section id="about" style={{ padding: "72px 24px" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", background: C.sectionBg, padding: "48px clamp(20px, 4vw, 48px)", borderRadius: "24px", border: `1px solid ${C.border}` }}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* text */}
              <div>
                <SectionBadge icon={GraduationCap} label="About SCRS" C={C} />
                <h2 style={{ color: C.text, fontSize: "clamp(1.75rem, 4vw, 2.625rem)", fontWeight: 700, margin: "0 0 20px", lineHeight: 1.2 }}>
                  Built for The University
                </h2>
                <p style={{ color: C.textMuted, fontSize: "16px", lineHeight: 1.75, margin: "0 0 16px" }}>
                  SCRS replaces paper forms and long registrar queues with a single online platform. Students register for courses with automatic credit-limit and timetable-conflict checks, lecturers manage their classes and grades, and administrators oversee semesters, departments and reports.
                </p>
                <p style={{ color: C.textMuted, fontSize: "16px", lineHeight: 1.75, margin: "0 0 32px" }}>
                  Designed to be fast, accessible on any device and easy to use for everyone on campus — from the first-year student to the head of the registrar office.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  {["Fast & reliable", "Mobile-friendly", "Accessible", "Secure"].map((tag) => (
                    <span key={tag} style={{ background: `${C.accent}15`, border: `1px solid ${C.accent}35`, color: C.accent, borderRadius: "100px", padding: "5px 14px", fontSize: "13px", fontWeight: 600 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* team grid */}
              <div>
                <p style={{ color: C.textMuted, fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "20px" }}>The team behind it</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  {teamMembers.map(({ name, role: r, ini }) => (
                    <div key={name} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "16px", padding: "20px", display: "flex", alignItems: "center", gap: "12px", transition: "border-color 200ms" }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${C.accent}50`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor = C.border; }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "50%", flexShrink: 0, background: `${C.accent}20`, border: `1.5px solid ${C.accent}40`, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, fontWeight: 700, fontSize: "14px", fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                        {ini}
                      </div>
                      <div>
                        <p style={{ color: C.text, fontSize: "14px", fontWeight: 600, margin: "0 0 2px" }}>{name}</p>
                        <p style={{ color: C.textMuted, fontSize: "12px", margin: 0 }}>{r}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </CampusBackground>

      {/* ══════════ FEATURES ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.18 : 0.1} parallax={false} theme={theme} pageType="landing">
        <section id="features" style={{ padding: "72px 24px", borderTop: `1px solid ${C.border}` }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", background: C.sectionBg, padding: "48px clamp(20px, 4vw, 40px)", borderRadius: "24px", border: `1px solid ${C.border}` }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <SectionBadge icon={Zap} label="Platform features" C={C} />
              <h2 style={{ color: C.text, fontSize: "clamp(1.75rem, 4vw, 2.625rem)", fontWeight: 700, margin: "0 0 16px" }}>Everything your campus needs</h2>
              <p style={{ color: C.textMuted, fontSize: "17px", lineHeight: 1.6, maxWidth: "520px", margin: "0 auto" }}>
                From first registration to final transcript — SCRS handles the full academic lifecycle.
              </p>
            </div>
            <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
              {platformFeatures.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "18px", padding: "28px", position: "relative", overflow: "hidden", transition: "all 200ms ease-out", cursor: "default" }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = `${C.accent}60`; el.style.transform = "translateY(-4px)"; el.style.boxShadow = `0 16px 40px ${C.accent}12`; }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = C.border; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, transparent, ${C.accent}60, transparent)`, opacity: 0.6 }} />
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: `${C.accent}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    <Icon size={22} color={C.accent} />
                  </div>
                  <h3 style={{ color: C.text, fontSize: "16px", fontWeight: 700, margin: "0 0 10px" }}>{title}</h3>
                  <p style={{ color: C.textMuted, fontSize: "14px", lineHeight: 1.65, margin: 0 }}>{desc}</p>
                  <span style={{ position: "absolute", right: "16px", bottom: "-8px", fontSize: "72px", fontWeight: 700, color: `${C.text}04`, pointerEvents: "none", userSelect: "none", lineHeight: 1, fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CampusBackground>

      {/* ══════════ HOW IT WORKS ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.2 : 0.12} parallax theme={theme} pageType="landing">
        <section style={{ borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: "72px 24px" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", background: C.sectionBg, padding: "48px clamp(20px, 4vw, 40px)", borderRadius: "24px", border: `1px solid ${C.border}` }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <SectionBadge icon={Clock} label="How it works" C={C} />
              <h2 style={{ color: C.text, fontSize: "clamp(1.75rem, 4vw, 2.625rem)", fontWeight: 700, margin: "0 0 16px" }}>Up and running in minutes</h2>
              <p style={{ color: C.textMuted, fontSize: "17px", lineHeight: 1.6, maxWidth: "480px", margin: "0 auto" }}>Three simple steps to your complete academic management portal.</p>
            </div>
            <div style={{ display: "grid", gap: "32px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {steps.map(({ n, title, desc }) => (
                <div key={n} style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                  <div style={{ width: "56px", height: "56px", flexShrink: 0, borderRadius: "14px", border: `1.5px solid ${C.accent}50`, background: `${C.accent}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 700, color: C.accent, boxShadow: `0 0 16px ${C.accent}20`, fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                    {n}
                  </div>
                  <div style={{ paddingTop: "4px" }}>
                    <h3 style={{ color: C.text, fontSize: "17px", fontWeight: 700, margin: "0 0 10px" }}>{title}</h3>
                    <p style={{ color: C.textMuted, fontSize: "14px", lineHeight: 1.65, margin: 0 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CampusBackground>

      {/* ══════════ ROLES ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.15 : 0.08} parallax={false} theme={theme} pageType="landing">
        <section style={{ padding: "72px 24px" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", background: C.sectionBg, padding: "48px clamp(20px, 4vw, 40px)", borderRadius: "24px", border: `1px solid ${C.border}` }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <SectionBadge icon={Users} label="Who it's for" C={C} />
              <h2 style={{ color: C.text, fontSize: "clamp(1.75rem, 4vw, 2.625rem)", fontWeight: 700, margin: "0 0 16px" }}>Built for every role on campus</h2>
              <p style={{ color: C.textMuted, fontSize: "17px", lineHeight: 1.6, maxWidth: "480px", margin: "0 auto" }}>One system, three tailored dashboards — each showing only what you need.</p>
            </div>
            <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {roles.map(({ emoji, role, items }) => (
                <div key={role} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "20px", overflow: "hidden", transition: "all 200ms ease-out" }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = `${C.accent}60`; el.style.transform = "translateY(-6px)"; el.style.boxShadow = `0 20px 50px ${C.accent}15`; }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = C.border; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}>
                  <div style={{ background: isDark ? "linear-gradient(135deg, #0f2030, #162840)" : "linear-gradient(135deg, #e0f7fa, #f0f9ff)", borderBottom: `1px solid ${C.border}`, padding: "28px" }}>
                    <span style={{ fontSize: "44px" }}>{emoji}</span>
                    <h3 style={{ color: C.text, fontSize: "22px", fontWeight: 700, margin: "12px 0 6px" }}>{role}</h3>
                    <span style={{ display: "inline-block", background: `${C.accent}20`, border: `1px solid ${C.accent}40`, color: C.accent, borderRadius: "100px", padding: "3px 12px", fontSize: "12px", fontWeight: 600 }}>Tailored dashboard</span>
                  </div>
                  <div style={{ padding: "24px" }}>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {items.map((item) => (
                        <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", color: C.textMuted, fontSize: "14px", padding: "6px 0" }}>
                          <CheckCircle2 size={15} color={C.accent} style={{ flexShrink: 0 }} />{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CampusBackground>

      {/* ══════════ TESTIMONIALS ══════════ */}
      <CampusBackground overlayOpacity={isDark ? 0.2 : 0.12} parallax theme={theme} pageType="landing">
        <section id="testimonials" style={{ borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: "72px 24px" }}>
          <div style={{ maxWidth: "80rem", margin: "0 auto", background: C.sectionBg, padding: "48px clamp(20px, 4vw, 40px)", borderRadius: "24px", border: `1px solid ${C.border}` }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <SectionBadge icon={Star} label="Testimonials" C={C} />
              <h2 style={{ color: C.text, fontSize: "clamp(1.75rem, 4vw, 2.625rem)", fontWeight: 700, margin: 0 }}>Loved by the campus</h2>
            </div>
            <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
              {testimonials.map(({ q, name, role: r, ini }) => (
                <div key={name} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: "18px", padding: "28px", transition: "all 200ms ease-out" }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = `${C.accent}50`; el.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = C.border; el.style.transform = "translateY(0)"; }}>
                  <div style={{ display: "flex", gap: "3px", marginBottom: "20px" }}>
                    {[...Array(5)].map((_, i) => <Star key={i} size={15} color={C.accent} fill={C.accent} />)}
                  </div>
                  <p style={{ color: C.textMuted, fontSize: "14px", lineHeight: 1.7, margin: "0 0 24px" }}>"{q}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", borderTop: `1px solid ${C.border}`, paddingTop: "20px" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: `${C.accent}20`, border: `1.5px solid ${C.accent}40`, display: "flex", alignItems: "center", justifyContent: "center", color: C.accent, fontWeight: 700, fontSize: "14px", flexShrink: 0, fontFamily: "Plus Jakarta Sans, sans-serif" }}>{ini}</div>
                    <div>
                      <p style={{ color: C.text, fontWeight: 700, fontSize: "14px", margin: "0 0 2px" }}>{name}</p>
                      <p style={{ color: C.textMuted, fontSize: "12px", margin: 0, opacity: 0.7 }}>{r}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </CampusBackground>

    </SiteLayout>
  );
}
