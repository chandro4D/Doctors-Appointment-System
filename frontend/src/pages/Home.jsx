import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/*
  Optional real photos: put your image files in /public/images and set the
  paths below (for example "/images/home-hero.jpg"). When left empty, the
  built-in illustrations are shown instead.
*/
const HERO_IMAGE = "";
const APP_IMAGE = "";
const TIPS_IMAGE = "";

/* ---------- Styles: fonts and animations ---------- */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.home-page { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
.home-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-optical-sizing: auto; }

/* Hero: headline lines rise into place, the rest fades up */
.home-line { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.home-line > span { display: block; animation: home-rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.home-fade { animation: home-fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }

/* Scroll reveal */
.home-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1); transition-delay: var(--d, 0ms); }
.home-reveal.is-visible { opacity: 1; transform: none; }

/* Floating cards, orbit ring, heartbeat line, live dot */
.home-float { animation: home-float 6s ease-in-out infinite alternate; animation-delay: var(--fd, 0s); }
.home-spin { animation: home-spin 60s linear infinite; }
.home-ping { animation: home-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
.home-ecg { stroke-dasharray: 1; stroke-dashoffset: 1; animation: home-ecg 4.5s ease-in-out infinite; }

/* Step connectors draw themselves when they scroll into view */
.home-connector { transform: scaleY(0); transform-origin: top; transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1); transition-delay: var(--d, 0ms); }
.is-visible .home-connector { transform: scaleY(1); }

@keyframes home-rise { from { transform: translateY(105%); } to { transform: translateY(0); } }
@keyframes home-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes home-float { from { transform: translateY(0); } to { transform: translateY(-10px); } }
@keyframes home-spin { to { transform: rotate(360deg); } }
@keyframes home-ping { 75%, 100% { transform: scale(2.2); opacity: 0; } }
@keyframes home-ecg {
  0% { stroke-dashoffset: 1; opacity: 1; }
  55% { stroke-dashoffset: 0; opacity: 1; }
  85% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .home-line > span, .home-fade, .home-float, .home-spin, .home-ping { animation: none !important; }
  .home-ecg { animation: none !important; stroke-dashoffset: 0; }
  .home-reveal { opacity: 1; transform: none; transition: none; }
  .home-connector { transform: none; transition: none; }
}
`;

/* ---------- Shared helpers ---------- */

const Icon = ({ children, className = "h-6 w-6" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const focusRingOnBlue =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700";

// Fades and slides an element in the first time it scrolls into view
const Reveal = ({ as: Tag = "div", delay = 0, className = "", children }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ "--d": `${delay}ms` }}
      className={`home-reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};

