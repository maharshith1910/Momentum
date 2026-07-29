# DESIGN.md — Momentum Design System

> Design reference for AI coding agents and developers.
> Momentum is a **dark-mode SaaS habit tracker** with two visual modes: **Pulse** (gamified, vibrant) and **Classic** (minimal, Notion-like).

---

## Visual Identity

**Brand essence**: Disciplined. Focused. Premium dark-mode SaaS.
**Persona**: A professional productivity app — not flashy, but deeply intentional.

| Attribute | Value |
|---|---|
| Base background | `#070b14` (PULSE) / `#0a0a0a` (CLASSIC) |
| Auth page background | `#050816` |
| Primary accent | Indigo `#6366f1` |
| Secondary accent | Violet `#7c3aed` |
| Text primary | `rgba(255,255,255,0.85)` |
| Text muted | `rgba(255,255,255,0.35)` |
| Border default | `rgba(255,255,255,0.05)` |
| Border hover | `rgba(255,255,255,0.10)` |

---

## Typography

**Font stack**: `Geist Variable`, `Inter`, `sans-serif`
**Letter spacing global**: `-0.01em`
**Font smoothing**: `antialiased`

| Role | Size | Weight | Color |
|---|---|---|---|
| Page heading | `text-2xl` | `black (900)` | `white` |
| Card label | `10px` | `bold (700)` | `white/35` |
| Card value | `text-5xl` | `black (900)` | `white` |
| Body text | `text-sm` | `medium (500)` | `white/80` |
| Caption / metadata | `10-11px` | `semibold (600)` | `white/25–40` |
| Uppercase labels | `tracking-[0.15em]` | `bold` | `white/35` |

---

## Color Tokens

### PULSE Mode (gamified)

| Token | Value | Usage |
|---|---|---|
| Sidebar bg | `#080c18` | Main sidebar |
| Card bg | `#0d1525` | All dashboard cards |
| Accent indigo | `indigo-500/12` bg, `indigo-500/20` border | Active nav |
| Streak accent | `orange-500 → amber-400` | Streak progress bar |
| XP accent | `amber-400 → orange-400` | XP progress bar |
| Progress accent | `blue-500 → indigo-400` | Today's progress bar |
| Heatmap active | `emerald-400` (full), `indigo-500` (mid), `indigo-800/70` (low) | Heatmap squares |
| Success | `emerald-400` | Perfect day, 100% states |

### CLASSIC Mode (minimal)

| Token | Value | Usage |
|---|---|---|
| Sidebar bg | `#0d0d0d` | Main sidebar |
| Card bg | `#111111` | All dashboard cards |
| All accents | `white/60` or `white/30` | Bars, icons, badges |
| Progress bars | `white/60` | Monochrome |

---

## Spacing System

All spacing uses **8px base grid** via Tailwind's default scale.

| Token | px value | Common use |
|---|---|---|
| `p-6` | 24px | Card padding |
| `gap-5` | 20px | Grid gaps between cards |
| `py-3` | 12px | Input field vertical |
| `py-3.5` | 14px | Submit button vertical |
| `rounded-2xl` | 16px | Cards |
| `rounded-xl` | 12px | Inputs, inner elements |
| `rounded-lg` | 8px | Small icons, tags |

---

## Card Design Pattern

All dashboard cards share a rigid layout contract:

```
┌─────────────────────────────────────────────┐  ← rounded-2xl border
│  CardHeader: label (10px caps) + icon badge  │  ← p-6 pb-3
│  CardContent: large value + progress bar     │  ← px-6 pb-4 pt-1
│                   flex-1 (grows to fill)     │
├─────────────────────────────────────────────┤  ← border-t border-white/[0.04]
│  Footer row: left label + right badge        │  ← px-6 pb-5 pt-2 mt-auto
└─────────────────────────────────────────────┘
```

**Critical rules:**
- Card root: `flex flex-col min-h-[168px] overflow-hidden`
- Content area wraps in `<div className="flex-1">` to allow footer pinning
- Footer: always `mt-auto` — never floats over content

### Card Icon Badges

```tsx
// PULSE mode
"bg-orange-500/10 border-orange-500/20 text-orange-400"  // streak
"bg-blue-500/10 border-blue-500/20 text-blue-400"        // progress
"bg-amber-500/10 border-amber-500/20 text-amber-400"     // XP
"bg-emerald-500/10 border-emerald-500/20 text-emerald-400" // heatmap

// CLASSIC mode (all the same)
"bg-white/5 border-white/10 text-white/50"
```

