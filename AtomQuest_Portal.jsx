import { useState, useEffect, useRef } from "react";

// ============================================================
// DESIGN SYSTEM — Deep Navy × Ember Gold × Slate
// Typography: Syne (display) + DM Sans (body)
// Aesthetic: Corporate-Precision with editorial boldness
// ============================================================

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --navy: #0B1120;
  --navy-2: #111827;
  --navy-3: #1E2D45;
  --navy-4: #243352;
  --slate: #2E3F5C;
  --slate-2: #3D5273;
  --blue-mid: #4A6FA5;
  --blue-light: #6B90C4;
  --gold: #F5A623;
  --gold-2: #E8920A;
  --gold-pale: #FFF3DC;
  --emerald: #10B981;
  --emerald-2: #059669;
  --rose: #F43F5E;
  --rose-2: #E11D48;
  --amber: #F59E0B;
  --text-primary: #F0F4FF;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  --border: rgba(255,255,255,0.08);
  --border-active: rgba(245,166,35,0.4);
  --card: rgba(30,45,69,0.6);
  --card-hover: rgba(36,51,82,0.8);
  --glass: rgba(255,255,255,0.04);
  --shadow: 0 8px 32px rgba(0,0,0,0.4);
  --shadow-gold: 0 0 24px rgba(245,166,35,0.2);
}

html, body, #root { height: 100%; background: var(--navy); color: var(--text-primary); font-family: 'DM Sans', sans-serif; }

/* SCROLLBAR */
::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: var(--navy); } ::-webkit-scrollbar-thumb { background: var(--slate); border-radius: 2px; }

/* LAYOUT */
.app { display: flex; min-height: 100vh; }
.sidebar { width: 240px; min-height: 100vh; background: var(--navy-2); border-right: 1px solid var(--border); display: flex; flex-direction: column; position: sticky; top: 0; }
.main { flex: 1; overflow-y: auto; }

/* SIDEBAR */
.sidebar-brand { padding: 28px 24px 20px; border-bottom: 1px solid var(--border); }
.sidebar-brand h1 { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800; color: var(--gold); letter-spacing: -0.3px; }
.sidebar-brand p { font-size: 11px; color: var(--text-muted); margin-top: 2px; letter-spacing: 0.8px; text-transform: uppercase; }
.sidebar-role { margin: 16px 16px 8px; background: var(--navy-3); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }
.sidebar-role label { font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; }
.sidebar-role select { width: 100%; background: transparent; border: none; color: var(--gold); font-size: 13px; font-weight: 600; font-family: 'DM Sans', sans-serif; cursor: pointer; margin-top: 2px; outline: none; }
.sidebar-nav { flex: 1; padding: 8px 12px; }
.nav-section { font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.8px; padding: 16px 8px 6px; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 8px; cursor: pointer; font-size: 13px; color: var(--text-secondary); transition: all 0.15s; margin-bottom: 2px; border: 1px solid transparent; }
.nav-item:hover { background: var(--glass); color: var(--text-primary); }
.nav-item.active { background: linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05)); color: var(--gold); border-color: var(--border-active); }
.nav-item .icon { font-size: 16px; width: 20px; text-align: center; }
.nav-badge { margin-left: auto; background: var(--rose); color: white; font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 10px; }

/* PAGE HEADER */
.page-header { padding: 32px 36px 0; }
.page-header h2 { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; color: var(--text-primary); }
.page-header p { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
.page-content { padding: 24px 36px 40px; }

/* CARDS */
.card { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 24px; transition: all 0.2s; }
.card:hover { border-color: rgba(255,255,255,0.12); background: var(--card-hover); }
.card-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--text-primary); margin-bottom: 4px; }
.card-subtitle { font-size: 12px; color: var(--text-muted); }

/* STATS ROW */
.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
.stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
.stat-card.gold { border-color: rgba(245,166,35,0.25); background: linear-gradient(135deg, rgba(245,166,35,0.1), rgba(30,45,69,0.6)); }
.stat-card.emerald { border-color: rgba(16,185,129,0.25); background: linear-gradient(135deg, rgba(16,185,129,0.1), rgba(30,45,69,0.6)); }
.stat-card.rose { border-color: rgba(244,63,94,0.25); background: linear-gradient(135deg, rgba(244,63,94,0.1), rgba(30,45,69,0.6)); }
.stat-card.blue { border-color: rgba(107,144,196,0.25); background: linear-gradient(135deg, rgba(107,144,196,0.1), rgba(30,45,69,0.6)); }
.stat-num { font-family: 'Syne', sans-serif; font-size: 32px; font-weight: 800; }
.stat-num.gold { color: var(--gold); } .stat-num.emerald { color: var(--emerald); } .stat-num.rose { color: var(--rose); } .stat-num.blue { color: var(--blue-light); }
.stat-label { font-size: 12px; color: var(--text-muted); margin-top: 4px; }

/* FORM */
.form-group { margin-bottom: 18px; }
.form-label { font-size: 12px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 6px; display: block; }
.form-input, .form-select, .form-textarea { width: 100%; background: var(--navy-3); border: 1px solid var(--border); border-radius: 10px; padding: 11px 14px; font-size: 13px; color: var(--text-primary); font-family: 'DM Sans', sans-serif; transition: border-color 0.2s; outline: none; }
.form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(245,166,35,0.1); }
.form-select option { background: var(--navy-2); }
.form-textarea { resize: vertical; min-height: 80px; }
.form-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
.form-error { font-size: 11px; color: var(--rose); margin-top: 4px; }
.form-hint { font-size: 11px; color: var(--text-muted); margin-top: 4px; }

/* BUTTONS */
.btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
.btn-gold { background: var(--gold); color: var(--navy); } .btn-gold:hover { background: var(--gold-2); transform: translateY(-1px); box-shadow: var(--shadow-gold); }
.btn-outline { background: transparent; border: 1px solid var(--border); color: var(--text-secondary); } .btn-outline:hover { border-color: var(--gold); color: var(--gold); }
.btn-ghost { background: var(--glass); color: var(--text-secondary); } .btn-ghost:hover { background: var(--navy-3); color: var(--text-primary); }
.btn-danger { background: rgba(244,63,94,0.15); color: var(--rose); border: 1px solid rgba(244,63,94,0.3); } .btn-danger:hover { background: rgba(244,63,94,0.25); }
.btn-success { background: rgba(16,185,129,0.15); color: var(--emerald); border: 1px solid rgba(16,185,129,0.3); } .btn-success:hover { background: rgba(16,185,129,0.25); }
.btn-sm { padding: 6px 12px; font-size: 12px; border-radius: 7px; }
.btn-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }

/* BADGE / PILL */
.badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
.badge-gold { background: rgba(245,166,35,0.15); color: var(--gold); border: 1px solid rgba(245,166,35,0.25); }
.badge-emerald { background: rgba(16,185,129,0.15); color: var(--emerald); border: 1px solid rgba(16,185,129,0.25); }
.badge-rose { background: rgba(244,63,94,0.15); color: var(--rose); border: 1px solid rgba(244,63,94,0.25); }
.badge-blue { background: rgba(107,144,196,0.15); color: var(--blue-light); border: 1px solid rgba(107,144,196,0.25); }
.badge-muted { background: rgba(100,116,139,0.15); color: var(--text-muted); border: 1px solid rgba(100,116,139,0.2); }
.badge-amber { background: rgba(245,158,11,0.15); color: var(--amber); border: 1px solid rgba(245,158,11,0.25); }

/* TABLE */
.table-wrap { overflow-x: auto; border-radius: 14px; border: 1px solid var(--border); }
table { width: 100%; border-collapse: collapse; }
thead { background: var(--navy-3); }
th { padding: 12px 16px; text-align: left; font-size: 11px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.6px; border-bottom: 1px solid var(--border); }
td { padding: 14px 16px; font-size: 13px; color: var(--text-secondary); border-bottom: 1px solid rgba(255,255,255,0.04); }
tr:last-child td { border-bottom: none; }
tr:hover td { background: var(--glass); color: var(--text-primary); }

/* PROGRESS BAR */
.progress-bar-wrap { background: rgba(255,255,255,0.06); border-radius: 10px; height: 7px; overflow: hidden; }
.progress-bar { height: 100%; border-radius: 10px; transition: width 0.6s ease; }

/* GOAL CARD */
.goal-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 14px; position: relative; overflow: hidden; }
.goal-card::before { content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: var(--gold); }
.goal-card.locked::before { background: var(--emerald); }
.goal-card.pending::before { background: var(--amber); }
.goal-card.rejected::before { background: var(--rose); }
.goal-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
.goal-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--text-primary); }
.goal-meta { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-top: 6px; }
.goal-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 14px; }
.goal-metric { background: var(--navy-3); border-radius: 8px; padding: 10px 12px; }
.goal-metric-label { font-size: 10px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.6px; }
.goal-metric-value { font-size: 14px; font-weight: 600; color: var(--text-primary); margin-top: 2px; }

/* WEIGHTAGE GAUGE */
.weightage-bar { background: var(--navy-3); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin-bottom: 20px; }
.weightage-bar-inner { display: flex; align-items: center; gap: 14px; }
.weightage-label { font-size: 12px; color: var(--text-muted); min-width: 120px; }
.weightage-track { flex: 1; background: rgba(255,255,255,0.06); border-radius: 10px; height: 10px; position: relative; overflow: hidden; }
.weightage-fill { height: 100%; border-radius: 10px; transition: width 0.4s, background 0.4s; }
.weightage-num { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; min-width: 50px; text-align: right; }

