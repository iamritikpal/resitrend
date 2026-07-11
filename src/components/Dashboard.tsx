import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import {
  getResidentType,
  SURGICAL_REQUIREMENTS,
  matchesProcedure
} from "../lib/surgicalConfig";
import {
  Award,
  Zap,
  Trophy,
  Plus,
  CheckCircle,
  Calendar,
  User,
  Heart,
  Sparkles,
  Stethoscope,
  Activity,
  Clock,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Send,
  Mic,
  Info,
  TrendingUp,
  BrainCircuit,
  Layers
} from "lucide-react";

import { HIGH_FIDELITY_DEMO_LOGS, triggerToast } from "../lib/demoData";

// Surgical log interface
export interface SurgicalLog {
  id: string;
  date: string;
  procedure: string;
  supervisor: string;
  role: "Assisted" | "Performed" | "Observed";
  difficulty: "Easy" | "Medium" | "Complex";
  complications: string;
}

// Milestone interface
interface Milestone {
  id: string;
  category: string;
  current: number;
  target: number;
  badgeName: string;
  iconName: string;
}

export const Dashboard: React.FC<{
  setActiveTab: (tab: string) => void;
  surgicalLogs: SurgicalLog[];
  setSurgicalLogs: React.Dispatch<React.SetStateAction<SurgicalLog[]>>;
}> = ({ setActiveTab, surgicalLogs, setSurgicalLogs }) => {
  const { profile, profiles, isFirebaseActive, updateProfileBio } = useAuth();

  const residentType = useMemo(() => getResidentType(profile?.year || "Junior Resident"), [profile]);
  const requirements = useMemo(() => SURGICAL_REQUIREMENTS[residentType], [residentType]);

  // Pitch presentation and HIPAA privacy states
  const [pitchMode, setPitchMode] = useState<boolean>(() => {
    return localStorage.getItem("resitrend_pitch_demo_mode") === "true";
  });
  const [privacyActive, setPrivacyActive] = useState<boolean>(() => {
    return localStorage.getItem("resitrend_privacy_active") === "true";
  });
  // Demo tools panel is collapsed by default to keep the dashboard calm
  const [showDemoTools, setShowDemoTools] = useState<boolean>(false);

  // AI Case Sieve input and parse states
  const [clinicalNoteInput, setClinicalNoteInput] = useState("");
  const [isSieving, setIsSieving] = useState(false);
  const [sievedCase, setSievedCase] = useState<{
    procedureName: string;
    supervisor: string;
    complications: string;
    points: number;
    difficulty: string;
    summary: string;
    patientId: string;
  } | null>(null);
  const [sieveError, setSieveError] = useState<string | null>(null);

  // Quick select procedures dynamically populated from specialty requirements
  const quickProcedures = useMemo(() => {
    return requirements.map(req => req.name).concat("Other");
  }, [requirements]);

  // Local state for Quick Log
  const [logDate, setLogDate] = useState(new Date().toISOString().split("T")[0]);
  const [logProcedure, setLogProcedure] = useState("");
  const [logSupervisor, setLogSupervisor] = useState("Dr. Nair");
  const [logRole, setLogRole] = useState<"Assisted" | "Performed" | "Observed">("Performed");
  const [logDifficulty, setLogDifficulty] = useState<"Easy" | "Medium" | "Complex">("Medium");
  const [logStatus, setLogStatus] = useState<string | null>(null);

  // Set default selection when quick procedures change
  useEffect(() => {
    if (quickProcedures && quickProcedures.length > 0) {
      setLogProcedure(quickProcedures[0]);
    }
  }, [quickProcedures]);

  // Peer nomination state
  const [isNominateOpen, setIsNominateOpen] = useState(false);
  const [nomineeId, setNomineeId] = useState("");
  const [nominationCategory, setNominationCategory] = useState("Emergency support");
  const [nominationMessage, setNominationMessage] = useState("");
  const [nominationStatus, setNominationStatus] = useState<string | null>(null);

  // Simulated AI Buddy State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [aiHistory, setAiHistory] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Hello! I am your AI Ophthalmic Assistant. I can assist you with case log analysis, high-yield clinical MCQs, or surgical technique tips. How can I support your clinical rotation today?" }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const supervisorList = ["Dr. Nair", "Dr. Mehta", "Dr. Sharma", "Dr. Sengupta", "Dr. Rao"];

  // Handle Quick Surgical Log Submit
  const handleQuickLog = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: SurgicalLog = {
      id: "log_" + Date.now(),
      date: logDate,
      procedure: logProcedure,
      supervisor: logSupervisor,
      role: logRole,
      difficulty: logDifficulty,
      complications: "None"
    };

    const updated = [newLog, ...surgicalLogs];
    setSurgicalLogs(updated);
    localStorage.setItem("resitrend_surgical_logs", JSON.stringify(updated));

    setLogStatus("Procedure logged successfully! +20 Logbook XP added.");
    setTimeout(() => setLogStatus(null), 3000);
  };

  // Gamified Milestones Radar progress based on active specialty
  const milestones = useMemo<Milestone[]>(() => {
    const list: Milestone[] = requirements.slice(0, 3).map((req, idx) => {
      const current = surgicalLogs.filter(l => matchesProcedure(l.procedure, req.name)).length;
      return {
        id: `m_${idx}`,
        category: req.label,
        current,
        target: req.target,
        badgeName: `${req.name} Master`,
        iconName: idx === 0 ? "⚡" : idx === 1 ? "👁️" : "🔮"
      };
    });

    // Add peer kudos as a final matching milestone
    list.push({
      id: "m_kudos",
      category: "Peer Kudos",
      current: profile?.recognitionXp ? Math.floor(profile.recognitionXp / 10) : 12,
      target: 30,
      badgeName: "Social Star",
      iconName: "🤝"
    });

    return list;
  }, [requirements, surgicalLogs, profile]);

  // Unlocked Badges shelf based on active subspecialty
  const badges = useMemo(() => {
    const list = [
      { name: "Emergency Expert", desc: "Logged 5 emergency eye procedures", icon: "🏥", color: "from-rose-500/20 to-red-600/20", unlocked: true },
      { name: "OCT Master", desc: "Analyzed 100+ high-definition macular scans", icon: "🔬", color: "from-cyan-500/20 to-blue-600/20", unlocked: true },
      { name: "Cornea Crusader", desc: "Assisted in 3 corneal transplants", icon: "🌐", color: "from-teal-500/20 to-emerald-600/20", unlocked: true },
    ];

    requirements.slice(0, 2).forEach((req, idx) => {
      const count = surgicalLogs.filter(l => matchesProcedure(l.procedure, req.name)).length;
      list.push({
        name: `${req.label} Pioneer`,
        desc: `Log ${req.target} ${req.label} surgeries`,
        icon: idx === 0 ? "⚡" : "👁️",
        color: idx === 0 ? "from-amber-500/20 to-orange-600/20" : "from-purple-500/20 to-indigo-600/20",
        unlocked: count >= req.target
      });
    });

    return list;
  }, [requirements, surgicalLogs]);

  // Weighted score algorithm
  // distribution: 30% Clinical (Endorsements), 20% Academics (XP), 15% Logbook (Surgeries), 10% Attendance, 10% Research, 10% Faculty Eval, 5% Teamwork (Kudos)
  const weightedScoreData = useMemo(() => {
    const profileAny = profile as any;
    const clinicalScore = Math.min(100, (profileAny?.endorsementCounts ? (Object.values(profileAny.endorsementCounts).reduce((acc: any, val: any) => Number(acc) + Number(val), 0) as number) * 8 : 45));
    const academicsScore = Math.min(100, (profileAny?.academicXp ? Number(profileAny.academicXp) / 3 : 70));

    // Calculate precise logbook score based on medical curriculum completion percentage
    const totalTargetCases = requirements.reduce((acc, r) => acc + r.target, 0);
    const loggedCappedCases = requirements.reduce((acc, r) => {
      const loggedCount = surgicalLogs.filter(log => matchesProcedure(log.procedure, r.name)).length;
      return acc + Math.min(r.target, loggedCount);
    }, 0);

    const logbookScore = totalTargetCases > 0
      ? Math.round((loggedCappedCases / totalTargetCases) * 100)
      : 50;

    const attendanceScore = 96; // stable simulated high-tier attendance
    const researchScore = profileAny?.googleScholar ? 85 : 40;
    const facultyEval = 88; // average faculty evaluation
    const teamworkScore = Math.min(100, (profileAny?.recognitionXp ? Number(profileAny.recognitionXp) / 2.5 : 65));

    const finalWeightedScore = Math.round(
      (clinicalScore * 0.3) +
      (academicsScore * 0.2) +
      (logbookScore * 0.15) +
      (attendanceScore * 0.1) +
      (researchScore * 0.1) +
      (facultyEval * 0.1) +
      (teamworkScore * 0.05)
    );

    const chart = [
      { name: "Clinical Skills", value: Math.round(clinicalScore * 0.3), fullVal: clinicalScore, weight: "30%", color: "#06b6d4" },
      { name: "Academic XP", value: Math.round(academicsScore * 0.2), fullVal: academicsScore, weight: "20%", color: "#a855f7" },
      { name: "OT Logbook", value: Math.round(logbookScore * 0.15), fullVal: logbookScore, weight: "15%", color: "#10b981" },
      { name: "Attendance", value: Math.round(attendanceScore * 0.1), fullVal: attendanceScore, weight: "10%", color: "#f59e0b" },
      { name: "Research Link", value: Math.round(researchScore * 0.1), fullVal: researchScore, weight: "10%", color: "#3b82f6" },
      { name: "Faculty Eval", value: Math.round(facultyEval * 0.1), fullVal: facultyEval, weight: "10%", color: "#ec4899" },
      { name: "Team Kudos", value: Math.round(teamworkScore * 0.05), fullVal: teamworkScore, weight: "5%", color: "#e11d48" },
    ];

    return { finalWeightedScore, chart };
  }, [profile, surgicalLogs, requirements]);

  // Average milestone completion, for the summary stat tile
  const avgMilestoneProgress = useMemo(() => {
    if (!milestones.length) return 0;
    const sum = milestones.reduce((acc, m) => acc + Math.min(100, (m.current / m.target) * 100), 0);
    return Math.round(sum / milestones.length);
  }, [milestones]);

  // Live feed data state (stored in local storage to simulate viral loop)
  const [feedItems, setFeedItems] = useState<Array<{ id: string; user: string; text: string; time: string; type: "nomination" | "milestone" | "kudos" }>>(() => {
    const cached = localStorage.getItem("resitrend_live_feed");
    if (cached) return JSON.parse(cached);
    return [
      { id: "f1", user: "Dr. Sandeep Sharma", text: "nominated Dr. Priya Patel for 'Emergency Support' with: 'Splendid handling of 3 deep corneal lacerations on call last night!'", time: "10m ago", type: "nomination" },
      { id: "f2", user: "Dr. Rohan Roy", text: "reached 50 Phaco cases! Unlocked 'Phaco Pioneer' Badge.", time: "2h ago", type: "milestone" },
      { id: "f3", user: "Dr. Ananya Nair", text: "sent Silent Applause kudos to Dr. Kabir Sen: 'Thank you for covering my clinical round in OPD today!'", time: "4h ago", type: "kudos" },
      { id: "f4", user: "Dr. Vikram Seth", text: "published a paper in IJO (Indian Journal of Ophthalmology) on Keratoconus trends.", time: "1d ago", type: "milestone" }
    ];
  });

  // Submit Peer Nomination
  const handleNominate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomineeId || !nominationMessage.trim()) {
      setNominationStatus("Please choose a resident and supply a citation reason.");
      return;
    }

    const selectedNominee = profiles.find(p => p.uid === nomineeId);
    const nomineeName = selectedNominee ? selectedNominee.displayName : "Resident";

    const newItem = {
      id: "f_" + Date.now(),
      user: profile?.displayName || "Resident",
      text: `nominated ${nomineeName} for '${nominationCategory}' with: "${nominationMessage.trim()}"`,
      time: "Just now",
      type: "nomination" as const
    };

    const updatedFeed = [newItem, ...feedItems];
    setFeedItems(updatedFeed);
    localStorage.setItem("resitrend_live_feed", JSON.stringify(updatedFeed));

    setNominationMessage("");
    setNomineeId("");
    setIsNominateOpen(false);
    setNominationStatus("Nomination posted successfully to Live Feed!");
    setTimeout(() => setNominationStatus(null), 3000);
  };

  // AI assistant responses matching ophthalmic case requests
  const handleAiSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;

    const userText = aiMessage.trim();
    const newHistory = [...aiHistory, { sender: "user" as const, text: userText }];
    setAiHistory(newHistory);
    setAiMessage("");
    setIsAiTyping(true);

    // Simulate AI clinical reasoning
    setTimeout(() => {
      let aiResponse = "";
      const query = userText.toLowerCase();

      if (query.includes("phaco") || query.includes("cataract")) {
        aiResponse = "For Phacoemulsification documentation: Ensure to detail corneal incision size (e.g., 2.8mm clear corneal), capsulorhexis integrity, phaco power mode used (e.g., torsional burst), and irrigation volume. Would you like me to draft a standardized operative note template for your next log entry?";
      } else if (query.includes("glaucoma") || query.includes("oct") || query.includes("scans")) {
        aiResponse = "Ophthalmic Core Tip: When evaluating AS-OCT (Anterior Segment OCT) scans, look closely at the scleral spur marker to measure angle opening distance (AOD-500/750). Narrow angles (< 20 degrees) indicate potential pupillary block. Recommended reading: AAO BCSC Section 10 (Glaucoma).";
      } else if (query.includes("quiz") || query.includes("mcq") || query.includes("question")) {
        aiResponse = "Here is a high-yield Ophthalmic MCQ practice case:\n\n**Case**: A 62-year-old male presents with sudden, painless, unilateral vision loss. Fundoscopy reveals widespread intraretinal hemorrhages in all four quadrants, dilated tortuous veins, and optic disc edema ('blood and thunder' appearance).\n\n**Question**: What is the most likely diagnosis?\nA) Central Retinal Artery Occlusion (CRAO)\nB) Central Retinal Vein Occlusion (CRVO)\nC) Exudative Macular Degeneration\nD) Diabetic Retinopathy\n\n*Type the correct letter (A/B/C/D) to answer!*";
      } else if (query.trim().toUpperCase() === "B") {
        aiResponse = "Excellent choice! 🎉 **B) Central Retinal Vein Occlusion (CRVO)** is correct. The classic 'blood and thunder' fundus appearance is pathognomonic for CRVO, whereas CRAO presents with a pale retina and a cherry-red spot. You gained +15 simulated Study XP!";
      } else {
        aiResponse = "Interesting clinical inquiry! In ophthalmology, precise visual acuity, anterior chamber status (flare/cells), IOP, and dilated fundus details are key parameters. If this is an emergencies/on-call trauma case, ensure corneal integrity is preserved and check for a Seidel positive leak under fluorescein staining.";
      }

      setAiHistory(prev => [...prev, { sender: "ai" as const, text: aiResponse }]);
      setIsAiTyping(false);
    }, 1200);
  };

  // Toggle the Hack-Eye-Thon presentation dataset / demo profile
  const handleTogglePitch = () => {
    const nextMode = !pitchMode;
    setPitchMode(nextMode);
    localStorage.setItem("resitrend_pitch_demo_mode", String(nextMode));

    const toggleEvent = new CustomEvent("resitrend-toggle-demo", { detail: nextMode });
    window.dispatchEvent(toggleEvent);

    if (nextMode) {
      // 1. Force role to "Senior Resident (Retina)"
      if (updateProfileBio) {
        updateProfileBio(profile?.bio || "", "Senior Resident (Retina)" as any);
      }
      // 2. Inject dense logs dataset
      const injectEvent = new CustomEvent("resitrend-inject-demo", { detail: HIGH_FIDELITY_DEMO_LOGS });
      window.dispatchEvent(injectEvent);
      triggerToast("Retina Presentation Dataset Loaded!", "+50 pts added to Retina Portfolio | Milestone Achieved.");
    } else {
      // Revert
      if (updateProfileBio) {
        updateProfileBio(profile?.bio || "", "Junior Resident (Y2)" as any);
      }
      localStorage.removeItem("resitrend_pitch_demo_mode");
      localStorage.removeItem("resitrend_surgical_logs");
      window.location.reload();
    }
  };

  // Toggle HIPAA de-identification masking
  const handleTogglePrivacy = () => {
    const nextPrivacy = !privacyActive;
    setPrivacyActive(nextPrivacy);
    localStorage.setItem("resitrend_privacy_active", String(nextPrivacy));
    triggerToast(
      nextPrivacy ? "HIPAA De-identification Active" : "HIPAA De-identification Paused",
      nextPrivacy ? "Patient PII & Supervisor names masked dynamically" : "Raw clinical identifiers exposed"
    );
  };

  // Run the AI Case-Sieve parse against the Gemini backend
  const handleAiSieve = async () => {
    if (!clinicalNoteInput.trim()) {
      setSieveError("Please provide an operative note first.");
      return;
    }
    setIsSieving(true);
    setSieveError(null);
    setSievedCase(null);

    try {
      const res = await fetch("/api/gemini/parse-clinical-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicalNote: clinicalNoteInput,
          residentTier: profile?.year || "Senior Resident (Retina)"
        })
      });

      const data = await res.json();
      if (data.success && data.data) {
        setSievedCase(data.data);
        triggerToast("Case Sieved Successfully!", "Mapped complications and extracted points cleanly");
      } else {
        setSieveError(data.error || "Failed to parse note.");
      }
    } catch (err: any) {
      setSieveError("API unreachable or Gemini key missing.");
      console.error(err);
    } finally {
      setIsSieving(false);
    }
  };

  // Shared card / control class fragments (theme-safe, matching the rest of the app)
  const cardClass = "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm";
  const innerTileClass = "bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl";

  return (
    <div className="space-y-6 animate-fade-in text-slate-900 dark:text-white" id="resident_dashboard_root">

      {/* 1. Welcome header */}
      <div className={`${cardClass} p-5 sm:p-6`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-2xl shrink-0 overflow-hidden">
              {profile?.photoUrl ? (
                <img src={profile.photoUrl} alt="Resident" className="w-full h-full object-cover" />
              ) : (
                "👁️"
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white font-display">
                  Welcome back, {profile?.displayName?.split(" ").slice(0, 2).join(" ") || "Resident"}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                  {profile?.reputationLevel || "Emerging"}
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-slate-400" /> {profile?.year || "Junior Resident"}</span>
                <span className="hidden sm:inline h-3 w-px bg-slate-200 dark:bg-slate-700" />
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-emerald-500" /> On duty · {residentType.replace("SR ", "").replace("JR", "General")} rotation</span>
              </p>
            </div>
          </div>

          {/* Monthly Score Widget */}
          <div className={`${innerTileClass} px-5 py-3.5 flex items-center gap-4 self-stretch md:self-auto`}>
            <div>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-medium">Monthly score</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 font-display">
                  {weightedScoreData.finalWeightedScore}
                </span>
                <span className="text-slate-400 text-xs">/ 100</span>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200 dark:bg-slate-700" />
            <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-500" />
                <span>Rank <strong className="text-slate-900 dark:text-white">#4</strong> in cohort</span>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">Top 5% of department</p>
            </div>
          </div>
        </div>
      </div>

      {/* Status toasts */}
      {nominationStatus && (
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 p-3.5 rounded-xl flex items-center gap-2.5 text-sm text-emerald-700 dark:text-emerald-400 animate-fade-in">
          <CheckCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{nominationStatus}</span>
        </div>
      )}
      {logStatus && (
        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 p-3.5 rounded-xl flex items-center gap-2.5 text-sm text-emerald-700 dark:text-emerald-400 animate-fade-in">
          <Sparkles className="h-4.5 w-4.5 shrink-0" />
          <span>{logStatus}</span>
        </div>
      )}

      {/* 2. Quick stat tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Academic Power", value: `${profile?.totalXp ?? 0}`, unit: "XP", icon: TrendingUp, tint: "text-emerald-600 dark:text-emerald-400" },
          { label: "OT Cases Logged", value: `${surgicalLogs.length}`, unit: "cases", icon: Stethoscope, tint: "text-teal-600 dark:text-teal-400" },
          { label: "Milestone Progress", value: `${avgMilestoneProgress}`, unit: "%", icon: Trophy, tint: "text-amber-600 dark:text-amber-400" },
          { label: "Weighted Score", value: `${weightedScoreData.finalWeightedScore}`, unit: "/100", icon: Activity, tint: "text-indigo-600 dark:text-indigo-400" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className={`${cardClass} p-4 flex items-center justify-between gap-3`}>
              <div>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none">{stat.label}</span>
                <span className="mt-2 block font-display font-bold text-2xl text-slate-900 dark:text-white leading-none">
                  {stat.value}<span className="text-xs font-normal text-slate-400 ml-1">{stat.unit}</span>
                </span>
              </div>
              <div className={`h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center ${stat.tint}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT (primary): Quick log + milestones */}
        <div className="lg:col-span-2 space-y-6">

          {/* Quick Surgical Log — the primary daily action */}
          <div className={`${cardClass} p-5 space-y-4`}>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Stethoscope className="h-4.5 w-4.5 text-emerald-500" /> Log a Surgical Case
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Record a case in seconds, right between OT procedures</p>
              </div>
              <button
                onClick={() => setActiveTab("logbook")}
                className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 shrink-0"
              >
                Full logbook <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <form onSubmit={handleQuickLog} className="space-y-4">
              {/* Quick Select Buttons */}
              <div className="space-y-2">
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">Procedure</span>
                <div className="flex flex-wrap gap-2">
                  {quickProcedures.map((proc) => (
                    <button
                      key={proc}
                      type="button"
                      onClick={() => setLogProcedure(proc)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition ${
                        logProcedure === proc
                          ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                          : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {proc}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">Supervisor</label>
                  <select
                    value={logSupervisor}
                    onChange={(e) => setLogSupervisor(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2 px-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    {supervisorList.map((sup) => (
                      <option key={sup} value={sup}>{sup}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">Your role</label>
                  <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                    {(["Assisted", "Performed"] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setLogRole(role)}
                        className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                          logRole === role
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">Difficulty</label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                    {(["Easy", "Medium", "Complex"] as const).map((diff) => (
                      <button
                        key={diff}
                        type="button"
                        onClick={() => setLogDifficulty(diff)}
                        className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                          logDifficulty === diff
                            ? "bg-amber-500 text-white shadow-sm"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                        title={diff}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action bar */}
              <div className="flex items-center justify-between pt-1 gap-3 flex-wrap">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar className="h-4 w-4" />
                  <input
                    type="date"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="bg-transparent border-none text-slate-600 dark:text-slate-300 focus:outline-none cursor-pointer"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm flex items-center gap-1.5 transition active:scale-95 cursor-pointer shadow-sm"
                >
                  <Plus className="h-4 w-4" /> Log OT Case
                </button>
              </div>
            </form>
          </div>

          {/* Milestones + badges */}
          <div className={`${cardClass} p-5 space-y-5`}>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Trophy className="h-4.5 w-4.5 text-amber-500" /> Milestone Progress
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Hit case targets to unlock badges</p>
              </div>
              <button
                onClick={() => setActiveTab("portfolio")}
                className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 shrink-0"
              >
                Achievements <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {milestones.map((milestone) => {
                const percent = Math.min(100, Math.round((milestone.current / milestone.target) * 100));
                return (
                  <div key={milestone.id} className={`${innerTileClass} p-4 space-y-2.5`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg bg-white dark:bg-slate-900 h-9 w-9 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800">{milestone.iconName}</span>
                        <div>
                          <span className="block text-sm font-semibold text-slate-900 dark:text-white leading-tight">{milestone.category}</span>
                          <span className="block text-[11px] text-slate-400 dark:text-slate-500">{milestone.badgeName}</span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-display">
                        {percent}%
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <div className="flex justify-between items-center text-[11px] text-slate-500 dark:text-slate-400">
                        <span>{milestone.current} done</span>
                        <span>Target: {milestone.target}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Badges Shelf */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
                Earned badges
              </span>
              <div className="flex flex-wrap gap-2.5">
                {badges.map((b, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition ${
                      b.unlocked
                        ? "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                        : "bg-slate-50/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 opacity-40 grayscale select-none"
                    }`}
                    title={b.desc}
                  >
                    <span className="text-lg">{b.icon}</span>
                    <div className="text-xs">
                      <span className="block font-semibold leading-none">{b.name}</span>
                      <span className="block text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{b.unlocked ? "Unlocked" : "Locked"}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: AI sieve, score breakdown, feed */}
        <div className="space-y-6">

          {/* AI CASE-SIEVE */}
          <div className={`${cardClass} p-5 space-y-4`}>
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <BrainCircuit className="h-4.5 w-4.5 text-indigo-500" /> AI Case-Sieve
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Turn messy notes into a clean log</p>
              </div>
              <span className="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[10px] px-2 py-0.5 rounded-full font-medium border border-indigo-200 dark:border-indigo-500/20">
                Gemini
              </span>
            </div>

            <div className="space-y-3">
              <textarea
                value={clinicalNoteInput}
                onChange={(e) => setClinicalNoteInput(e.target.value)}
                placeholder="Paste an operative note, e.g. 'Phaco with CTR, Dr. Nair performed, mild zonular laxity but no vit loss…'"
                className="w-full h-24 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setClinicalNoteInput("Scleral band placed, 23G PPV for dense PDR vitreous hemorrhage. Subtotal vitrectomy performed with extensive endolaser PRP. Instilled SF6 gas. Supervision by Dr. Sengupta. Fully deidentified.");
                    triggerToast("Sample Note Loaded", "Ready for parsing");
                  }}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Load sample note
                </button>

                <button
                  type="button"
                  onClick={handleAiSieve}
                  disabled={isSieving}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs py-2 px-3.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                >
                  {isSieving ? "Sieving…" : "Sieve Note"}
                </button>
              </div>

              {sieveError && (
                <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 p-2.5 rounded-xl text-xs text-rose-600 dark:text-rose-400">
                  {sieveError}
                </div>
              )}

              {/* Render parsed output dynamically */}
              <AnimatePresence>
                {sievedCase && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`${innerTileClass} p-4 space-y-3`}
                    id="parsed_case_result"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                      <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">Mapped case</span>
                      <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-500/20">
                        {sievedCase.difficulty}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-[11px]">Procedure</span>
                        <span className="text-slate-900 dark:text-white font-semibold block leading-tight">{sievedCase.procedureName}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 dark:text-slate-500 block text-[11px]">Supervisor</span>
                        <span className="text-slate-900 dark:text-white font-semibold block leading-tight">
                          {privacyActive ? `[REDACTED-${sievedCase.supervisor.toUpperCase().replace("DR. ", "").replace(/\s/g, "")}]` : sievedCase.supervisor}
                        </span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-400 dark:text-slate-500 block text-[11px]">Complications</span>
                        <span className={`font-semibold block ${sievedCase.complications.toLowerCase() === "none" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`}>
                          {sievedCase.complications}
                        </span>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 block">De-identified summary</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{sievedCase.summary}</p>
                      <div className="flex items-center justify-between pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500">
                        <span>ID: {sievedCase.patientId}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> Secure
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const newLog: SurgicalLog = {
                          id: "sieve-log-" + Date.now(),
                          date: new Date().toISOString().split("T")[0],
                          procedure: sievedCase.procedureName,
                          supervisor: sievedCase.supervisor,
                          role: "Performed",
                          difficulty: sievedCase.difficulty as any,
                          complications: sievedCase.complications
                        };

                        setSurgicalLogs([newLog, ...surgicalLogs]);
                        setSievedCase(null);
                        setClinicalNoteInput("");
                        triggerToast(`+${sievedCase.points} pts added to Retina Portfolio`, "AI Sieve Point validation successful.");
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-3 rounded-lg text-sm transition cursor-pointer"
                    >
                      Validate &amp; log {sievedCase.points} XP
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Score breakdown — readable bars instead of a rainbow donut */}
          <div className={`${cardClass} p-5 space-y-4`}>
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Activity className="h-4.5 w-4.5 text-emerald-500" /> Score Breakdown
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">How your weighted total is built</p>
              </div>
              <span className="font-display font-bold text-2xl text-emerald-600 dark:text-emerald-400">{weightedScoreData.finalWeightedScore}</span>
            </div>

            <div className="space-y-3">
              {weightedScoreData.chart.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      {item.name}
                      <span className="text-slate-400 dark:text-slate-500 ml-1.5">· {item.weight}</span>
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white tabular-nums">{item.fullVal}<span className="text-slate-400">/100</span></span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all duration-700" style={{ width: `${item.fullVal}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live feed */}
          <div className={`${cardClass} p-5 space-y-4`}>
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Heart className="h-4.5 w-4.5 text-rose-500" /> Department Feed
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Peer recognition &amp; milestones</p>
              </div>
              <button
                onClick={() => setIsNominateOpen(true)}
                className="px-3 py-1.5 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 border border-rose-200 dark:border-rose-500/20 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 transition cursor-pointer shrink-0"
              >
                Nominate peer
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1" id="live_feed_items_wrapper">
              {feedItems.map((item) => (
                <div key={item.id} className={`${innerTileClass} p-3 text-sm space-y-1.5`}>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 dark:text-white text-xs">{item.user}</span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">{item.time}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">{item.text}</p>
                  <div>
                    {item.type === "nomination" && <span className="text-[10px] bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold px-2 py-0.5 rounded">Nomination</span>}
                    {item.type === "milestone" && <span className="text-[10px] bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded">Milestone</span>}
                    {item.type === "kudos" && <span className="text-[10px] bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 font-semibold px-2 py-0.5 rounded">Kudos</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Demo / presentation tools — collapsed by default, tucked at the bottom */}
      <div className={`${cardClass} overflow-hidden`}>
        <button
          onClick={() => setShowDemoTools(!showDemoTools)}
          className="w-full flex items-center justify-between px-5 py-3.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-950/50 transition"
          id="demo_tools_toggle"
        >
          <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Layers className="h-4 w-4 text-slate-400" />
            Presentation &amp; Demo Tools
            {pitchMode && (
              <span className="flex items-center gap-1 text-[10px] font-medium text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 px-2 py-0.5 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse" /> Active
              </span>
            )}
          </span>
          <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${showDemoTools ? "rotate-180" : ""}`} />
        </button>

        {showDemoTools && (
          <div className="px-5 pb-5 pt-1 space-y-4 animate-fade-in border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3">
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Info className="h-4 w-4 text-slate-400 shrink-0" />
                Loads a Retina resident demo profile with high-fidelity benchmark data for pitching.
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleTogglePitch}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition border flex items-center gap-1.5 cursor-pointer ${
                    pitchMode
                      ? "bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/40"
                      : "bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${pitchMode ? "bg-cyan-500 animate-pulse" : "bg-slate-400"}`} />
                  {pitchMode ? "Presentation active" : "Activate demo"}
                </button>
                <button
                  onClick={handleTogglePrivacy}
                  className={`p-2 rounded-lg text-xs font-semibold transition border cursor-pointer ${
                    privacyActive
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40"
                      : "bg-white dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                  }`}
                  title="Toggle HIPAA de-identification"
                >
                  <ShieldCheck className="h-4 w-4" />
                </button>
              </div>
            </div>

            {pitchMode && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`${innerTileClass} p-3 flex flex-col justify-between gap-2`}>
                  <div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Log a complex PPV</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">Simulate a complication-free 23G vitrectomy.</p>
                  </div>
                  <button
                    onClick={() => {
                      const newLog: SurgicalLog = {
                        id: "demo-ppv-complex-" + Date.now(),
                        date: new Date().toISOString().split("T")[0],
                        procedure: "Pars Plana Vitrectomy (PPV)",
                        supervisor: "Dr. Mehta",
                        role: "Performed",
                        difficulty: "Complex",
                        complications: "None"
                      };
                      const updatedLogs = [newLog, ...surgicalLogs];
                      setSurgicalLogs(updatedLogs);
                      triggerToast("+50 pts added to Retina Portfolio", "Milestone Achieved | Case Validation Verified.");
                    }}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-1.5 px-2.5 rounded-lg text-xs transition cursor-pointer"
                  >
                    Log PPV (+50 XP)
                  </button>
                </div>

                <div className={`${innerTileClass} p-3 flex flex-col justify-between gap-2`}>
                  <div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Load a messy note</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">Drop sample text into the AI Case-Sieve.</p>
                  </div>
                  <button
                    onClick={() => {
                      setClinicalNoteInput("JR2 logged 23G phaco PPV for non-clearing vitreous hemorrhage secondary to diabetic retinopathy, laser PRP completed under supervisor Dr. Mehta. Mild zonular laxity but no vitreous loss.");
                      triggerToast("Sample Note Loaded", "Ready to test Gemini Sieve parsing");
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-1.5 px-2.5 rounded-lg text-xs transition cursor-pointer"
                  >
                    Load note
                  </button>
                </div>

                <div className={`${innerTileClass} p-3 flex flex-col justify-between gap-2`}>
                  <div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">Show competency curve</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">Jump to the Living CV benchmarks.</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab("portfolio");
                      triggerToast("Switched to Living CV & Benchmarks", "Interact with the ACGME curve or switch specialties.");
                    }}
                    className="w-full bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold py-1.5 px-2.5 rounded-lg text-xs transition cursor-pointer border border-slate-200 dark:border-slate-800"
                  >
                    Open portfolio
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating AI Study Buddy FAB */}
      <div className="fixed bottom-24 md:bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAiOpen(true)}
          className="h-12 w-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-all relative"
          title="AI Ophthalmic Study Buddy"
        >
          <BrainCircuit className="h-5.5 w-5.5" />
          <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[8px] font-bold px-1 rounded-full border border-white dark:border-slate-950 uppercase tracking-wider">
            Beta
          </span>
        </button>
      </div>

      {/* Nominate a Peer Modal */}
      {isNominateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Heart className="h-4.5 w-4.5 text-rose-500" /> Nominate a Peer
              </h3>
              <button
                onClick={() => setIsNominateOpen(false)}
                className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleNominate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Resident</label>
                <select
                  value={nomineeId}
                  onChange={(e) => setNomineeId(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2 px-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-rose-400"
                >
                  <option value="">— Select resident —</option>
                  {profiles
                    .filter(p => p.uid !== profile?.uid)
                    .map(p => (
                      <option key={p.uid} value={p.uid}>{p.displayName} ({p.year})</option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Category</label>
                <select
                  value={nominationCategory}
                  onChange={(e) => setNominationCategory(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg py-2 px-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-rose-400"
                >
                  <option value="Emergency support">Emergency support</option>
                  <option value="Teaching help">Teaching help</option>
                  <option value="Research assistance">Research assistance</option>
                  <option value="Clinical teamwork">Clinical teamwork</option>
                  <option value="Leadership">Leadership</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Citation</label>
                <textarea
                  value={nominationMessage}
                  onChange={(e) => setNominationMessage(e.target.value)}
                  placeholder="e.g. Covered my OPD duty today flawlessly under heavy pressure…"
                  rows={4}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm py-2 px-3 text-slate-900 dark:text-white focus:outline-none focus:border-rose-400 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsNominateOpen(false)}
                  className="px-3 py-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-rose-500 hover:bg-rose-400 text-white font-semibold px-4 py-1.5 rounded-lg text-sm transition cursor-pointer"
                >
                  Publish
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* AI Study Buddy Chat Overlay */}
      <AnimatePresence>
        {isAiOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col h-[520px] relative overflow-hidden"
            >
              {/* Header */}
              <div className="bg-emerald-600 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-white/15 flex items-center justify-center">
                    <BrainCircuit className="h-4.5 w-4.5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5 leading-none">
                      AI Study Buddy <span className="bg-white/20 text-white text-[9px] px-1.5 py-0.5 rounded uppercase">Beta</span>
                    </h3>
                    <p className="text-[11px] text-white/80 mt-1">Ophthalmic knowledge assistant</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAiOpen(false)}
                  className="text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Suggestion tags banner */}
              <div className="bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 px-4 py-2 flex gap-1.5 overflow-x-auto shrink-0">
                {[
                  { label: "📚 Practice MCQ", msg: "Give me an ophthalmic practice MCQ" },
                  { label: "📖 Phaco Template", msg: "Template for logging Phaco surgery" },
                  { label: "🔬 AS-OCT scans", msg: "Explain AS-OCT narrow angle parameters" },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    onClick={() => setAiMessage(chip.msg)}
                    className="bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0 transition"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* Chat History Panel */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5">
                {aiHistory.map((item, index) => (
                  <div key={index} className={`flex ${item.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      item.sender === "user"
                        ? "bg-emerald-600 text-white rounded-br-md"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md"
                    }`}>
                      <p className="whitespace-pre-line">{item.text}</p>
                    </div>
                  </div>
                ))}
                {isAiTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl px-3.5 py-2.5 rounded-bl-md">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Form */}
              <form onSubmit={handleAiSend} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask a question or request a case study…"
                  value={aiMessage}
                  onChange={(e) => setAiMessage(e.target.value)}
                  className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  className="p-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-400 rounded-xl transition cursor-pointer"
                  title="Dictate Operative Report (Beta Voice)"
                  onClick={() => {
                    setAiMessage("Translating ophthalmic dictation draft: JR2 logged uneventful performed phaco...");
                  }}
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  type="submit"
                  className="p-2 bg-emerald-600 text-white hover:bg-emerald-500 rounded-xl transition cursor-pointer active:scale-95"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
