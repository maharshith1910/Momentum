/**
 * Shared theme class builders for all pages and components.
 * Keeps Classic (B&W) vs Pulse (color) consistent everywhere.
 */

export function pageClasses(_isClassic: boolean) {
  return `space-y-8 max-w-7xl mx-auto p-6 xl:p-8`;
}

export function pageHeaderBorder(isClassic: boolean) {
  return `border-b pb-6 ${isClassic ? "border-white/[0.05]" : "border-white/[0.04]"}`;
}

export function cardClass(isClassic: boolean) {
  return `rounded-2xl border transition-all duration-300 ${
    isClassic ? "bg-[#111111] border-white/[0.06]" : "bg-[#0d1525] border-white/[0.05]"
  }`;
}

export function cardHeaderClass() {
  return "pt-6 pb-3 px-6";
}

export function cardContentClass() {
  return "px-6 pb-6";
}

export function titleClass(_isClassic: boolean) {
  return `text-2xl font-black text-white tracking-tight`;
}

export function subtitleClass(isClassic: boolean) {
  return `text-[13px] font-medium mt-1 ${isClassic ? "text-white/30" : "text-white/30"}`;
}

export function labelBadgeClass(isClassic: boolean) {
  return `rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
    isClassic
      ? "bg-white/5 border-white/10 text-white/40"
      : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
  }`;
}

export function accentBadgeClass(isClassic: boolean, color: "blue" | "green" | "amber" | "red" | "indigo" = "indigo") {
  if (isClassic) return `bg-white/5 border-white/10 text-white/40`;
  const map = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    green: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    amber: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    red: "bg-red-500/10 border-red-500/20 text-red-400",
    indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
  };
  return `${map[color]} border`;
}

export function pillTabClass(isClassic: boolean, active: boolean) {
  if (active) {
    return isClassic
      ? "bg-white/10 border border-white/15 text-white"
      : "bg-indigo-600 text-white shadow shadow-indigo-500/20";
  }
  return isClassic
    ? "border border-white/[0.04] text-white/30 hover:text-white/60 hover:border-white/10"
    : "border border-white/[0.04] text-white/30 hover:text-white/60 hover:border-white/8";
}

export function statBarClass(_isClassic: boolean) {
  return `h-[2px] rounded-full overflow-hidden bg-white/5`;
}

export function statBarFillClass(isClassic: boolean, color: "blue" | "green" | "amber" | "indigo" = "indigo") {
  if (isClassic) return "h-full bg-white/40 rounded-full transition-all duration-700";
  const map = {
    blue: "h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-700",
    green: "h-full bg-emerald-400 rounded-full transition-all duration-700",
    amber: "h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all duration-700",
    indigo: "h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-700",
  };
  return map[color];
}

export function searchBoxClass(isClassic: boolean) {
  return `rounded-xl border bg-white/[0.03] transition-all ${
    isClassic ? "border-white/[0.06]" : "border-white/[0.05]"
  }`;
}

export function actionButtonClass(isClassic: boolean) {
  return `flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold text-white transition-all ${
    isClassic
      ? "bg-white/10 hover:bg-white/15 border border-white/10"
      : "bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-500/15"
  }`;
}

export function rowItemClass(isClassic: boolean, active = false) {
  return `w-full flex items-center justify-between rounded-xl border px-4 py-3.5 cursor-pointer transition-all duration-150 text-left ${
    active
      ? isClassic ? "border-white/8 bg-white/[0.035]" : "border-white/6 bg-white/[0.025]"
      : isClassic
        ? "border-transparent hover:border-white/6 hover:bg-white/[0.025]"
        : "border-transparent hover:border-white/5 hover:bg-white/[0.02]"
  }`;
}
