import React from "react";
import { motion, type Variants } from "motion/react";
import { useAuth } from "../context/AuthContext";
import ShaderBackground from "../components/ui/shader-background";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle,
  Database,
  Heart,
  Radar,
  Shield,
  Sparkles,
  Trophy
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }
  })
};

export const LandingPage: React.FC = () => {
  const { loginWithGoogle, bypassAuth } = useAuth();

  const handleScrollToBenefits = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("benefits-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const enterDemo = () => bypassAuth("resident", "Dr. Rohan Mehta", "Junior Resident (Y2)");

  return (
    <div className="min-h-screen bg-zinc-950/40 text-white font-sans selection:bg-emerald-500/30 selection:text-emerald-400 overflow-x-hidden" id="landing-page-root">
      <ShaderBackground />

      {/* ============ 1. HERO — split layout ============ */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-24 lg:pt-28 lg:pb-32" id="hero-section">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">

          {/* Left — copy */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0} className="space-y-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-emerald-500" />
              <span className="text-xs font-medium text-emerald-400 tracking-wide">Academic Health for ophthalmology residency</span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-4xl sm:text-[2.75rem] xl:text-5xl leading-[1.12] text-white">
              <span className="block">A case log measures your hands.</span>
              <span className="block text-emerald-400 mt-1.5">ResiTrend measures the whole resident.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
              Four pillars — academic output, teaching, innovation, and peer recognition —
              quantified on a live Analytics Radar, scored with XP, and climbed through five
              reputation tiers. Every milestone marked self-declared, community-validated,
              or admin-verified, so your record is trusted the day it's written.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={loginWithGoogle}
                className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-sm hover:-translate-y-[2px] transition-all duration-200 shadow-md shadow-emerald-500/20 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
                id="landing-hero-primary-cta"
              >
                <span>Sign in with Google</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={enterDemo}
                className="px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-semibold text-sm hover:bg-zinc-850 hover:text-white hover:-translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                id="landing-hero-sandbox-cta"
              >
                <Database className="h-4 w-4" />
                <span>Explore the demo</span>
              </button>
            </div>

            <p className="text-[11px] text-zinc-500">
              The demo workspace is pre-loaded with a Y2 resident profile — no account needed.{" "}
              <a href="#benefits-section" onClick={handleScrollToBenefits} className="text-zinc-400 underline underline-offset-2 hover:text-white transition-colors" id="landing-hero-secondary-cta">
                Or see how it works
              </a>
            </p>

            {/* Proof strip — the product's core numbers */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6 max-w-lg">
              <div>
                <p className="font-display font-bold text-2xl text-white">4</p>
                <p className="text-[11px] text-zinc-500 leading-snug mt-1">growth pillars on your radar</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-white">5</p>
                <p className="text-[11px] text-zinc-500 leading-snug mt-1">reputation tiers, Emerging → Exceptional</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-white">3</p>
                <p className="text-[11px] text-zinc-500 leading-snug mt-1">verification levels: self, peer, admin</p>
              </div>
            </div>
          </motion.div>

          {/* Right — layered product cards, no fake browser chrome */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0.15} className="relative lg:pl-6">
            {/* Main card: Personal Analytics Radar — the product's signature view */}
            <div className="glass-panel rounded-2xl p-5 space-y-4 relative z-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Radar className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-white">Personal Analytics Radar</span>
                </div>
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider">Dr. Rohan Mehta · Y2</span>
              </div>

              {/* Radar chart: one resident, four pillars — single hue, grid recessive */}
              <svg
                viewBox="0 0 260 210"
                className="w-full max-w-[300px] mx-auto h-auto"
                role="img"
                aria-label="Analytics radar: Academic 78, Teaching 66, Innovation 55, Peer Kudos 72"
              >
                <g className="text-white/10" stroke="currentColor" fill="none" strokeWidth="1">
                  <polygon points="130,41 194,105 130,169 66,105" />
                  <polygon points="130,62.3 172.7,105 130,147.7 87.3,105" />
                  <polygon points="130,83.7 151.3,105 130,126.3 108.7,105" />
                  <line x1="130" y1="105" x2="130" y2="41" />
                  <line x1="130" y1="105" x2="194" y2="105" />
                  <line x1="130" y1="105" x2="130" y2="169" />
                  <line x1="130" y1="105" x2="66" y2="105" />
                </g>
                <g className="text-emerald-400">
                  <polygon
                    points="130,55.1 172.2,105 130,140.2 83.9,105"
                    fill="currentColor"
                    fillOpacity="0.15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <circle cx="130" cy="55.1" r="3" fill="currentColor" />
                  <circle cx="172.2" cy="105" r="3" fill="currentColor" />
                  <circle cx="130" cy="140.2" r="3" fill="currentColor" />
                  <circle cx="83.9" cy="105" r="3" fill="currentColor" />
                </g>
                <g className="text-white/50 font-mono" fill="currentColor" fontSize="9">
                  <text x="130" y="30" textAnchor="middle">Academic</text>
                  <text x="200" y="108" textAnchor="start">Teaching</text>
                  <text x="130" y="186" textAnchor="middle">Innovation</text>
                  <text x="60" y="108" textAnchor="end">Peer Kudos</text>
                </g>
              </svg>

              {/* Pillar readout */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { label: "Academic", value: 78 },
                  { label: "Teaching", value: 66 },
                  { label: "Innovation", value: 55 },
                  { label: "Kudos", value: 72 }
                ].map((p) => (
                  <div key={p.label}>
                    <p className="font-display font-bold text-base text-white leading-none">{p.value}</p>
                    <p className="text-[9px] font-mono text-zinc-500 mt-1">{p.label}</p>
                  </div>
                ))}
              </div>

              {/* Reputation tier rail: Emerging → Exceptional */}
              <div className="space-y-2 border-t border-white/10 pt-4">
                <div className="relative h-1.5 bg-zinc-800 rounded-full">
                  <div className="absolute inset-y-0 left-0 w-1/2 bg-emerald-400 rounded-full" />
                  {[0, 25, 50, 75, 100].map((pos, i) => (
                    <span
                      key={pos}
                      className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full border-2 ${
                        i <= 2 ? "bg-emerald-400 border-emerald-400" : "bg-zinc-800 border-zinc-700"
                      }`}
                      style={{ left: `${pos}%` }}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-white">Respected <span className="text-zinc-500 font-mono font-normal">· 710 XP</span></span>
                  <span className="text-zinc-500 font-mono">next: Influential at 900 XP</span>
                </div>
              </div>
            </div>

            {/* Floating card: admin-verified milestone */}
            <motion.div
              initial={{ opacity: 0, y: 12, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 2 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="hidden md:block absolute -top-8 -right-2 z-20 glass-card rounded-xl p-3.5 w-56"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1.5 min-w-0">
                  <p className="text-[11px] font-medium text-white/85 leading-snug">Publication — IJO case report</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-mono uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">Admin verified</span>
                    <span className="text-[9px] font-mono text-zinc-500">+40 XP</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating card: silent applause */}
            <motion.div
              initial={{ opacity: 0, y: 12, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5 }}
              transition={{ duration: 0.55, delay: 0.6 }}
              className="hidden md:block absolute -bottom-10 -left-4 z-20 glass-card rounded-xl p-3.5 w-64"
            >
              <div className="flex items-start gap-2.5">
                <Heart className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-white/80 leading-snug italic">"Amazing help managing the pediatric refraction rush in OPD today."</p>
                  <p className="text-[9px] text-zinc-500 font-mono mt-1.5">Anonymous · Teamwork</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ 2. BENTO — the platform ============ */}
      <section className="py-20 lg:py-24 bg-zinc-950 border-t border-white/5 relative" id="benefits-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Split section header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:items-end">
            <div className="space-y-3">
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">01 — The platform</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white leading-tight">
                Built around the work you already do
              </h2>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed lg:max-w-sm lg:justify-self-end">
              Operating, publishing, teaching, helping peers — each module feeds a
              pillar of your Academic Health and moves your radar in real time.
            </p>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">

            {/* A — Surgical logbook (featured, wide) */}
            <div className="lg:col-span-4 bg-zinc-900/40 border border-white/5 rounded-2xl p-6 sm:p-7 hover:border-emerald-500/30 transition-colors duration-300 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Activity className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display font-semibold text-lg text-white">Surgical logbook with per-track targets</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Junior residents track cataracts and trabs; SR Retina tracks vitrectomies and buckles.
                  Each of the four tracks has its own case targets, and every logged case earns XP
                  scaled to its complexity.
                </p>
              </div>
              <div className="space-y-3 self-center">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]"><span className="text-white/70">Pars plana vitrectomy</span><span className="font-mono text-zinc-500">8 / 10</span></div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="h-full w-[80%] bg-emerald-400 rounded-full" /></div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px]"><span className="text-white/70">Scleral buckle</span><span className="font-mono text-zinc-500">5 / 10</span></div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="h-full w-1/2 bg-amber-400 rounded-full" /></div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-1 rounded-md">
                  <Sparkles className="h-3 w-3" /> XP auto-awarded per case
                </span>
              </div>
            </div>

            {/* B — AI case sieve */}
            <div className="lg:col-span-2 bg-zinc-900/40 border border-white/5 rounded-2xl p-6 hover:border-teal-500/30 transition-colors duration-300 space-y-4">
              <Brain className="h-5 w-5 text-teal-400" />
              <h3 className="font-display font-semibold text-lg text-white">AI case sieve</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Paste a raw operative note. Gemini extracts the procedure, supervisor,
                complications and XP — de-identified automatically.
              </p>
              <div className="rounded-xl bg-zinc-950/60 border border-white/5 p-3 space-y-2.5">
                <p className="font-mono text-[10px] text-zinc-500 leading-relaxed">"45M RRD lt eye, PPV + SOI under Dr. Nair, mild vit haem…"</p>
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-teal-400 uppercase tracking-wider">
                  <ArrowRight className="h-3 w-3" /> parsed
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-1.5 py-0.5 rounded">PPV</span>
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-1.5 py-0.5 rounded">Complex</span>
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-1.5 py-0.5 rounded">Dr. Nair</span>
                  <span className="text-[9px] font-mono bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">+35 XP</span>
                </div>
              </div>
            </div>

            {/* C — Academic portfolio */}
            <div className="lg:col-span-2 bg-zinc-900/40 border border-white/5 rounded-2xl p-6 hover:border-amber-500/30 transition-colors duration-300 space-y-4">
              <BookOpen className="h-5 w-5 text-amber-400" />
              <h3 className="font-display font-semibold text-lg text-white">A living CV, not a stale one</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Publications, presentations and teaching land on a verified timeline —
                self-declared, community-validated, or admin-verified — linked to your
                ORCID and Google Scholar.
              </p>
              <div className="space-y-2">
                {[
                  { label: "Publication — IJO case report", tier: "Admin verified", color: "text-emerald-400" },
                  { label: "Grand rounds presentation", tier: "Community validated", color: "text-teal-400" },
                  { label: "Wet-lab teaching session", tier: "Self declared", color: "text-zinc-500" }
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-2 text-[10px] border-b border-white/5 pb-2 last:border-0 last:pb-0">
                    <span className="text-white/70 truncate">{item.label}</span>
                    <span className={`font-mono shrink-0 ${item.color}`}>{item.tier}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* D — Standings & peer recognition (wide) */}
            <div className="lg:col-span-4 bg-zinc-900/40 border border-white/5 rounded-2xl p-6 sm:p-7 hover:border-indigo-500/30 transition-colors duration-300 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Trophy className="h-5 w-5 text-indigo-400" />
                <h3 className="font-display font-semibold text-lg text-white">Standings your cohort actually checks</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Institute and national leaderboards ranked by merit XP, alongside anonymous
                  Silent Applause and skill endorsements from the people who scrub in with you.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-2 py-1 rounded-md">Clinical Skills ×12</span>
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-2 py-1 rounded-md">Teaching ×8</span>
                  <span className="text-[9px] font-mono bg-zinc-800 text-white/80 px-2 py-1 rounded-md">Research ×5</span>
                </div>
              </div>
              <div className="space-y-2 self-center">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-950/40 border border-white/5 text-xs">
                  <div className="flex items-center gap-3"><span className="font-mono text-[10px] text-zinc-500 font-bold">01</span><span className="font-medium text-white/85">Dr. Priya Nair</span></div>
                  <span className="font-mono font-bold text-amber-400">850 XP</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-950/40 border border-white/5 text-xs">
                  <div className="flex items-center gap-3"><span className="font-mono text-[10px] text-zinc-500 font-bold">02</span><span className="font-medium text-white/85">Dr. Aahan Shah</span></div>
                  <span className="font-mono font-bold text-amber-400">820 XP</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold">03</span>
                    <span className="font-medium text-white flex items-center gap-1.5">Dr. Rohan Mehta <span className="text-[8px] bg-emerald-500 text-slate-950 px-1 rounded font-bold font-mono">YOU</span></span>
                  </div>
                  <span className="font-mono font-bold text-emerald-400">710 XP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Saturday quiz band — real numbers from the app */}
          <div className="glass-item rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white font-display">Saturday Clinical Quiz</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Five questions, every Saturday, whole cohort ranked. +30 XP per correct answer, +100 bonus for a clean sweep.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1.5 rounded-lg shrink-0">
              This week: Refractive Surgery
            </span>
          </div>
        </div>
      </section>

      {/* ============ 3. FACULTY — split section ============ */}
      <section className="py-20 lg:py-24 bg-zinc-900/20 border-t border-white/5 relative" id="faculty-analytics-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">02 — For faculty</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white leading-tight">
              Directors see the whole program at a glance
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
              Residents self-report; faculty make it credible. The admin panel is
              role-gated to program leadership and keeps the record honest.
            </p>
            <ul className="space-y-3">
              {[
                "Verify or reject resident-declared milestones",
                "Whitelist management for program cohorts",
                "Case density and engagement analytics across the year"
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-xs text-white/80">
                  <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-[1px]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:max-w-xs lg:justify-self-end lg:w-full">
            {[
              { value: "18", label: "Active residents", sub: "✓ whitelisted", subColor: "text-emerald-400" },
              { value: "142", label: "Verified achievements", sub: "+12 this week", subColor: "text-emerald-400" },
              { value: "1,120", label: "Surgical hours tracked", sub: "across 4 tracks", subColor: "text-zinc-500" }
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-4 flex items-center gap-4">
                <Shield className="h-4 w-4 text-emerald-400 shrink-0 hidden lg:block" />
                <div>
                  <p className="font-display font-bold text-2xl text-white leading-none">{stat.value}</p>
                  <p className="text-[11px] text-zinc-400 mt-1.5">{stat.label}</p>
                  <p className={`text-[9px] font-mono mt-0.5 ${stat.subColor}`}>{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4. FINAL CTA ============ */}
      <section className="py-20 bg-zinc-950 border-t border-white/5 relative px-4 sm:px-6 lg:px-8" id="final-cta-section">
        <div className="max-w-6xl mx-auto glass-panel rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white leading-tight">
              Start your record tonight. It takes one sign-in.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Free for residents. Faculty dashboards included. Your first logged case
              is on the board in under a minute.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={loginWithGoogle}
              className="px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-sm hover:-translate-y-[2px] transition-all duration-200 shadow-md shadow-emerald-500/20 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
              id="landing-final-primary-cta"
            >
              <span>Get started with Google</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={enterDemo}
              className="px-8 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-semibold text-sm hover:bg-zinc-850 hover:text-white hover:-translate-y-[2px] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              id="landing-final-sandbox-cta"
            >
              <span>Explore the demo</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="max-w-6xl mx-auto mt-16 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
          <span>ResiTrend — built by residents, for residents.</span>
          <span className="font-mono">© 2026 · Ophthalmology Resident Performance Platform</span>
        </footer>
      </section>
    </div>
  );
};