// Decorative heartbeat line that draws itself in a loop
const EcgLine = ({ className = "" }) => (
  <svg
    viewBox="0 0 600 120"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <path
      className="home-ecg"
      pathLength="1"
      d="M0 60 H170 L195 60 L215 18 L245 104 L270 34 L285 60 H600"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- Illustrations ---------- */

const DoctorIllustration = () => (
  <svg
    viewBox="0 0 400 400"
    className="h-full w-full"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
  >
    <circle cx="200" cy="215" r="150" fill="#fff" opacity="0.1" />

    {/* Sparkles */}
    <g stroke="#fff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round">
      <path d="M70 96 v22 M59 107 h22" />
      <path d="M330 150 v18 M321 159 h18" />
      <path d="M96 246 v14 M89 253 h14" />
    </g>

    {/* Hair (back) */}
    <path
      transform="translate(0 26)"
      d="M140 205 C128 128 168 98 205 98 C246 98 276 132 262 208 C262 250 272 290 288 322 L122 322 C138 290 142 250 140 205 Z"
      fill="#1F2937"
    />

    {/* Coat and scrubs */}
    <path
      d="M45 400 C45 336 95 302 200 302 C305 302 355 336 355 400 Z"
      fill="#fff"
    />
    <path d="M168 304 L200 364 L232 304 Z" fill="#5EEAD4" />
    <path
      d="M168 304 C130 318 112 352 108 400 H150 L190 368 Z"
      fill="#EEF2F7"
    />
    <path
      d="M232 304 C270 318 288 352 292 400 H250 L210 368 Z"
      fill="#EEF2F7"
    />

    {/* Neck */}
    <path d="M182 256 H218 V306 C218 318 182 318 182 306 Z" fill="#C98F63" />

    {/* Face */}
    <g transform="translate(0 26)">
      <ellipse cx="200" cy="192" rx="40" ry="48" fill="#DBA57A" />
      <path
        d="M157 192 C148 132 184 116 205 116 C240 116 258 146 243 194 C238 170 226 152 205 152 C180 152 165 166 157 192 Z"
        fill="#1F2937"
      />
      <circle cx="186" cy="196" r="2.8" fill="#3B2A20" />
      <circle cx="214" cy="196" r="2.8" fill="#3B2A20" />
      <path
        d="M189 217 Q200 227 211 217"
        fill="none"
        stroke="#8B4A3A"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>

    {/* Stethoscope */}
    <path
      d="M170 308 C154 362 186 394 226 380"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M230 308 C244 338 240 358 232 368"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle cx="170" cy="306" r="5" fill="#64748B" />
    <circle cx="230" cy="306" r="5" fill="#64748B" />
    <circle
      cx="228"
      cy="382"
      r="13"
      fill="#94A3B8"
      stroke="#334155"
      strokeWidth="4"
    />
    <circle cx="228" cy="382" r="5" fill="#E2E8F0" />

    {/* Badge */}
    <rect x="268" y="352" width="28" height="28" rx="8" fill="#2563EB" />
    <path
      d="M282 358 v16 M274 366 h16"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

const PhoneIllustration = () => (
  <svg viewBox="0 0 320 400" className="h-full w-full" aria-hidden="true">
    <circle cx="270" cy="60" r="70" fill="#BFDBFE" />
    <circle cx="40" cy="350" r="60" fill="#BFDBFE" />

    {/* Phone */}
    <rect x="70" y="20" width="180" height="360" rx="30" fill="#1E3A8A" />
    <rect x="78" y="28" width="164" height="344" rx="24" fill="#fff" />
    <path
      d="M78 52 a24 24 0 0 1 24 -24 H218 a24 24 0 0 1 24 24 V108 H78 Z"
      fill="#2563EB"
    />
    <rect x="130" y="34" width="60" height="7" rx="3.5" fill="#1E3A8A" />
    <text x="94" y="68" fontSize="14" fontWeight="700" fill="#fff">
      Find a doctor
    </text>

    {/* Search */}
    <rect x="94" y="78" width="132" height="22" rx="11" fill="#fff" />
    <circle
      cx="108"
      cy="89"
      r="4.5"
      fill="none"
      stroke="#94A3B8"
      strokeWidth="1.6"
    />
    <path
      d="m111.5 92.5 3.5 3.5"
      stroke="#94A3B8"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <text x="122" y="93" fontSize="10" fill="#64748B">
      Cardiology
    </text>

    {/* Doctor rows */}
    <rect x="92" y="120" width="136" height="56" rx="14" fill="#F1F5F9" />
    <circle cx="118" cy="148" r="16" fill="#BFDBFE" />
    <circle cx="118" cy="143" r="5" fill="#fff" />
    <path d="M108 158 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="136"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="152" width="40" height="6" rx="3" fill="#94A3B8" />
    <rect x="204" y="138" width="16" height="20" rx="8" fill="#2563EB" />

    <rect
      x="92"
      y="188"
      width="136"
      height="56"
      rx="14"
      fill="#EFF6FF"
      stroke="#2563EB"
      strokeWidth="2"
    />
    <circle cx="118" cy="216" r="16" fill="#FDE68A" />
    <circle cx="118" cy="211" r="5" fill="#fff" />
    <path d="M108 226 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="204"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="220" width="40" height="6" rx="3" fill="#94A3B8" />
    <circle cx="212" cy="216" r="10" fill="#10B981" />
    <path
      d="m207.5 216 3 3 5 -6"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <rect x="92" y="256" width="136" height="56" rx="14" fill="#F1F5F9" />
    <circle cx="118" cy="284" r="16" fill="#FBCFE8" />
    <circle cx="118" cy="279" r="5" fill="#fff" />
    <path d="M108 294 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="272"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="288" width="40" height="6" rx="3" fill="#94A3B8" />
    <rect x="204" y="274" width="16" height="20" rx="8" fill="#2563EB" />

    {/* Book button */}
    <rect x="94" y="324" width="132" height="34" rx="17" fill="#2563EB" />
    <text
      x="160"
      y="345"
      textAnchor="middle"
      fontSize="12"
      fontWeight="700"
      fill="#fff"
    >
      Book appointment
    </text>

    {/* Floating chips */}
    <g transform="translate(196 118)">
      <rect
        width="112"
        height="40"
        rx="20"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <circle cx="22" cy="20" r="12" fill="#D1FAE5" />
      <path
        d="m16.5 20 4 4 6.5 -8"
        fill="none"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="70"
        y="25"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#1E3A8A"
      >
        Booked
      </text>
    </g>

    <g transform="translate(2 262)">
      <rect
        width="96"
        height="40"
        rx="20"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <circle cx="21" cy="20" r="12" fill="#DBEAFE" />
      <path
        d="M21 14 v6 l4 2.5"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="64"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#1E3A8A"
      >
        10:00 AM
      </text>
    </g>
  </svg>
);

const ClipboardIllustration = () => (
  <svg viewBox="0 0 400 360" className="h-full w-full" aria-hidden="true">
    <circle cx="340" cy="60" r="70" fill="#DBEAFE" />
    <circle cx="50" cy="320" r="60" fill="#DBEAFE" />

    {/* Report card */}
    <g transform="rotate(-8 80 170)">
      <rect
        x="42"
        y="118"
        width="86"
        height="106"
        rx="14"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <rect x="56" y="138" width="44" height="7" rx="3.5" fill="#94A3B8" />
      <rect x="56" y="156" width="58" height="6" rx="3" fill="#CBD5E1" />
      <rect x="56" y="171" width="52" height="6" rx="3" fill="#CBD5E1" />
      <rect x="56" y="186" width="36" height="6" rx="3" fill="#CBD5E1" />
    </g>

    {/* Clipboard */}
    <rect x="120" y="54" width="180" height="280" rx="22" fill="#BFDBFE" />
    <rect x="120" y="40" width="180" height="280" rx="22" fill="#fff" />
    <rect x="170" y="24" width="80" height="34" rx="12" fill="#1E3A8A" />
    <circle cx="210" cy="41" r="5" fill="#fff" />

    {[
      { y: 100, w1: 94, w2: 62, done: true },
      { y: 156, w1: 80, w2: 70, done: true },
      { y: 212, w1: 90, w2: 54, done: true },
      { y: 268, w1: 72, w2: 48, done: false },
    ].map((row) => (
      <g key={row.y}>
        {row.done ? (
          <>
            <circle cx="156" cy={row.y} r="13" fill="#10B981" />
            <path
              d={`m149.5 ${row.y} 5 5 8 -10`}
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <circle
            cx="156"
            cy={row.y}
            r="13"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="3"
          />
        )}
        <rect
          x="182"
          y={row.y - 8}
          width={row.w1}
          height="9"
          rx="4.5"
          fill="#CBD5E1"
        />
        <rect
          x="182"
          y={row.y + 8}
          width={row.w2}
          height="7"
          rx="3.5"
          fill="#E2E8F0"
        />
      </g>
    ))}

    {/* Plus badge */}
    <circle cx="300" cy="290" r="36" fill="#2563EB" />
    <path
      d="M300 274 v32 M284 290 h32"
      stroke="#fff"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

/* ---------- Content ---------- */

const highlights = [
  "Live appointment slots",
  "Search by specialty",
  "Manage bookings online",
];

const previewSlots = [
  { time: "09:00 AM", state: "open" },
  { time: "09:30 AM", state: "booked" },
  { time: "10:00 AM", state: "selected" },
];

const slotStyles = {
  open: "border border-slate-200 text-slate-700",
  booked: "bg-slate-100 text-slate-400 line-through",
  selected: "bg-blue-600 text-white shadow-sm",
};

const specializations = [
  {
    name: "Cardiology",
    focus: "Heart and circulation",
    tile: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    icon: (
      <Icon>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </Icon>
    ),
  },
  {
    name: "Neurology",
    focus: "Brain, nerves and spine",
    tile: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    icon: (
      <Icon>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </Icon>
    ),
  },
  {
    name: "Dermatology",
    focus: "Skin, hair and nails",
    tile: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    icon: (
      <Icon>
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </Icon>
    ),
  },
  {
    name: "Medicine",
    focus: "General and internal medicine",
    tile: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    icon: (
      <Icon>
        <path d="M11 2v2" />
        <path d="M5 2v2" />
        <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
        <path d="M8 15a6 6 0 0 0 12 0v-3" />
        <circle cx="20" cy="10" r="2" />
      </Icon>
    ),
  },
  {
    name: "Orthopedics",
    focus: "Bones, joints and muscles",
    tile: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
    icon: (
      <Icon>
        <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
      </Icon>
    ),
  },
  {
    name: "Pediatrics",
    focus: "Care for children and teens",
    tile: "bg-pink-50 text-pink-600 group-hover:bg-pink-600 group-hover:text-white",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path d="M9 9h.01" />
        <path d="M15 9h.01" />
      </Icon>
    ),
  },
];

const steps = [
  {
    title: "Find your doctor",
    text: "Browse doctors by specialty and open a profile to see who fits your needs.",
  },
  {
    title: "Choose a time",
    text: "Check the available appointment slots and pick the one that suits your schedule.",
  },
  {
    title: "Confirm your booking",
    text: "Book your consultation and keep track of it any time from My Appointments.",
  },
];

const benefits = [
  {
    title: "Live availability",
    text: "See open slots before you book, so there is no back and forth.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </Icon>
    ),
  },
  {
    title: "Search by specialty",
    text: "Look up doctors by their field and reach the right specialist faster.",
    icon: (
      <Icon>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </Icon>
    ),
  },
  {
    title: "Appointments in one place",
    text: "Review your upcoming visits from your own account.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </Icon>
    ),
  },
  {
    title: "Your own account",
    text: "Sign in to manage your bookings and details from any device.",
    icon: (
      <Icon>
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </Icon>
    ),
  },
];