/* MODAL */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); backdrop-filter: blur(6px); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 24px; animation: fadeIn 0.2s; }
.modal { background: var(--navy-2); border: 1px solid var(--border); border-radius: 20px; width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow); animation: slideUp 0.25s; }
.modal-header { padding: 24px 28px 20px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: flex-start; }
.modal-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800; }
.modal-body { padding: 24px 28px; }
.modal-footer { padding: 16px 28px 24px; border-top: 1px solid var(--border); display: flex; gap: 10px; justify-content: flex-end; }
.modal-close { background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; padding: 2px; }

/* ALERT */
.alert { border-radius: 10px; padding: 12px 16px; font-size: 13px; border: 1px solid; margin-bottom: 16px; }
.alert-warning { background: rgba(245,158,11,0.1); border-color: rgba(245,158,11,0.3); color: var(--amber); }
.alert-info { background: rgba(107,144,196,0.1); border-color: rgba(107,144,196,0.3); color: var(--blue-light); }
.alert-success { background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.3); color: var(--emerald); }
.alert-danger { background: rgba(244,63,94,0.1); border-color: rgba(244,63,94,0.3); color: var(--rose); }

/* SECTION DIVIDER */
.section-divider { height: 1px; background: var(--border); margin: 24px 0; }
.section-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--text-secondary); margin-bottom: 14px; display: flex; align-items: center; gap: 8px; }
.section-title::after { content: ''; flex: 1; height: 1px; background: var(--border); }

/* CHECKIN CARD */
.checkin-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; margin-bottom: 16px; }
.checkin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }

/* TIMELINE */
.timeline { display: flex; gap: 0; }
.timeline-step { flex: 1; text-align: center; position: relative; }
.timeline-step::before { content: ''; position: absolute; top: 14px; left: -50%; width: 100%; height: 2px; background: var(--border); }
.timeline-step:first-child::before { display: none; }
.timeline-dot { width: 28px; height: 28px; border-radius: 50%; background: var(--navy-3); border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; font-size: 12px; position: relative; z-index: 1; }
.timeline-dot.done { background: var(--emerald); border-color: var(--emerald); }
.timeline-dot.active { background: var(--gold); border-color: var(--gold); color: var(--navy); font-weight: 700; }
.timeline-label { font-size: 11px; color: var(--text-muted); }
.timeline-sub { font-size: 10px; color: var(--text-muted); opacity: 0.7; }

/* AUDIT LOG */
.audit-item { display: flex; gap: 14px; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.04); }
.audit-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--blue-mid); margin-top: 5px; flex-shrink: 0; }
.audit-text { font-size: 13px; color: var(--text-secondary); }
.audit-time { font-size: 11px; color: var(--text-muted); margin-top: 2px; }

/* TABS */
.tabs { display: flex; gap: 4px; background: var(--navy-3); border-radius: 12px; padding: 4px; margin-bottom: 24px; }
.tab { flex: 1; padding: 9px 14px; border-radius: 9px; font-size: 13px; font-weight: 500; cursor: pointer; text-align: center; color: var(--text-muted); transition: all 0.15s; border: none; background: transparent; font-family: 'DM Sans', sans-serif; }
.tab.active { background: var(--navy-2); color: var(--gold); font-weight: 600; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }

/* HEATMAP */
.heatmap-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.heatmap-cell { aspect-ratio: 1; border-radius: 8px; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; cursor: pointer; transition: transform 0.15s; }
.heatmap-cell:hover { transform: scale(1.1); }

/* TOAST */
.toast-container { position: fixed; bottom: 24px; right: 24px; z-index: 200; display: flex; flex-direction: column; gap: 8px; }
.toast { background: var(--navy-2); border: 1px solid var(--border); border-radius: 12px; padding: 14px 18px; font-size: 13px; box-shadow: var(--shadow); animation: slideInRight 0.3s; min-width: 280px; display: flex; gap: 10px; align-items: flex-start; }
.toast-icon { font-size: 16px; }

/* ANIMATIONS */
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
.loading { animation: pulse 1.5s infinite; }

/* EMPTY STATE */
.empty-state { text-align: center; padding: 60px 24px; }
.empty-icon { font-size: 48px; margin-bottom: 16px; opacity: 0.5; }
.empty-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: var(--text-secondary); }
.empty-sub { font-size: 13px; color: var(--text-muted); margin-top: 6px; }

/* DASHBOARD GRID */
.dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.dashboard-grid.full { grid-template-columns: 1fr; }