### Card Hover States

```css
/* PULSE */
border: rgba(255,255,255,0.05) → rgba(255,255,255,0.10) on hover

/* CLASSIC */  
border: rgba(255,255,255,0.06) → rgba(255,255,255,0.12) on hover
```

---

## Form Design (Auth)

### Layout: 2-column split
- **Left** (desktop only): Large headline + brand tagline + quote card
- **Right**: Scrollable form panel — `overflow-y-auto`, `py-10`

### Form card container

```css
background: rgba(15, 23, 42, 0.90); /* #0F172A/90 */
border-radius: 28px;
padding: 40px;
backdrop-filter: blur(24px);
```

### Input fields

```css
background: rgba(15, 23, 42, 0.60);
border: 1px solid rgba(100, 116, 139, 0.80); /* slate-700/80 */
border-radius: 12px;
padding: 12px 16px 12px 40px; /* left icon offset */

/* Focus */
border-color: #6366f1; /* indigo-500 */
ring: 2px rgba(99, 102, 241, 0.20);
```

### Form section groups

Forms use labeled sections separated by `10px uppercase tracking-[0.15em]` section headers.
Section spacing: `mb-5` between groups.

### Submit button

```css
background: linear-gradient(to right, #4f46e5, #7c3aed); /* indigo-600 → violet-600 */
border-radius: 12px;
padding: 14px 24px;
font-weight: 600;
box-shadow: 0 10px 25px rgba(99,102,241,0.25);

/* Hover */
background: linear-gradient(to right, #6366f1, #8b5cf6);
box-shadow: 0 10px 30px rgba(99,102,241,0.30);
```

### Password strength bar

4 horizontal segments. Colors per score:
- 1 bar = red-500
- 2 bars = amber-400
- 3 bars = blue-400
- 4 bars = emerald-400

### Validation feedback

- Inline green checkmark (`CheckCircle2`, `text-emerald-400`) when valid
- Red border + red helper text for mismatched/invalid
- Top error banner: `bg-red-500/10 border-red-500/30 text-red-400`

---

## Navigation

### Sidebar

```
width: 220px (XL: 240px)
background: PULSE #080c18 | CLASSIC #0d0d0d
border-right: rgba(255,255,255,0.04)
```

Active nav item:
- PULSE: `bg-indigo-500/12 border-indigo-500/20 text-white`
- CLASSIC: `bg-white/8 border-white/[0.08] text-white`

### Topbar

```
height: 56px (h-14)
background: rgba(8,12,24,0.90) with backdrop-blur-xl
border-bottom: rgba(255,255,255,0.04)
position: sticky top-0 z-40
```

---

## Animation Conventions

| Effect | Value |
|---|---|
| All transitions | `duration-300 ease` (default) |
| Progress bars | `duration-700 ease-out` |
| Mode switches | `duration-300` |
| Hover scale | `active:scale-[0.99]` on list items |
| Icon hover | `group-hover:translate-x-0.5` on arrows |
| Heatmap cell hover | `hover:scale-125 hover:z-10` |

---

## Glassmorphism / Backdrop Blur

Used on:
- Auth form card: `backdrop-blur-xl`
- Topbar: `backdrop-blur-xl`
- Dropdown menus: `backdrop-blur-xl`
- Quote card on login: `backdrop-blur-sm`

---

## Scrollbar

```css
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.07); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.13); }
```

---

## Do / Don't

### ✅ Do
- Use `text-white/35` for labels, never plain gray
- Always pin card footers with `mt-auto`
- Use `overflow-hidden` on `Card` root, `overflow-y-auto` on scrollable list containers only
- Use section headers in forms to group related fields
- Animate all state changes (progress bars, completion toggles)

### ❌ Don't
- Don't use pure `white`, `black`, `red`, `blue` — use opacity variants or curated palette
- Don't use `justify-between` on `flex-col` cards — use `flex-1` + `mt-auto` instead
- Don't set fixed heights on cards — use `min-h-[168px]` + `flex-col` instead
- Don't mix PULSE and CLASSIC tokens — always gate on `isClassic` boolean