const tips = [
  {
    title: "Gather your records",
    text: "Bring previous reports, prescriptions or test results that relate to your visit.",
    icon: (
      <Icon>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
      </Icon>
    ),
  },
  {
    title: "Note your symptoms",
    text: "Write down what you feel, when it started and the questions you want to ask.",
    icon: (
      <Icon>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </Icon>
    ),
  },
  {
    title: "Arrive a little early",
    text: "Allow a few minutes to settle in and check in before your appointment time.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </Icon>
    ),
  },
  {
    title: "Keep your booking handy",
    text: "Find your appointment details any time in My Appointments after you log in.",
    icon: (
      <Icon>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
        <path d="m9 16 2 2 4-4" />
      </Icon>
    ),
  },
];

/* ---------- Page ---------- */

const Home = () => {
  return (
    <div className="home-page bg-white text-slate-900">
      <style>{styles}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-700 text-white">
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-white/10"
          aria-hidden="true"
        >
          <EcgLine className="w-full" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-24 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pb-32 lg:pt-24">
          <div className="max-w-2xl">
            <p
              className="home-fade inline-flex items-center gap-2.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-blue-100"
              style={{ "--d": "0ms" }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="home-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </span>
              Welcome to MediCare
            </p>

            <h1 className="home-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
              <span className="home-line">
                <span style={{ "--d": "100ms" }}>Find the Right Doctor</span>
              </span>
              <span className="home-line">
                <span style={{ "--d": "260ms" }}>
                  and Book Your Appointment
                </span>
              </span>
            </h1>

            <p
              className="home-fade mt-6 max-w-xl text-lg leading-relaxed text-blue-100"
              style={{ "--d": "500ms" }}
            >
              Search doctors, check available appointment slots and book your
              consultation easily.
            </p>

            <div
              className="home-fade mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ "--d": "650ms" }}
            >
              <Link
                to="/doctors"
                className={`inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50 ${focusRingOnBlue}`}
              >
                Find Doctors
              </Link>

              <a
                href="#how-it-works"
                className={`inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 ${focusRingOnBlue}`}
              >
                See how it works
              </a>
            </div>

            <ul
              className="home-fade mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100"
              style={{ "--d": "800ms" }}
            >
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-emerald-300">
                    <path d="M20 6 9 17l-5-5" />
                  </Icon>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero image */}
          <div
            className="home-fade relative mx-auto w-full max-w-sm sm:max-w-md"
            style={{ "--d": "300ms" }}
          >
            <div
              className="home-spin pointer-events-none absolute -inset-4 rounded-full border border-dashed border-white/30"
              aria-hidden="true"
            />

            <div
              className="relative overflow-hidden rounded-full bg-blue-500 shadow-2xl"
              style={{ aspectRatio: "1 / 1" }}
            >
              {HERO_IMAGE ? (
                <img
                  src={HERO_IMAGE}
                  alt="A MediCare doctor"
                  className="h-full w-full object-cover"
                />
              ) : (
                <DoctorIllustration />
              )}
            </div>

            {/* Booking preview (decorative) */}
            <div
              className="absolute -bottom-8 -left-2 sm:-left-12"
              aria-hidden="true"
            >
              <div className="home-float pointer-events-none w-60 select-none rounded-2xl bg-white p-4 text-slate-900 shadow-2xl sm:w-64">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Icon className="h-5 w-5">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </Icon>
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">
                      Cardiology consultation
                    </p>
                    <p className="text-xs text-slate-500">Available today</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {previewSlots.map((slot) => (
                    <div
                      key={slot.time}
                      className={`rounded-lg px-1 py-2 text-center text-[11px] font-medium ${slotStyles[slot.state]}`}
                    >
                      {slot.time}
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg bg-blue-600 py-2 text-center text-xs font-semibold text-white">
                  Confirm appointment
                </div>
              </div>
            </div>

            {/* Live slots chip (decorative) */}
            <div
              className="absolute -right-2 top-10 sm:-right-8"
              aria-hidden="true"
            >
              <div
                className="home-float flex items-center gap-2.5 rounded-full bg-white py-2 pl-3 pr-4 text-sm font-semibold text-slate-900 shadow-xl"
                style={{ "--fd": "-3s" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="home-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Live appointment slots
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <svg
          className="absolute inset-x-0 -bottom-px block h-8 w-full text-white sm:h-14"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 56 V28 C240 0 480 0 720 24 C960 48 1200 52 1440 20 V56 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* Specializations */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="home-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Our Specializations
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose the field you need and find a specialist who can help.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specializations.map((item, index) => (
            <Reveal key={item.name} delay={(index % 3) * 120}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${item.tile}`}
                >
                  {item.icon}
                </div>

                <h3 className="home-display mt-5 text-2xl font-semibold">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-slate-500">
                  {item.focus}
                </p>

                <p className="mt-3 leading-relaxed text-slate-600">
                  Consult with experienced {item.name.toLowerCase()}{" "}
                  specialists.
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-16 bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <div
              className="mx-auto max-w-sm overflow-hidden rounded-3xl bg-blue-100 shadow-lg"
              style={APP_IMAGE ? undefined : { aspectRatio: "4 / 5" }}
            >
              {APP_IMAGE ? (
                <img
                  src={APP_IMAGE}
                  alt="Booking an appointment on MediCare"
                  className="h-full w-full object-cover"
                />
              ) : (
                <PhoneIllustration />
              )}
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <h2 className="home-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Book in three steps
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                From searching to confirmation, everything happens in one place.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <ol className="mt-10">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="relative flex gap-5 pb-10 last:pb-0"
                  >
                    {index < steps.length - 1 && (
                      <span
                        className="home-connector absolute bottom-0 left-[21px] top-12 w-0.5 bg-blue-200"
                        style={{ "--d": `${400 + index * 500}ms` }}
                        aria-hidden="true"
                      />
                    )}

                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md ring-8 ring-slate-50">
                      {index + 1}
                    </span>

                    <div>
                      <h3 className="home-display text-2xl font-semibold">
                        {step.title}
                      </h3>
                      <p className="mt-1 leading-relaxed text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why MediCare */}
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <Reveal className="lg:col-span-2">
              <h2 className="home-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Healthcare booking, made simple
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-blue-200">
                MediCare takes the waiting and the phone calls out of arranging
                a consultation, so you can focus on your health.
              </p>

              <Link
                to="/doctors"
                className={`mt-8 inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50 ${focusRingOnBlue}`}
              >
                Browse Doctors
              </Link>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
              {benefits.map((item, index) => (
                <Reveal key={item.title} delay={index * 120}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/10">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                      {item.icon}
                    </div>

                    <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>

                    <p className="mt-2 leading-relaxed text-blue-200">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prepare for your visit */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <h2 className="home-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Get the most from your visit
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                A little preparation helps your doctor understand your needs and
                makes the consultation more useful.
              </p>
            </Reveal>

            <ul className="mt-10 space-y-6">
              {tips.map((tip, index) => (
                <Reveal
                  as="li"
                  key={tip.title}
                  delay={index * 120}
                  className="flex gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    {tip.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold">{tip.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">
                      {tip.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={150}>
            <div
              className="mx-auto max-w-lg overflow-hidden rounded-3xl bg-blue-50 shadow-lg"
              style={TIPS_IMAGE ? undefined : { aspectRatio: "400 / 360" }}
            >
              {TIPS_IMAGE ? (
                <img
                  src={TIPS_IMAGE}
                  alt="Preparing for a doctor’s appointment"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ClipboardIllustration />
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-blue-700 p-8 text-white sm:p-12">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-2 text-emerald-300/25"
              aria-hidden="true"
            >
              <EcgLine className="w-full" />
            </div>

            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="home-display text-2xl font-semibold tracking-tight sm:text-4xl">
                  Ready to book your consultation?
                </h2>
                <p className="mt-3 text-blue-100">
                  Browse our doctors, compare availability and book an
                  appointment in a few clicks.
                </p>
              </div>

              <Link
                to="/doctors"
                className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50 ${focusRingOnBlue}`}
              >
                Find Doctors
              </Link>
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-slate-500">
          MediCare is for scheduled consultations. In an emergency, contact your
          local emergency services right away.
        </p>
      </section>
    </div>
  );
};

export default Home;