/* CHECKIN WINDOW BANNER */
.window-banner { background: linear-gradient(135deg, rgba(245,166,35,0.12), rgba(74,111,165,0.08)); border: 1px solid rgba(245,166,35,0.2); border-radius: 14px; padding: 18px 22px; margin-bottom: 24px; display: flex; align-items: center; gap: 16px; }
.window-banner-icon { font-size: 24px; }
.window-banner-text h3 { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: var(--gold); }
.window-banner-text p { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

/* INLINE EDIT */
.inline-edit-input { background: var(--navy-3); border: 1px solid var(--gold); border-radius: 6px; padding: 4px 8px; font-size: 13px; color: var(--text-primary); font-family: 'DM Sans', sans-serif; outline: none; width: 100%; }

/* SHARED GOAL TAG */
.shared-tag { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; color: var(--blue-light); background: rgba(107,144,196,0.12); border: 1px solid rgba(107,144,196,0.25); border-radius: 20px; padding: 2px 8px; }

/* RESPONSIVE */
@media (max-width: 900px) {
  .stats-row { grid-template-columns: 1fr 1fr; }
  .dashboard-grid { grid-template-columns: 1fr; }
  .goal-grid { grid-template-columns: 1fr 1fr; }
}
`;

// ============================================================
// DATA LAYER
// ============================================================
const THRUST_AREAS = ["Revenue Growth", "Cost Optimisation", "Customer Experience", "People & Culture", "Operational Excellence", "Innovation & Digital", "Quality & Compliance", "Safety & Environment"];
const UOM_TYPES = ["Numeric (Min)", "Numeric (Max)", "%  (Min)", "% (Max)", "Timeline", "Zero-based"];
const QUARTERS = ["Q1 (July)", "Q2 (October)", "Q3 (January)", "Q4/Annual (March-April)"];
const CURRENT_Q = "Q1 (July)";

const computeScore = (uom, target, achievement) => {
  if (!target || !achievement) return null;
  const t = parseFloat(target), a = parseFloat(achievement);
  if (isNaN(t) || isNaN(a)) return null;
  if (uom.includes("Min")) return Math.min((a / t) * 100, 200).toFixed(1);
  if (uom.includes("Max")) return Math.min((t / a) * 100, 200).toFixed(1);
  if (uom === "Zero-based") return a === 0 ? 100 : 0;
  if (uom === "Timeline") return a <= t ? 100 : Math.max(0, 100 - ((a - t) / t) * 100).toFixed(1);
  return null;
};

const INITIAL_DATA = {
  employees: [
    { id: "e1", name: "Priya Sharma", dept: "Sales", managerId: "m1", role: "employee" },
    { id: "e2", name: "Ravi Kumar", dept: "Operations", managerId: "m1", role: "employee" },
    { id: "e3", name: "Anitha Reddy", dept: "Sales", managerId: "m2", role: "employee" },
  ],
  managers: [
    { id: "m1", name: "Vikram Nair", dept: "Sales & Ops", role: "manager" },
    { id: "m2", name: "Deepa Menon", dept: "Customer Success", role: "manager" },
  ],
  admin: { id: "a1", name: "Suresh HR", role: "admin" },
  goals: [
    {
      id: "g1", employeeId: "e1", title: "Increase Q1 Sales Revenue", thrust: "Revenue Growth",
      description: "Drive incremental sales pipeline through key accounts.", uom: "Numeric (Min)",
      target: "5000000", weightage: 30, status: "Locked", qStatus: "On Track",
      achievement: "3800000", checkinComment: "Good momentum. Push enterprise segment.", sharedFrom: null,
      history: [{ action: "Goal created", by: "Priya Sharma", at: "2025-05-02 09:14" }, { action: "Approved by manager", by: "Vikram Nair", at: "2025-05-06 11:30" }]
    },
    {
      id: "g2", employeeId: "e1", title: "Reduce Client Onboarding TAT", thrust: "Customer Experience",
      description: "Reduce average onboarding time from 14 days to 8 days.", uom: "Numeric (Max)",
      target: "8", weightage: 25, status: "Locked", qStatus: "On Track",
      achievement: "10", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created", by: "Priya Sharma", at: "2025-05-02 09:20" }, { action: "Approved by manager", by: "Vikram Nair", at: "2025-05-06 11:31" }]
    },
    {
      id: "g3", employeeId: "e1", title: "Zero Safety Incidents", thrust: "Safety & Environment",
      description: "Maintain zero reportable safety incidents.", uom: "Zero-based",
      target: "0", weightage: 20, status: "Locked", qStatus: "Completed",
      achievement: "0", checkinComment: "Excellent. Maintain vigilance.", sharedFrom: null,
      history: [{ action: "Goal created", by: "Priya Sharma", at: "2025-05-02 09:22" }, { action: "Approved by manager", by: "Vikram Nair", at: "2025-05-06 11:32" }]
    },
    {
      id: "g4", employeeId: "e1", title: "Complete Leadership Training", thrust: "People & Culture",
      description: "Complete the internal L2 leadership certification.", uom: "Timeline",
      target: "2025-09-30", weightage: 15, status: "Locked", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created", by: "Priya Sharma", at: "2025-05-02 09:25" }, { action: "Approved by manager", by: "Vikram Nair", at: "2025-05-06 11:33" }]
    },
    {
      id: "g5", employeeId: "e1", title: "Cost Reduction Initiative", thrust: "Cost Optimisation",
      description: "Identify and implement ₹2L cost savings in travel & logistics.", uom: "% (Min)",
      target: "100", weightage: 10, status: "Locked", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: "dept-kpi-1",
      history: [{ action: "Shared goal pushed by Admin", by: "Suresh HR", at: "2025-05-03 10:00" }, { action: "Approved by manager", by: "Vikram Nair", at: "2025-05-06 11:35" }]
    },
    {
      id: "g6", employeeId: "e2", title: "Increase Operational Efficiency", thrust: "Operational Excellence",
      description: "Reduce process cycle time by 20%.", uom: "% (Min)",
      target: "20", weightage: 40, status: "Pending", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created", by: "Ravi Kumar", at: "2025-05-04 14:00" }]
    },
    {
      id: "g7", employeeId: "e2", title: "Implement Digital Workflow", thrust: "Innovation & Digital",
      description: "Digitize 3 manual processes using internal tools.", uom: "Numeric (Min)",
      target: "3", weightage: 35, status: "Pending", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created", by: "Ravi Kumar", at: "2025-05-04 14:08" }]
    },
    {
      id: "g8", employeeId: "e2", title: "Cost Reduction Initiative", thrust: "Cost Optimisation",
      description: "Identify and implement ₹2L cost savings.", uom: "% (Min)",
      target: "100", weightage: 25, status: "Pending", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: "dept-kpi-1",
      history: [{ action: "Shared goal pushed by Admin", by: "Suresh HR", at: "2025-05-03 10:00" }]
    },
    {
      id: "g9", employeeId: "e3", title: "Customer NPS Improvement", thrust: "Customer Experience",
      description: "Improve NPS score from 42 to 58.", uom: "Numeric (Min)",
      target: "58", weightage: 50, status: "Draft", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created (Draft)", by: "Anitha Reddy", at: "2025-05-05 10:00" }]
    },
    {
      id: "g10", employeeId: "e3", title: "Renewal Rate Target", thrust: "Revenue Growth",
      description: "Achieve 92% renewal rate across portfolio.", uom: "% (Min)",
      target: "92", weightage: 50, status: "Draft", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: null,
      history: [{ action: "Goal created (Draft)", by: "Anitha Reddy", at: "2025-05-05 10:05" }]
    },
  ],
  auditLogs: [
    { id: "a1", action: "Goal locked", target: "g1", by: "Vikram Nair", at: "2025-05-06 11:30", detail: "Goal 'Increase Q1 Sales Revenue' approved and locked" },
    { id: "a2", action: "Shared goal pushed", target: "g5,g8", by: "Suresh HR", at: "2025-05-03 10:00", detail: "Cost Reduction KPI pushed to Sales & Operations teams" },
    { id: "a3", action: "Achievement updated", target: "g1", by: "Priya Sharma", at: "2025-07-12 09:45", detail: "Q1 achievement updated: ₹38,00,000" },
    { id: "a4", action: "Check-in comment", target: "g1", by: "Vikram Nair", at: "2025-07-15 14:20", detail: "Manager comment added for Priya Sharma — Q1 check-in" },
    { id: "a5", action: "Weightage edit", target: "g5", by: "Priya Sharma", at: "2025-05-03 11:00", detail: "Shared goal weightage adjusted from 15% to 10%" },
  ],
  escalations: [
    { id: "esc1", type: "Approval Delay", employee: "Ravi Kumar", manager: "Vikram Nair", detail: "Goals submitted 8 days ago, awaiting approval", severity: "high", date: "2025-05-12" },
    { id: "esc2", type: "No Submission", employee: "Anitha Reddy", manager: "Deepa Menon", detail: "Goals in Draft state — not submitted after 12 days of cycle open", severity: "medium", date: "2025-05-13" },
  ],
  notifications: [
    { id: "n1", to: "m1", type: "Pending Approval", text: "Ravi Kumar has submitted 3 goals for your approval", time: "2025-05-04 14:10", read: false },
    { id: "n2", to: "e1", type: "Approved", text: "Your goals have been approved by Vikram Nair", time: "2025-05-06 11:35", read: true },
    { id: "n3", to: "a1", type: "Escalation", text: "Escalation: Ravi Kumar's goals pending approval for 8 days", time: "2025-05-12 09:00", read: false },
  ],
};

// ============================================================
// HOOKS & UTILITIES
// ============================================================
const useToast = () => {
  const [toasts, setToasts] = useState([]);
  const addToast = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };
  return { toasts, addToast };
};

const pct = (v, max) => Math.min(100, Math.max(0, (v / max) * 100));
const fmtNum = (n) => isNaN(n) ? n : Number(n).toLocaleString("en-IN");
const today = () => new Date().toISOString().split("T")[0];
const now = () => new Date().toLocaleString("en-IN", { hour12: false });

// ============================================================
// COMPONENTS
// ============================================================
const Toast = ({ toasts }) => (
  <div className="toast-container">
    {toasts.map(t => (
      <div key={t.id} className="toast">
        <span className="toast-icon">{t.type === "success" ? "✅" : t.type === "error" ? "❌" : t.type === "warn" ? "⚠️" : "ℹ️"}</span>
        <span style={{ fontSize: 13, color: "var(--text-primary)" }}>{t.msg}</span>
      </div>
    ))}
  </div>
);

const Modal = ({ open, onClose, title, children, footer }) => {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

const ProgressBar = ({ value, color = "var(--gold)" }) => (
  <div className="progress-bar-wrap">
    <div className="progress-bar" style={{ width: `${Math.min(100, value || 0)}%`, background: color }} />
  </div>
);

const WeightageGauge = ({ used, max = 100 }) => {
  const rem = max - used;
  const color = used > max ? "var(--rose)" : used === max ? "var(--emerald)" : "var(--gold)";
  return (
    <div className="weightage-bar">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span className="card-title">Weightage Allocation</span>
        <div style={{ display: "flex", gap: 12 }}>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Used: <b style={{ color }}>{used}%</b></span>
          <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Remaining: <b style={{ color: rem < 0 ? "var(--rose)" : "var(--emerald)" }}>{rem}%</b></span>
        </div>
      </div>
      <div className="weightage-bar-inner">
        <span className="weightage-label" style={{ fontSize: 11, color: "var(--text-muted)" }}>0%</span>
        <div className="weightage-track">
          <div className="weightage-fill" style={{ width: `${pct(used, 100)}%`, background: color }} />
        </div>
        <span className="weightage-num" style={{ color }}>{used}%</span>
      </div>
      {used > 100 && <div className="alert alert-danger" style={{ marginTop: 10, marginBottom: 0 }}>⚠️ Total weightage exceeds 100%. Please adjust before submitting.</div>}
      {used === 100 && <div className="alert alert-success" style={{ marginTop: 10, marginBottom: 0 }}>✓ Perfect — weightage sums to exactly 100%</div>}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const map = {
    "Locked": "emerald", "Approved": "emerald", "Pending": "gold", "Draft": "muted",
    "Rejected": "rose", "On Track": "emerald", "Completed": "blue", "Not Started": "muted",
    "Submitted": "amber"
  };
  return <span className={`badge badge-${map[status] || "muted"}`}>{status}</span>;
};

// ============================================================
// GOAL FORM (Employee — Create / Edit)
// ============================================================
const GoalForm = ({ existingGoals = [], onSave, onCancel, editGoal = null }) => {
  const [form, setForm] = useState(editGoal ? { ...editGoal } : {
    title: "", description: "", thrust: "", uom: "", target: "", weightage: ""
  });
  const [errors, setErrors] = useState({});

  const totalW = existingGoals.filter(g => g.id !== editGoal?.id).reduce((s, g) => s + Number(g.weightage), 0) + Number(form.weightage || 0);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Goal title is required";
    if (!form.thrust) e.thrust = "Select a thrust area";
    if (!form.uom) e.uom = "Select unit of measurement";
    if (!form.target.trim()) e.target = "Target is required";
    if (!form.weightage) e.weightage = "Weightage is required";
    else if (Number(form.weightage) < 10) e.weightage = "Minimum weightage is 10%";
    else if (Number(form.weightage) > 100) e.weightage = "Maximum weightage is 100%";
    if (totalW > 100) e.weightage = `Total weightage would be ${totalW}% — exceeds 100%`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Thrust Area *</label>
        <select className="form-select" value={form.thrust} onChange={e => set("thrust", e.target.value)}>
          <option value="">Select thrust area…</option>
          {THRUST_AREAS.map(t => <option key={t}>{t}</option>)}
        </select>
        {errors.thrust && <div className="form-error">{errors.thrust}</div>}
      </div>
      <div className="form-group">
        <label className="form-label">Goal Title *</label>
        <input className="form-input" value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Achieve ₹5Cr Sales Revenue" />
        {errors.title && <div className="form-error">{errors.title}</div>}
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={form.description} onChange={e => set("description", e.target.value)} placeholder="Describe this goal in detail…" />
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Unit of Measurement (UoM) *</label>
          <select className="form-select" value={form.uom} onChange={e => set("uom", e.target.value)}>
            <option value="">Select UoM…</option>
            {UOM_TYPES.map(u => <option key={u}>{u}</option>)}
          </select>
          {errors.uom && <div className="form-error">{errors.uom}</div>}
        </div>
        <div className="form-group">
          <label className="form-label">Target *</label>
          <input className="form-input" value={form.target} onChange={e => set("target", e.target.value)}
            placeholder={form.uom === "Timeline" ? "YYYY-MM-DD" : form.uom === "Zero-based" ? "0" : "Numeric value"} />
          {errors.target && <div className="form-error">{errors.target}</div>}
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Weightage (%) * <span style={{ color: "var(--text-muted)", fontWeight: 400, textTransform: "none" }}>— min 10%, total must equal 100%</span></label>
        <input className="form-input" type="number" min="10" max="100" value={form.weightage} onChange={e => set("weightage", e.target.value)} placeholder="10–100" />
        {errors.weightage && <div className="form-error">{errors.weightage}</div>}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button className="btn btn-gold" onClick={() => validate() && onSave(form)}>💾 Save Goal</button>
        <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
};

// ============================================================
// VIEW: EMPLOYEE DASHBOARD
// ============================================================
const EmployeeDashboard = ({ data, setData, user, addToast }) => {
  const [tab, setTab] = useState("goals");
  const [showForm, setShowForm] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [checkinGoal, setCheckinGoal] = useState(null);
  const [checkinVal, setCheckinVal] = useState({ achievement: "", qStatus: "On Track" });

  const myGoals = data.goals.filter(g => g.employeeId === user.id);
  const totalW = myGoals.reduce((s, g) => s + Number(g.weightage), 0);
  const locked = myGoals.filter(g => g.status === "Locked");
  const pending = myGoals.filter(g => g.status === "Pending");
  const draft = myGoals.filter(g => g.status === "Draft");
  const canAdd = myGoals.length < 8;

  const saveGoal = (form) => {
    const ts = now();
    if (editGoal) {
      setData(d => ({ ...d, goals: d.goals.map(g => g.id === editGoal.id ? { ...g, ...form, history: [...g.history, { action: "Goal edited", by: user.name, at: ts }] } : g) }));
      addToast("Goal updated successfully", "success");
    } else {
      const newG = { id: `g${Date.now()}`, employeeId: user.id, ...form, status: "Draft", qStatus: "Not Started", achievement: "", checkinComment: "", sharedFrom: null, history: [{ action: "Goal created (Draft)", by: user.name, at: ts }] };
      setData(d => ({ ...d, goals: [...d.goals, newG] }));
      addToast("Goal saved as Draft", "success");
    }
    setShowForm(false); setEditGoal(null);
  };

  const submitGoals = () => {
    if (totalW !== 100) { addToast("Total weightage must be exactly 100% before submitting", "error"); return; }
    if (draft.length === 0 && pending.length === 0) { addToast("No goals to submit", "warn"); return; }
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(g => g.employeeId === user.id && (g.status === "Draft") ? { ...g, status: "Pending", history: [...g.history, { action: "Submitted for approval", by: user.name, at: ts }] } : g) }));
    addToast("Goals submitted for manager approval! 🎯", "success");
  };

  const deleteGoal = (id) => {
    setData(d => ({ ...d, goals: d.goals.filter(g => g.id !== id) }));
    addToast("Goal deleted", "warn");
  };

  const saveCheckin = () => {
    const ts = now();
    const score = computeScore(checkinGoal.uom, checkinGoal.target, checkinVal.achievement);
    setData(d => ({ ...d, goals: d.goals.map(g => g.id === checkinGoal.id ? { ...g, achievement: checkinVal.achievement, qStatus: checkinVal.qStatus, history: [...g.history, { action: `${CURRENT_Q} achievement updated`, by: user.name, at: ts }] } : g), auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Achievement updated", target: checkinGoal.id, by: user.name, at: ts, detail: `${CURRENT_Q} achievement: ${checkinVal.achievement}` }] }));
    addToast(`Achievement saved! Score: ${score ? score + "%" : "N/A"}`, "success");
    setCheckinGoal(null);
  };

  return (
    <div>
      <div className="page-header">
        <h2>My Goals — {user.name}</h2>
        <p>{user.dept} · FY 2025–26 · {CURRENT_Q} Active Window</p>
      </div>
      <div className="page-content">
        <div className="window-banner">
          <span className="window-banner-icon">📅</span>
          <div className="window-banner-text">
            <h3>Q1 Check-in Window is Open (July)</h3>
            <p>Log your actual achievements for Q1 and update progress status against each goal.</p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card blue"><div className="stat-num blue">{myGoals.length}<span style={{ fontSize: 16 }}>/8</span></div><div className="stat-label">Total Goals</div></div>
          <div className="stat-card gold"><div className="stat-num gold">{totalW}%</div><div className="stat-label">Total Weightage</div></div>
          <div className="stat-card emerald"><div className="stat-num emerald">{locked.length}</div><div className="stat-label">Approved & Locked</div></div>
          <div className="stat-card rose"><div className="stat-num rose">{pending.length}</div><div className="stat-label">Awaiting Approval</div></div>
        </div>

        <WeightageGauge used={totalW} />

        <div className="tabs">
          {[["goals", "🎯 My Goals"], ["checkin", "📊 Q1 Check-in"], ["history", "🕒 History"]].map(([k, l]) => (
            <button key={k} className={`tab${tab === k ? " active" : ""}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {tab === "goals" && (
          <>
            <div className="btn-row" style={{ marginBottom: 20 }}>
              {canAdd && <button className="btn btn-gold" onClick={() => { setEditGoal(null); setShowForm(true); }}>+ Add Goal</button>}
              {!canAdd && <span className="badge badge-rose">Max 8 goals reached</span>}
              {(draft.length > 0) && totalW === 100 && <button className="btn btn-success" onClick={submitGoals}>🚀 Submit for Approval</button>}
              {draft.length > 0 && totalW !== 100 && <span className="badge badge-amber">⚠️ Weightage must be 100% to submit</span>}
            </div>

            {showForm && (
              <div className="card" style={{ marginBottom: 20, border: "1px solid var(--border-active)" }}>
                <div className="card-title" style={{ marginBottom: 16 }}>{editGoal ? "Edit Goal" : "New Goal"}</div>
                <GoalForm existingGoals={myGoals} onSave={saveGoal} onCancel={() => { setShowForm(false); setEditGoal(null); }} editGoal={editGoal} />
              </div>
            )}

            {myGoals.length === 0 && (
              <div className="empty-state"><div className="empty-icon">🎯</div><div className="empty-title">No Goals Yet</div><div className="empty-sub">Create your first goal for FY 2025–26</div></div>
            )}

            {myGoals.map(g => (
              <div key={g.id} className={`goal-card ${g.status === "Locked" ? "locked" : g.status === "Pending" ? "pending" : g.status === "Rejected" ? "rejected" : ""}`}>
                <div className="goal-card-top">
                  <div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <div className="goal-title">{g.title}</div>
                      {g.sharedFrom && <span className="shared-tag">🔗 Shared Goal</span>}
                    </div>
                    <div className="goal-meta">
                      <StatusBadge status={g.status} />
                      <span className="badge badge-blue">{g.thrust}</span>
                      <span className="badge badge-muted">{g.uom}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {g.status === "Draft" && !g.sharedFrom && (
                      <>
                        <button className="btn btn-ghost btn-sm" onClick={() => { setEditGoal(g); setShowForm(true); }}>✏️ Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteGoal(g.id)}>🗑️</button>
                      </>
                    )}
                    {g.status === "Locked" && (
                      <button className="btn btn-outline btn-sm" onClick={() => { setCheckinGoal(g); setCheckinVal({ achievement: g.achievement || "", qStatus: g.qStatus || "On Track" }); }}>📊 Update Achievement</button>
                    )}
                  </div>
                </div>
                {g.description && <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>{g.description}</div>}
                <div className="goal-grid">
                  <div className="goal-metric"><div className="goal-metric-label">Target</div><div className="goal-metric-value">{g.uom === "Timeline" ? g.target : fmtNum(g.target)}</div></div>
                  <div className="goal-metric"><div className="goal-metric-label">Achievement</div><div className="goal-metric-value">{g.achievement ? (g.uom === "Timeline" ? g.achievement : fmtNum(g.achievement)) : "—"}</div></div>
                  <div className="goal-metric"><div className="goal-metric-label">Weightage</div><div className="goal-metric-value">{g.weightage}%</div></div>
                  <div className="goal-metric">
                    <div className="goal-metric-label">Progress Score</div>
                    <div className="goal-metric-value" style={{ color: "var(--gold)" }}>
                      {g.achievement ? `${computeScore(g.uom, g.target, g.achievement)}%` : "—"}
                    </div>
                  </div>
                </div>
                {g.achievement && <div style={{ marginTop: 12 }}><ProgressBar value={computeScore(g.uom, g.target, g.achievement)} /></div>}
                {g.checkinComment && <div style={{ marginTop: 12, background: "var(--navy-3)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "var(--text-muted)" }}>💬 Manager: "{g.checkinComment}"</div>}
              </div>
            ))}
          </>
        )}

        {tab === "checkin" && (
          <>
            <div className="section-title">Q1 Achievement Capture</div>
            {locked.length === 0 && <div className="alert alert-info">No approved goals found. Goals must be locked before check-in can begin.</div>}
            {locked.map(g => {
              const score = computeScore(g.uom, g.target, g.achievement);
              return (
                <div key={g.id} className="checkin-card">
                  <div className="checkin-header">
                    <div>
                      <div className="card-title">{g.title}</div>
                      <div className="goal-meta"><span className="badge badge-blue">{g.thrust}</span><StatusBadge status={g.qStatus} /></div>
                    </div>
                    <button className="btn btn-outline btn-sm" onClick={() => { setCheckinGoal(g); setCheckinVal({ achievement: g.achievement || "", qStatus: g.qStatus || "On Track" }); }}>📝 Update</button>
                  </div>
                  <div className="form-grid-3" style={{ marginBottom: 12 }}>
                    <div className="goal-metric"><div className="goal-metric-label">Target</div><div className="goal-metric-value">{g.uom === "Timeline" ? g.target : fmtNum(g.target)}</div></div>
                    <div className="goal-metric"><div className="goal-metric-label">Actual</div><div className="goal-metric-value">{g.achievement || "—"}</div></div>
                    <div className="goal-metric"><div className="goal-metric-label">Score</div><div className="goal-metric-value" style={{ color: "var(--gold)" }}>{score ? `${score}%` : "—"}</div></div>
                  </div>
                  <ProgressBar value={score} />
                </div>
              );
            })}
          </>
        )}

        {tab === "history" && (
          <>
            <div className="section-title">Goal History & Audit</div>
            {myGoals.flatMap(g => g.history.map(h => ({ ...h, goalTitle: g.title }))).sort((a, b) => b.at.localeCompare(a.at)).map((h, i) => (
              <div key={i} className="audit-item">
                <div className="audit-dot" />
                <div>
                  <div className="audit-text"><b style={{ color: "var(--text-primary)" }}>{h.goalTitle}</b> — {h.action}</div>
                  <div className="audit-time">By {h.by} · {h.at}</div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <Modal open={!!checkinGoal} onClose={() => setCheckinGoal(null)} title={`Update Achievement — ${checkinGoal?.title}`}
        footer={<><button className="btn btn-gold" onClick={saveCheckin}>💾 Save Achievement</button><button className="btn btn-outline" onClick={() => setCheckinGoal(null)}>Cancel</button></>}>
        {checkinGoal && (
          <>
            <div className="alert alert-info" style={{ marginBottom: 16 }}>UoM: <b>{checkinGoal.uom}</b> · Target: <b>{checkinGoal.target}</b></div>
            <div className="form-group">
              <label className="form-label">Actual Achievement *</label>
              <input className="form-input" value={checkinVal.achievement} onChange={e => setCheckinVal(v => ({ ...v, achievement: e.target.value }))}
                placeholder={checkinGoal.uom === "Timeline" ? "YYYY-MM-DD" : checkinGoal.uom === "Zero-based" ? "Enter 0 for success" : "Enter actual value"} />
              {checkinVal.achievement && <div className="form-hint">Computed Score: <b style={{ color: "var(--gold)" }}>{computeScore(checkinGoal.uom, checkinGoal.target, checkinVal.achievement)}%</b></div>}
            </div>
            <div className="form-group">
              <label className="form-label">Progress Status</label>
              <select className="form-select" value={checkinVal.qStatus} onChange={e => setCheckinVal(v => ({ ...v, qStatus: e.target.value }))}>
                {["Not Started", "On Track", "Completed"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

// ============================================================
// VIEW: MANAGER DASHBOARD
// ============================================================
const ManagerDashboard = ({ data, setData, user, addToast }) => {
  const [tab, setTab] = useState("approvals");
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [commentGoal, setCommentGoal] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [inlineEdit, setInlineEdit] = useState({});
  const [returnNote, setReturnNote] = useState({ open: false, goalId: null, note: "" });

  const myTeam = data.employees.filter(e => e.managerId === user.id);
  const teamGoals = data.goals.filter(g => myTeam.find(e => e.id === g.employeeId));
  const pending = teamGoals.filter(g => g.status === "Pending");
  const locked = teamGoals.filter(g => g.status === "Locked");

  const approveGoal = (g) => {
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(x => x.id === g.id ? { ...x, status: "Locked", history: [...x.history, { action: "Approved & Locked by Manager", by: user.name, at: ts }] } : x), auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Goal locked", target: g.id, by: user.name, at: ts, detail: `'${g.title}' approved and locked` }] }));
    addToast(`Goal "${g.title}" approved & locked ✅`);
  };

  const approveAllForEmp = (empId) => {
    const empGoals = data.goals.filter(g => g.employeeId === empId && g.status === "Pending");
    const totalW = empGoals.reduce((s, g) => s + Number(g.weightage), 0);
    if (totalW !== 100) { addToast(`Total weightage is ${totalW}% — must be 100% before approval`, "error"); return; }
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(g => g.employeeId === empId && g.status === "Pending" ? { ...g, status: "Locked", history: [...g.history, { action: "Approved & Locked by Manager", by: user.name, at: ts }] } : g) }));
    addToast("All goals approved & locked! 🔒", "success");
  };

  const returnGoal = (g) => {
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(x => x.id === g.id ? { ...x, status: "Draft", checkinComment: returnNote.note, history: [...x.history, { action: "Returned for rework", by: user.name, at: ts }] } : x) }));
    addToast("Goal returned for rework", "warn");
    setReturnNote({ open: false, goalId: null, note: "" });
  };

  const saveInlineEdit = (g) => {
    const edit = inlineEdit[g.id] || {};
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(x => x.id === g.id ? { ...x, target: edit.target ?? x.target, weightage: Number(edit.weightage ?? x.weightage), history: [...x.history, { action: "Target/weightage edited by Manager", by: user.name, at: ts }] } : x), auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Inline edit during approval", target: g.id, by: user.name, at: ts, detail: "Manager edited target or weightage" }] }));
    setInlineEdit(ie => { const n = { ...ie }; delete n[g.id]; return n; });
    addToast("Changes saved", "success");
  };

  const saveComment = () => {
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(g => g.id === commentGoal.id ? { ...g, checkinComment: commentText, history: [...g.history, { action: "Manager check-in comment added", by: user.name, at: ts }] } : g), auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Check-in comment", target: commentGoal.id, by: user.name, at: ts, detail: `Comment: ${commentText}` }] }));
    addToast("Check-in comment saved 💬", "success");
    setCommentGoal(null); setCommentText("");
  };

  const empGroups = myTeam.map(e => ({
    emp: e, goals: teamGoals.filter(g => g.employeeId === e.id),
    pendingGoals: teamGoals.filter(g => g.employeeId === e.id && g.status === "Pending")
  }));

  return (
    <div>
      <div className="page-header">
        <h2>Manager Dashboard — {user.name}</h2>
        <p>{user.dept} · {myTeam.length} direct reports · FY 2025–26</p>
      </div>
      <div className="page-content">
        <div className="stats-row">
          <div className="stat-card blue"><div className="stat-num blue">{myTeam.length}</div><div className="stat-label">Team Members</div></div>
          <div className="stat-card gold"><div className="stat-num gold">{pending.length}</div><div className="stat-label">Pending Approval</div></div>
          <div className="stat-card emerald"><div className="stat-num emerald">{locked.length}</div><div className="stat-label">Goals Locked</div></div>
          <div className="stat-card rose"><div className="stat-num rose">{locked.filter(g => g.achievement).length}</div><div className="stat-label">Check-ins Done</div></div>
        </div>

        <div className="tabs">
          {[["approvals", "✅ Approvals"], ["checkins", "📊 Check-ins"], ["team", "👥 Team View"]].map(([k, l]) => (
            <button key={k} className={`tab${tab === k ? " active" : ""}`} onClick={() => setTab(k)}>{l}
              {k === "approvals" && pending.length > 0 && <span className="nav-badge" style={{ marginLeft: 6 }}>{pending.length}</span>}
            </button>
          ))}
        </div>

        {tab === "approvals" && (
          <>
            {pending.length === 0 && <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">All Clear!</div><div className="empty-sub">No goals pending approval</div></div>}
            {empGroups.filter(eg => eg.pendingGoals.length > 0).map(({ emp, pendingGoals }) => {
              const totalW = pendingGoals.reduce((s, g) => s + Number(g.weightage), 0);
              return (
                <div key={emp.id} className="card" style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div>
                      <div className="card-title">👤 {emp.name} <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: 13 }}>· {emp.dept}</span></div>
                      <div style={{ fontSize: 12, color: totalW === 100 ? "var(--emerald)" : "var(--rose)", marginTop: 4 }}>Total Weightage: {totalW}% {totalW !== 100 && "⚠️ Must be 100%"}</div>
                    </div>
                    <button className="btn btn-success btn-sm" onClick={() => approveAllForEmp(emp.id)} disabled={totalW !== 100} style={{ opacity: totalW !== 100 ? 0.5 : 1 }}>✅ Approve All</button>
                  </div>
                  {pendingGoals.map(g => {
                    const ie = inlineEdit[g.id] || {};
                    return (
                      <div key={g.id} style={{ background: "var(--navy-3)", borderRadius: 12, padding: "16px", marginBottom: 10 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                          <div>
                            <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14 }}>{g.title}</div>
                            <div className="goal-meta"><span className="badge badge-blue">{g.thrust}</span><span className="badge badge-muted">{g.uom}</span>{g.sharedFrom && <span className="shared-tag">🔗 Shared</span>}</div>
                          </div>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button className="btn btn-success btn-sm" onClick={() => approveGoal(g)}>✅</button>
                            <button className="btn btn-danger btn-sm" onClick={() => setReturnNote({ open: true, goalId: g.id, note: "" })}>↩️ Return</button>
                          </div>
                        </div>
                        <div className="form-grid-3">
                          <div>
                            <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 4 }}>Target</div>
                            {ie.target !== undefined ?
                              <input className="inline-edit-input" value={ie.target} onChange={e => setInlineEdit(x => ({ ...x, [g.id]: { ...x[g.id], target: e.target.value } }))} /> :
                              <div style={{ fontSize: 13, color: "var(--text-primary)" }}>{g.target} <button className="btn btn-ghost btn-sm" style={{ padding: "2px 6px", fontSize: 11 }} onClick={() => setInlineEdit(x => ({ ...x, [g.id]: { ...x[g.id], target: g.target } }))}>✏️</button></div>}
                          </div>
                          <div>
                            <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: 4 }}>Weightage</div>
                            {ie.weightage !== undefined ?
                              <input className="inline-edit-input" type="number" value={ie.weightage} onChange={e => setInlineEdit(x => ({ ...x, [g.id]: { ...x[g.id], weightage: e.target.value } }))} /> :
                              <div style={{ fontSize: 13, color: "var(--text-primary)" }}>{g.weightage}% <button className="btn btn-ghost btn-sm" style={{ padding: "2px 6px", fontSize: 11 }} onClick={() => setInlineEdit(x => ({ ...x, [g.id]: { ...x[g.id], weightage: g.weightage } }))}>✏️</button></div>}
                          </div>
                          <div style={{ display: "flex", alignItems: "flex-end" }}>
                            {(ie.target !== undefined || ie.weightage !== undefined) && <button className="btn btn-gold btn-sm" onClick={() => saveInlineEdit(g)}>💾 Save</button>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </>
        )}

        {tab === "checkins" && (
          <>
            <div className="section-title">{CURRENT_Q} Check-ins — Planned vs Actual</div>
            {locked.length === 0 && <div className="alert alert-info">No approved goals found for check-in.</div>}
            {myTeam.map(emp => {
              const empLocked = locked.filter(g => g.employeeId === emp.id);
              if (empLocked.length === 0) return null;
              return (
                <div key={emp.id} className="card" style={{ marginBottom: 20 }}>
                  <div className="card-title" style={{ marginBottom: 16 }}>👤 {emp.name} — {emp.dept}</div>
                  <div className="table-wrap">
                    <table>
                      <thead><tr><th>Goal</th><th>UoM</th><th>Target</th><th>Actual</th><th>Score</th><th>Status</th><th>Action</th></tr></thead>
                      <tbody>{empLocked.map(g => {
                        const score = computeScore(g.uom, g.target, g.achievement);
                        return (
                          <tr key={g.id}>
                            <td style={{ color: "var(--text-primary)", fontWeight: 500, maxWidth: 180 }}>{g.title}</td>
                            <td><span className="badge badge-muted">{g.uom}</span></td>
                            <td>{g.uom === "Timeline" ? g.target : fmtNum(g.target)}</td>
                            <td style={{ color: g.achievement ? "var(--gold)" : "var(--text-muted)" }}>{g.achievement ? (g.uom === "Timeline" ? g.achievement : fmtNum(g.achievement)) : "—"}</td>
                            <td style={{ color: score > 100 ? "var(--emerald)" : score > 60 ? "var(--gold)" : "var(--rose)" }}>{score ? `${score}%` : "—"}</td>
                            <td><StatusBadge status={g.qStatus} /></td>
                            <td><button className="btn btn-outline btn-sm" onClick={() => { setCommentGoal(g); setCommentText(g.checkinComment || ""); }}>💬 Comment</button></td>
                          </tr>
                        );
                      })}</tbody>
                    </table>
                  </div>
                  {empLocked.some(g => g.checkinComment) && (
                    <div style={{ marginTop: 12 }}>
                      {empLocked.filter(g => g.checkinComment).map(g => (
                        <div key={g.id} style={{ background: "var(--navy-3)", borderRadius: 8, padding: "10px 14px", marginBottom: 6, fontSize: 12, color: "var(--text-muted)" }}>
                          <b style={{ color: "var(--text-secondary)" }}>{g.title}:</b> {g.checkinComment}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {tab === "team" && (
          <>
            <div className="section-title">Team Goal Overview</div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Employee</th><th>Dept</th><th>Total Goals</th><th>Weightage</th><th>Approved</th><th>Pending</th><th>Check-ins Done</th></tr></thead>
                <tbody>{myTeam.map(emp => {
                  const eg = teamGoals.filter(g => g.employeeId === emp.id);
                  const tw = eg.reduce((s, g) => s + Number(g.weightage), 0);
                  return (
                    <tr key={emp.id}>
                      <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>👤 {emp.name}</td>
                      <td>{emp.dept}</td>
                      <td>{eg.length}/8</td>
                      <td><span style={{ color: tw === 100 ? "var(--emerald)" : "var(--rose)" }}>{tw}%</span></td>
                      <td><span className="badge badge-emerald">{eg.filter(g => g.status === "Locked").length}</span></td>
                      <td><span className="badge badge-gold">{eg.filter(g => g.status === "Pending").length}</span></td>
                      <td>{eg.filter(g => g.achievement).length}/{eg.filter(g => g.status === "Locked").length}</td>
                    </tr>
                  );
                })}</tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <Modal open={!!commentGoal} onClose={() => setCommentGoal(null)} title={`Check-in Comment — ${commentGoal?.title}`}
        footer={<><button className="btn btn-gold" onClick={saveComment}>💾 Save Comment</button><button className="btn btn-outline" onClick={() => setCommentGoal(null)}>Cancel</button></>}>
        {commentGoal && (
          <>
            <div style={{ background: "var(--navy-3)", borderRadius: 10, padding: "12px 16px", marginBottom: 16 }}>
              <div className="form-grid-3">
                <div><div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>TARGET</div><div style={{ fontWeight: 600 }}>{commentGoal.target}</div></div>
                <div><div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>ACTUAL</div><div style={{ fontWeight: 600, color: "var(--gold)" }}>{commentGoal.achievement || "—"}</div></div>
                <div><div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 2 }}>SCORE</div><div style={{ fontWeight: 600, color: "var(--gold)" }}>{computeScore(commentGoal.uom, commentGoal.target, commentGoal.achievement) || "—"}%</div></div>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Check-in Comment / Feedback</label>
              <textarea className="form-textarea" value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Document your discussion, feedback, and next steps…" style={{ minHeight: 100 }} />
            </div>
          </>
        )}
      </Modal>

      <Modal open={returnNote.open} onClose={() => setReturnNote({ open: false, goalId: null, note: "" })} title="Return Goal for Rework"
        footer={<><button className="btn btn-danger" onClick={() => { const g = data.goals.find(x => x.id === returnNote.goalId); returnGoal(g); }}>↩️ Return for Rework</button><button className="btn btn-outline" onClick={() => setReturnNote({ open: false, goalId: null, note: "" })}>Cancel</button></>}>
        <div className="alert alert-warning" style={{ marginBottom: 16 }}>The goal will be returned to Draft status. The employee will need to revise and resubmit.</div>
        <div className="form-group">
          <label className="form-label">Reason / Feedback</label>
          <textarea className="form-textarea" value={returnNote.note} onChange={e => setReturnNote(r => ({ ...r, note: e.target.value }))} placeholder="Explain what needs to be revised…" />
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// VIEW: ADMIN DASHBOARD
// ============================================================
const AdminDashboard = ({ data, setData, user, addToast }) => {
  const [tab, setTab] = useState("overview");
  const [unlockGoal, setUnlockGoal] = useState(null);
  const [shareModal, setShareModal] = useState(false);
  const [shareForm, setShareForm] = useState({ title: "", description: "", thrust: "", uom: "", target: "", targetEmps: [] });

  const allGoals = data.goals;
  const allEmps = data.employees;
  const locked = allGoals.filter(g => g.status === "Locked");
  const pending = allGoals.filter(g => g.status === "Pending");
  const checkinsDone = locked.filter(g => g.achievement);

  const unlockGoalFn = (g) => {
    const ts = now();
    setData(d => ({ ...d, goals: d.goals.map(x => x.id === g.id ? { ...x, status: "Draft", history: [...x.history, { action: "Goal unlocked by Admin", by: user.name, at: ts }] } : x), auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Goal unlocked", target: g.id, by: user.name, at: ts, detail: `Admin unlocked goal '${g.title}'` }] }));
    addToast("Goal unlocked for editing", "warn");
    setUnlockGoal(null);
  };

  const pushSharedGoal = () => {
    if (!shareForm.title || !shareForm.thrust || !shareForm.uom || !shareForm.target || shareForm.targetEmps.length === 0) {
      addToast("Fill all fields and select at least one employee", "error"); return;
    }
    const sharedId = `dept-kpi-${Date.now()}`;
    const ts = now();
    const newGoals = shareForm.targetEmps.map(empId => ({
      id: `g${Date.now()}-${empId}`, employeeId: empId,
      title: shareForm.title, description: shareForm.description,
      thrust: shareForm.thrust, uom: shareForm.uom, target: shareForm.target,
      weightage: 10, status: "Draft", qStatus: "Not Started",
      achievement: "", checkinComment: "", sharedFrom: sharedId,
      history: [{ action: "Shared goal pushed by Admin", by: user.name, at: ts }]
    }));
    setData(d => ({ ...d, goals: [...d.goals, ...newGoals], auditLogs: [...d.auditLogs, { id: `al${Date.now()}`, action: "Shared goal pushed", target: sharedId, by: user.name, at: ts, detail: `'${shareForm.title}' pushed to ${shareForm.targetEmps.length} employees` }] }));
    addToast(`Shared goal pushed to ${shareForm.targetEmps.length} employee(s) 🔗`, "success");
    setShareModal(false); setShareForm({ title: "", description: "", thrust: "", uom: "", target: "", targetEmps: [] });
  };

  const exportCSV = () => {
    const rows = [["Employee", "Department", "Goal", "Thrust Area", "UoM", "Target", "Actual Achievement", "Progress Score", "Status", "Q Status"]];
    allGoals.forEach(g => {
      const emp = allEmps.find(e => e.id === g.employeeId);
      const score = computeScore(g.uom, g.target, g.achievement);
      rows.push([emp?.name || "", emp?.dept || "", g.title, g.thrust, g.uom, g.target, g.achievement || "", score ? `${score}%` : "", g.status, g.qStatus]);
    });
    const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "AtomQuest_Achievement_Report.csv"; a.click();
    addToast("Achievement report exported! 📊", "success");
  };

  const deptCompletion = [...new Set(allEmps.map(e => e.dept))].map(dept => {
    const emps = allEmps.filter(e => e.dept === dept);
    const deptGoals = allGoals.filter(g => emps.find(e => e.id === g.employeeId));
    const done = deptGoals.filter(g => g.status === "Locked" && g.achievement).length;
    const total = deptGoals.filter(g => g.status === "Locked").length;
    return { dept, done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  });

  return (
    <div>
      <div className="page-header">
        <h2>Admin / HR Console</h2>
        <p>Full organizational visibility · FY 2025–26 · {user.name}</p>
      </div>
      <div className="page-content">
        <div className="stats-row">
          <div className="stat-card blue"><div className="stat-num blue">{allEmps.length}</div><div className="stat-label">Total Employees</div></div>
          <div className="stat-card gold"><div className="stat-num gold">{allGoals.length}</div><div className="stat-label">Total Goals</div></div>
          <div className="stat-card emerald"><div className="stat-num emerald">{locked.length}</div><div className="stat-label">Approved Goals</div></div>
          <div className="stat-card rose"><div className="stat-num rose">{pending.length}</div><div className="stat-label">Pending Approvals</div></div>
        </div>

        <div className="tabs">
          {[["overview", "📊 Overview"], ["goals", "🎯 All Goals"], ["audit", "🔒 Audit Log"], ["escalations", "⚠️ Escalations"], ["analytics", "📈 Analytics"]].map(([k, l]) => (
            <button key={k} className={`tab${tab === k ? " active" : ""}`} onClick={() => setTab(k)}>{l}
              {k === "escalations" && data.escalations.length > 0 && <span className="nav-badge" style={{ marginLeft: 6 }}>{data.escalations.length}</span>}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <>
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <button className="btn btn-gold" onClick={() => setShareModal(true)}>🔗 Push Shared Goal</button>
              <button className="btn btn-outline" onClick={exportCSV}>⬇️ Export Achievement Report (CSV)</button>
            </div>

            <div className="section-title">Check-in Completion by Department</div>
            {deptCompletion.map(d => (
              <div key={d.dept} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px", marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{d.dept}</span>
                  <span style={{ fontSize: 13, color: d.pct === 100 ? "var(--emerald)" : d.pct > 50 ? "var(--gold)" : "var(--rose)" }}>{d.done}/{d.total} · {d.pct}%</span>
                </div>
                <ProgressBar value={d.pct} color={d.pct === 100 ? "var(--emerald)" : d.pct > 50 ? "var(--gold)" : "var(--rose)"} />
              </div>
            ))}

            <div className="section-title" style={{ marginTop: 24 }}>Cycle Timeline</div>
            <div className="card">
              <div className="timeline">
                {[{ l: "Goal Setting", s: "May", done: true }, { l: "Q1 Check-in", s: "July", active: true }, { l: "Q2 Check-in", s: "October" }, { l: "Q3 Check-in", s: "January" }, { l: "Q4 / Annual", s: "Mar–Apr" }].map((step, i) => (
                  <div key={i} className="timeline-step">
                    <div className={`timeline-dot${step.done ? " done" : step.active ? " active" : ""}`}>{step.done ? "✓" : i + 1}</div>
                    <div className="timeline-label">{step.l}</div>
                    <div className="timeline-sub">{step.s}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === "goals" && (
          <>
            <div style={{ display: "flex", gap: 10, marginBottom: 16, justifyContent: "flex-end" }}>
              <button className="btn btn-outline btn-sm" onClick={exportCSV}>⬇️ Export CSV</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Employee</th><th>Goal</th><th>Thrust</th><th>Target</th><th>Actual</th><th>Score</th><th>Wt.</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>{allGoals.map(g => {
                  const emp = allEmps.find(e => e.id === g.employeeId);
                  const score = computeScore(g.uom, g.target, g.achievement);
                  return (
                    <tr key={g.id}>
                      <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{emp?.name}</td>
                      <td style={{ maxWidth: 160 }}>{g.title}{g.sharedFrom && <span className="shared-tag" style={{ marginLeft: 6 }}>🔗</span>}</td>
                      <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{g.thrust}</span></td>
                      <td>{g.target}</td>
                      <td style={{ color: g.achievement ? "var(--gold)" : "var(--text-muted)" }}>{g.achievement || "—"}</td>
                      <td style={{ color: "var(--gold)" }}>{score ? `${score}%` : "—"}</td>
                      <td>{g.weightage}%</td>
                      <td><StatusBadge status={g.status} /></td>
                      <td>{g.status === "Locked" && <button className="btn btn-danger btn-sm" onClick={() => setUnlockGoal(g)}>🔓 Unlock</button>}</td>
                    </tr>
                  );
                })}</tbody>
              </table>
            </div>
          </>
        )}

        {tab === "audit" && (
          <>
            <div className="section-title">Audit Trail — All Changes Post Lock</div>
            {data.auditLogs.sort((a, b) => b.at.localeCompare(a.at)).map(log => (
              <div key={log.id} className="audit-item">
                <div className="audit-dot" style={{ background: log.action.includes("unlock") ? "var(--rose)" : log.action.includes("lock") ? "var(--emerald)" : "var(--blue-mid)" }} />
                <div>
                  <div className="audit-text"><b style={{ color: "var(--text-primary)" }}>{log.action}</b> — {log.detail}</div>
                  <div className="audit-time">By <b>{log.by}</b> · {log.at}</div>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "escalations" && (
          <>
            <div className="section-title">Active Escalations</div>
            {data.escalations.length === 0 && <div className="empty-state"><div className="empty-icon">✅</div><div className="empty-title">No Active Escalations</div></div>}
            {data.escalations.map(esc => (
              <div key={esc.id} className="card" style={{ marginBottom: 14, borderColor: esc.severity === "high" ? "rgba(244,63,94,0.3)" : "rgba(245,158,11,0.3)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 16 }}>{esc.severity === "high" ? "🔴" : "🟡"}</span>
                      <span className="card-title">{esc.type}</span>
                      <span className={`badge ${esc.severity === "high" ? "badge-rose" : "badge-amber"}`}>{esc.severity.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>👤 <b>{esc.employee}</b> → Manager: <b>{esc.manager}</b></div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{esc.detail}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{esc.date}</div>
                </div>
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  <button className="btn btn-outline btn-sm">📧 Send Reminder</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setData(d => ({ ...d, escalations: d.escalations.filter(e => e.id !== esc.id) }))}>✅ Resolve</button>
                </div>
              </div>
            ))}
          </>
        )}

        {tab === "analytics" && (
          <>
            <div className="section-title">Quarter-on-Quarter Achievement Trends</div>
            <div className="dashboard-grid">
              <div className="card">
                <div className="card-title" style={{ marginBottom: 16 }}>Goal Distribution by Thrust Area</div>
                {THRUST_AREAS.filter(t => allGoals.some(g => g.thrust === t)).map(t => {
                  const cnt = allGoals.filter(g => g.thrust === t).length;
                  return (
                    <div key={t} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                        <span style={{ color: "var(--text-secondary)" }}>{t}</span>
                        <span style={{ color: "var(--gold)" }}>{cnt}</span>
                      </div>
                      <ProgressBar value={pct(cnt, allGoals.length) * 5} color="var(--blue-mid)" />
                    </div>
                  );
                })}
              </div>
              <div className="card">
                <div className="card-title" style={{ marginBottom: 16 }}>Goal Status Heatmap — Organisation</div>
                <div className="heatmap-grid">
                  {allEmps.map(emp => {
                    const eg = allGoals.filter(g => g.employeeId === emp.id);
                    const done = eg.filter(g => g.achievement).length;
                    const total = eg.length;
                    const pctVal = total ? Math.round((done / total) * 100) : 0;
                    const bg = pctVal >= 80 ? "#10B981" : pctVal >= 50 ? "#F5A623" : pctVal > 0 ? "#4A6FA5" : "#2E3F5C";
                    return (
                      <div key={emp.id} className="heatmap-cell" style={{ background: bg, color: pctVal > 30 ? "#fff" : "var(--text-muted)" }} title={`${emp.name}: ${pctVal}%`}>
                        <div style={{ fontSize: 8, opacity: 0.8 }}>{emp.name.split(" ")[0]}</div>
                        <div>{pctVal}%</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
                  {[["#10B981", "≥80%"], ["#F5A623", "50–79%"], ["#4A6FA5", "1–49%"], ["#2E3F5C", "0%"]].map(([c, l]) => (
                    <div key={l} style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 11, color: "var(--text-muted)" }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: c }} />{l}
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div className="card-title" style={{ marginBottom: 16 }}>UoM Distribution</div>
                {UOM_TYPES.filter(u => allGoals.some(g => g.uom === u)).map(u => {
                  const cnt = allGoals.filter(g => g.uom === u).length;
                  return (
                    <div key={u} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                        <span style={{ color: "var(--text-secondary)" }}>{u}</span>
                        <span style={{ color: "var(--gold)" }}>{cnt} goals</span>
                      </div>
                      <ProgressBar value={pct(cnt, allGoals.length) * 5} color="var(--gold)" />
                    </div>
                  );
                })}
              </div>
              <div className="card">
                <div className="card-title" style={{ marginBottom: 16 }}>Manager Check-in Effectiveness</div>
                {data.managers.map(mgr => {
                  const mTeam = allEmps.filter(e => e.managerId === mgr.id);
                  const mGoals = allGoals.filter(g => mTeam.find(e => e.id === g.employeeId) && g.status === "Locked");
                  const withComment = mGoals.filter(g => g.checkinComment).length;
                  const pctVal = mGoals.length ? Math.round((withComment / mGoals.length) * 100) : 0;
                  return (
                    <div key={mgr.id} style={{ marginBottom: 14 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                        <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{mgr.name}</span>
                        <span style={{ color: pctVal >= 80 ? "var(--emerald)" : "var(--gold)" }}>{withComment}/{mGoals.length} · {pctVal}%</span>
                      </div>
                      <ProgressBar value={pctVal} color={pctVal >= 80 ? "var(--emerald)" : "var(--gold)"} />
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>

      <Modal open={!!unlockGoal} onClose={() => setUnlockGoal(null)} title="Unlock Goal — Admin Override"
        footer={<><button className="btn btn-danger" onClick={() => unlockGoalFn(unlockGoal)}>🔓 Unlock Goal</button><button className="btn btn-outline" onClick={() => setUnlockGoal(null)}>Cancel</button></>}>
        <div className="alert alert-danger" style={{ marginBottom: 16 }}>This action will revert a locked goal to Draft status. This change will be logged in the audit trail.</div>
        {unlockGoal && <div style={{ background: "var(--navy-3)", borderRadius: 10, padding: "12px 16px" }}>
          <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{unlockGoal.title}</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Employee: {allEmps.find(e => e.id === unlockGoal.employeeId)?.name}</div>
        </div>}
      </Modal>

      <Modal open={shareModal} onClose={() => setShareModal(false)} title="Push Shared / Departmental Goal"
        footer={<><button className="btn btn-gold" onClick={pushSharedGoal}>🔗 Push to Selected Employees</button><button className="btn btn-outline" onClick={() => setShareModal(false)}>Cancel</button></>}>
        <div className="alert alert-info" style={{ marginBottom: 16 }}>Recipients can adjust weightage only. Goal title and target are read-only.</div>
        <div className="form-group"><label className="form-label">Thrust Area</label><select className="form-select" value={shareForm.thrust} onChange={e => setShareForm(f => ({ ...f, thrust: e.target.value }))}><option value="">Select…</option>{THRUST_AREAS.map(t => <option key={t}>{t}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Goal Title</label><input className="form-input" value={shareForm.title} onChange={e => setShareForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. Dept Cost Reduction KPI" /></div>
        <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" value={shareForm.description} onChange={e => setShareForm(f => ({ ...f, description: e.target.value }))} placeholder="Describe the departmental KPI…" /></div>
        <div className="form-grid-2">
          <div className="form-group"><label className="form-label">UoM</label><select className="form-select" value={shareForm.uom} onChange={e => setShareForm(f => ({ ...f, uom: e.target.value }))}><option value="">Select…</option>{UOM_TYPES.map(u => <option key={u}>{u}</option>)}</select></div>
          <div className="form-group"><label className="form-label">Target</label><input className="form-input" value={shareForm.target} onChange={e => setShareForm(f => ({ ...f, target: e.target.value }))} /></div>
        </div>
        <div className="form-group">
          <label className="form-label">Push To (Select Employees)</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {allEmps.map(e => (
              <label key={e.id} style={{ display: "flex", alignItems: "center", gap: 6, background: shareForm.targetEmps.includes(e.id) ? "rgba(245,166,35,0.15)" : "var(--navy-3)", border: `1px solid ${shareForm.targetEmps.includes(e.id) ? "var(--gold)" : "var(--border)"}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13 }}>
                <input type="checkbox" checked={shareForm.targetEmps.includes(e.id)} onChange={ev => setShareForm(f => ({ ...f, targetEmps: ev.target.checked ? [...f.targetEmps, e.id] : f.targetEmps.filter(x => x !== e.id) }))} />
                {e.name}
              </label>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// SIDEBAR NAV CONFIG
// ============================================================
const NAV = {
  employee: [{ key: "dashboard", icon: "🏠", label: "Dashboard" }],
  manager: [{ key: "dashboard", icon: "📋", label: "Team Dashboard" }],
  admin: [{ key: "dashboard", icon: "⚙️", label: "Admin Console" }],
};

// ============================================================
// ROOT APP
// ============================================================
export default function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [role, setRole] = useState("employee");
  const [userId, setUserId] = useState("e1");
  const { toasts, addToast } = useToast();

  const getUser = () => {
    if (role === "admin") return data.admin;
    if (role === "manager") return data.managers.find(m => m.id === userId) || data.managers[0];
    return data.employees.find(e => e.id === userId) || data.employees[0];
  };

  const user = getUser();

  const notifCount = data.notifications.filter(n => !n.read && (n.to === userId || n.to === "a1" && role === "admin")).length;

  const handleRoleChange = (r) => {
    setRole(r);
    if (r === "employee") setUserId("e1");
    else if (r === "manager") setUserId("m1");
    else setUserId("a1");
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="sidebar-brand">
            <h1>⚡ AtomQuest</h1>
            <p>Goal Tracking Portal</p>
          </div>
          <div className="sidebar-role">
            <label>SWITCH ROLE (DEMO)</label>
            <select value={role} onChange={e => handleRoleChange(e.target.value)}>
              <option value="employee">👤 Employee</option>
              <option value="manager">👔 Manager (L1)</option>
              <option value="admin">🛡️ Admin / HR</option>
            </select>
          </div>
          {role === "employee" && (
            <div style={{ padding: "8px 16px" }}>
              <label style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", display: "block", marginBottom: 4 }}>Employee</label>
              <select className="form-select" value={userId} onChange={e => setUserId(e.target.value)} style={{ fontSize: 12 }}>
                {data.employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
          )}
          {role === "manager" && (
            <div style={{ padding: "8px 16px" }}>
              <label style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", display: "block", marginBottom: 4 }}>Manager</label>
              <select className="form-select" value={userId} onChange={e => setUserId(e.target.value)} style={{ fontSize: 12 }}>
                {data.managers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          )}

          <div className="sidebar-nav">
            <div className="nav-section">Navigation</div>
            <div className="nav-item active"><span className="icon">🏠</span> Dashboard</div>
            {role !== "employee" && <div className="nav-item"><span className="icon">👥</span> Team</div>}
            {role === "admin" && <div className="nav-item"><span className="icon">📊</span> Reports</div>}
            <div className="nav-item"><span className="icon">🔔</span> Notifications {notifCount > 0 && <span className="nav-badge">{notifCount}</span>}</div>

            <div className="nav-section" style={{ marginTop: 8 }}>Cycle</div>
            <div className="nav-item"><span className="icon">📅</span> FY 2025–26</div>
            <div className="nav-item"><span className="icon">🟢</span> <span style={{ color: "var(--emerald)", fontSize: 12 }}>Q1 Check-in Open</span></div>
          </div>

          <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)" }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{user.name}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", opacity: 0.6, marginTop: 2 }}>{role.toUpperCase()}</div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main">
          {role === "employee" && <EmployeeDashboard data={data} setData={setData} user={user} addToast={addToast} />}
          {role === "manager" && <ManagerDashboard data={data} setData={setData} user={user} addToast={addToast} />}
          {role === "admin" && <AdminDashboard data={data} setData={setData} user={user} addToast={addToast} />}
        </div>
      </div>

      <Toast toasts={toasts} />
    </>
  );
}
