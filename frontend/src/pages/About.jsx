import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const HERO_IMAGE = "";
const MISSION_IMAGE = "";


const styles = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.about-page { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
.about-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-optical-sizing: auto; }

/* Hero: headline lines rise into place, the rest fades up */
.about-line { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; }
.about-line > span { display: block; animation: about-rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.about-fade { animation: about-fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }

/* Scroll reveal */
.reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1); transition-delay: var(--d, 0ms); }
.reveal.is-visible { opacity: 1; transform: none; }

/* Floating cards, heartbeat line, marquee, pulse */
.about-float { animation: about-float 6s ease-in-out infinite alternate; animation-delay: var(--fd, 0s); }
.about-ecg { stroke-dasharray: 1; stroke-dashoffset: 1; animation: about-ecg 4.5s ease-in-out infinite; }
.about-marquee { animation: about-marquee 32s linear infinite; }
.about-marquee-wrap:hover .about-marquee { animation-play-state: paused; }
.about-pulse { transform-box: fill-box; transform-origin: center; animation: about-pulse 2.4s ease-out infinite; }

/* Timeline line draws itself when it scrolls into view */
.tl-line { transform: scaleX(0); transform-origin: left; transition: transform 1.4s cubic-bezier(0.4, 0, 0.2, 1) 0.3s; }
.is-visible .tl-line { transform: scaleX(1); }

@keyframes about-rise { from { transform: translateY(105%); } to { transform: translateY(0); } }
@keyframes about-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes about-float { from { transform: translateY(0); } to { transform: translateY(-10px); } }
@keyframes about-marquee { to { transform: translateX(-50%); } }
@keyframes about-ecg {
  0% { stroke-dashoffset: 1; opacity: 1; }
  55% { stroke-dashoffset: 0; opacity: 1; }
  85% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}
@keyframes about-pulse { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.9); opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .about-line > span, .about-fade, .about-float, .about-marquee, .about-pulse { animation: none !important; }
  .about-ecg { animation: none !important; stroke-dashoffset: 0; }
  .reveal { opacity: 1; transform: none; transition: none; }
  .tl-line { transform: none; transition: none; }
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

const focusRingOnBlue =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-900";

const focusRingOnLight =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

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
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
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
      className="about-ecg"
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
    viewBox="0 0 400 500"
    className="h-full w-full"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
  >
    <circle cx="200" cy="285" r="165" fill="#fff" opacity="0.1" />
    <circle
      cx="200"
      cy="285"
      r="205"
      fill="none"
      stroke="#fff"
      strokeOpacity="0.14"
      strokeWidth="2"
    />

    {/* Heartbeat line */}
    <path
      className="about-ecg"
      pathLength="1"
      d="M-10 128 H120 L138 128 L156 84 L180 170 L198 108 L210 128 H410"
      fill="none"
      stroke="#6EE7B7"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Coat */}
    <path
      d="M55 500 C55 412 112 366 200 366 C288 366 345 412 345 500 Z"
      fill="#FFFFFF"
    />
    <path d="M164 368 L200 432 L236 368 Z" fill="#BFDBFE" />
    <path
      d="M164 368 C128 386 112 430 110 500 H152 L192 436 Z"
      fill="#EEF2F7"
    />
    <path
      d="M236 368 C272 386 288 430 290 500 H248 L208 436 Z"
      fill="#EEF2F7"
    />

    {/* Neck, ears, head */}
    <path d="M181 322 H219 V376 C219 390 181 390 181 376 Z" fill="#B27045" />
    <circle cx="155" cy="296" r="8" fill="#C08052" />
    <circle cx="245" cy="296" r="8" fill="#C08052" />
    <ellipse cx="200" cy="290" rx="44" ry="52" fill="#CE9061" />

    {/* Hair and face */}
    <path
      d="M153 288 C146 232 176 216 203 216 C236 216 256 238 247 288 C240 262 224 254 201 254 C178 254 161 264 153 288 Z"
      fill="#1F2937"
    />
    <circle cx="186" cy="292" r="2.8" fill="#3B2A20" />
    <circle cx="214" cy="292" r="2.8" fill="#3B2A20" />
    <path
      d="M189 315 Q200 325 211 315"
      fill="none"
      stroke="#7A4A2A"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Stethoscope */}
    <path
      d="M170 372 C154 430 186 466 226 448"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M230 372 C244 404 240 428 232 438"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle cx="170" cy="370" r="5" fill="#64748B" />
    <circle cx="230" cy="370" r="5" fill="#64748B" />
    <circle
      cx="228"
      cy="450"
      r="14"
      fill="#94A3B8"
      stroke="#334155"
      strokeWidth="4"
    />
    <circle cx="228" cy="450" r="5" fill="#E2E8F0" />

    {/* Badge */}
    <rect x="266" y="424" width="30" height="30" rx="9" fill="#2563EB" />
    <path
      d="M281 431 v16 M273 439 h16"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

const CalendarIllustration = () => (
  <svg viewBox="0 0 400 360" className="h-full w-full" aria-hidden="true">
    <circle cx="330" cy="60" r="70" fill="#DBEAFE" />
    <circle cx="50" cy="320" r="60" fill="#DBEAFE" />

    {/* Calendar */}
    <rect x="60" y="62" width="280" height="250" rx="24" fill="#BFDBFE" />
    <rect x="60" y="48" width="280" height="250" rx="24" fill="#fff" />
    <path
      d="M60 72 a24 24 0 0 1 24 -24 H316 a24 24 0 0 1 24 24 V104 H60 Z"
      fill="#2563EB"
    />
    <rect x="118" y="34" width="12" height="34" rx="6" fill="#1E3A8A" />
    <rect x="270" y="34" width="12" height="34" rx="6" fill="#1E3A8A" />
    <text
      x="200"
      y="88"
      textAnchor="middle"
      fontSize="20"
      fontWeight="700"
      fill="#fff"
    >
      Your appointment
    </text>

    {/* Days */}
    <g fill="#E2E8F0">
      {[138, 174, 210, 246].map((y) =>
        [92, 128, 164, 200, 236, 272, 308].map((x) => {
          const skip = (x === 200 && y === 174) || (x === 308 && y === 246);
          if (skip) return null;
          const soft =
            (x === 164 && y === 174) ||
            (x === 128 && y === 210) ||
            (x === 236 && y === 246);
          return (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="10"
              fill={soft ? "#BFDBFE" : "#E2E8F0"}
            />
          );
        }),
      )}
    </g>

    {/* Selected day */}
    <circle
      className="about-pulse"
      cx="200"
      cy="174"
      r="17"
      fill="#2563EB"
      opacity="0.4"
    />
    <circle cx="200" cy="174" r="17" fill="#2563EB" />
    <path
      d="m192 174 6 6 11 -12"
      fill="none"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Time chip */}
    <g transform="translate(196 262)">
      <rect
        width="150"
        height="46"
        rx="23"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <circle cx="26" cy="23" r="13" fill="#DBEAFE" />
      <path
        d="M26 16 v7 l5 3"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="96"
        y="29"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="#1E3A8A"
      >
        10:00 AM
      </text>
    </g>

    {/* Heart badge */}
    <g transform="translate(40 250)">
      <circle cx="30" cy="30" r="30" fill="#10B981" />
      <path
        transform="translate(12 12) scale(1.5)"
        d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

/* ---------- Content ---------- */

const specializations = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Medicine",
  "Orthopedics",
  "Pediatrics",
];

const missionPoints = [
  "Search doctors by specialty",
  "See open appointment slots up front",
  "Book and manage everything online",
];

const steps = [
  {
    title: "Search",
    text: "Browse doctors by specialty and find the right match.",
  },
  {
    title: "Compare slots",
    text: "See the open appointment times before you commit.",
  },
  {
    title: "Book",
    text: "Confirm your consultation in a few clicks.",
  },
  {
    title: "Manage",
    text: "Review your bookings any time from My Appointments.",
  },
];

const audiences = [
  {
    title: "Patients",
    text: "Search for doctors, view available slots, book a consultation and keep track of your appointments from your own account.",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    title: "Doctors",
    text: "Present your specialty and availability clearly, so patients can find you and book a time that works for both sides.",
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
    title: "Administrators",
    text: "Oversee doctors and appointments from a dedicated dashboard that has its own separate access.",
    icon: (
      <Icon>
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        <rect x="14" y="12" width="7" height="9" />
        <rect x="3" y="16" width="7" height="5" />
      </Icon>
    ),
  },
];

const principles = [
  {
    title: "Simple by design",
    text: "Booking should take minutes, not phone calls. Every screen is built to be clear and easy to follow.",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </Icon>
    ),
  },
  {
    title: "Clear scheduling",
    text: "Available slots are shown up front, so you can choose a time with confidence.",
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
  {
    title: "Respect for privacy",
    text: "Your details and appointments are tied to your account, and access is separated by role.",
    icon: (
      <Icon>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </Icon>
    ),
  },
  {
    title: "Works on every device",
    text: "A clean, readable interface that adapts to phones, tablets and desktops.",
    icon: (
      <Icon>
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </Icon>
    ),
  },
];

const faqs = [
  {
    q: "How do I book an appointment?",
    a: "Create an account or log in, open the Doctors page, choose a doctor, pick an available slot and confirm your booking.",
  },
  {
    q: "How do I find the right doctor?",
    a: "Browse the Doctors page and look for the specialty you need, such as cardiology, neurology, dermatology, medicine, orthopedics or pediatrics.",
  },
  {
    q: "Where can I see my appointments?",
    a: "After logging in as a patient, open My Appointments from the top menu to review your bookings.",
  },
  {
    q: "Is my information private?",
    a: "Your details and appointments are tied to your account, and patients and administrators have separate access.",
  },
  {
    q: "Who can open the admin dashboard?",
    a: "Only administrator accounts can open the Admin Dashboard. Patients do not have access to it.",
  },
  {
    q: "Can I use MediCare in an emergency?",
    a: "No. MediCare is for scheduled consultations. In an emergency, contact your local emergency services right away.",
  },
];

/* ---------- FAQ item ---------- */

const FaqItem = ({ id, question, answer, open, onToggle }) => (
  <div className="border-b border-slate-200">
    <h3>
      <button
        type="button"
        id={`faq-button-${id}`}
        aria-expanded={open}
        aria-controls={`faq-panel-${id}`}
        onClick={onToggle}
        className={`flex w-full items-center justify-between gap-4 rounded-lg py-5 text-left text-lg font-semibold text-slate-900 transition-colors hover:text-blue-700 ${focusRingOnLight}`}
      >
        <span>{question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            open
              ? "rotate-45 border-blue-600 bg-blue-600 text-white"
              : "border-slate-300 text-blue-600"
          }`}
        >
          <Icon className="h-4 w-4">
            <path d="M12 5v14M5 12h14" />
          </Icon>
        </span>
      </button>
    </h3>

    <div
      id={`faq-panel-${id}`}
      role="region"
      aria-labelledby={`faq-button-${id}`}
      style={{
        display: "grid",
        gridTemplateRows: open ? "1fr" : "0fr",
        visibility: open ? "visible" : "hidden",
        transition: "grid-template-rows 300ms ease, visibility 300ms",
      }}
    >
      <div className="overflow-hidden">
        <p className="pb-5 pr-12 leading-relaxed text-slate-600">{answer}</p>
      </div>
    </div>
  </div>
);

/* ---------- Page ---------- */

const About = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="about-page bg-white text-slate-900">
      <style>{styles}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-blue-900 text-white">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 text-emerald-300/20"
          aria-hidden="true"
        >
          <EcgLine className="w-full" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>

            <h1 className="about-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="about-line">
                <span style={{ "--d": "100ms" }}>Care begins with</span>
              </span>
              <span className="about-line">
                <span style={{ "--d": "260ms" }}>a simple booking.</span>
              </span>
            </h1>

            <p
              className="about-fade mt-6 max-w-xl text-lg leading-relaxed text-blue-100"
              style={{ "--d": "500ms" }}
            >
              MediCare is a doctor appointment system that connects patients
              with the right specialists and makes booking a consultation
              simple, clear and reliable.
            </p>

            <div
              className="about-fade mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ "--d": "650ms" }}
            >
              <Link
                to="/doctors"
                className={`inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-50 ${focusRingOnBlue}`}
              >
                Find Doctors
              </Link>

              <a
                href="#mission"
                className={`inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10 ${focusRingOnBlue}`}
              >
                Our mission
              </a>
            </div>
          </div>

          {/* Hero image */}
          <div
            className="about-fade relative mx-auto w-full max-w-sm sm:max-w-md lg:justify-self-end"
            style={{ "--d": "300ms" }}
          >
            <div
              className="relative overflow-hidden bg-blue-600 shadow-2xl"
              style={{
                aspectRatio: "4 / 5",
                borderRadius: "9999px 9999px 28px 28px",
              }}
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

            <div
              className="absolute -left-3 top-20 sm:-left-10"
              aria-hidden="true"
            >
              <div className="about-float flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-slate-900 shadow-xl">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Icon className="h-5 w-5">
                    <path d="m5 12 5 5L20 7" />
                  </Icon>
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">
                    Appointment confirmed
                  </p>
                  <p className="text-xs text-slate-500">Cardiology, 10:00 AM</p>
                </div>
              </div>
            </div>

            <div
              className="absolute -right-3 bottom-24 sm:-right-10"
              aria-hidden="true"
            >
              <div
                className="about-float flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-slate-900 shadow-xl"
                style={{ "--fd": "-3s" }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <Icon className="h-5 w-5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </Icon>
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight">
                    Open slots today
                  </p>
                  <p className="text-xs text-slate-500">
                    Pick a time that suits you
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialization marquee */}
      <div
        className="about-marquee-wrap overflow-hidden bg-blue-800 py-4 text-blue-100"
        aria-hidden="true"
      >
        <div className="about-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {specializations.map((item) => (
                <li
                  key={item}
                  className="about-display flex items-center gap-8 pr-8 text-xl"
                >
                  <span>{item}</span>
                  <span className="text-emerald-300">+</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Mission */}
      <section
        id="mission"
        className="mx-auto max-w-7xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="mx-auto max-w-lg overflow-hidden rounded-3xl bg-blue-50 shadow-lg">
              {MISSION_IMAGE ? (
                <img
                  src={MISSION_IMAGE}
                  alt="Patients using MediCare"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div style={{ aspectRatio: "400 / 360" }}>
                  <CalendarIllustration />
                </div>
              )}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="about-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Our mission
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="about-display mt-5 text-2xl font-medium leading-snug text-slate-900 sm:text-3xl">
                To remove the friction from arranging a doctor’s visit, so
                people can get the care they need sooner.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Finding a suitable doctor and a free time slot often means phone
                calls, waiting and uncertainty. MediCare brings the whole
                process online: search by specialty, check availability, book
                your appointment and manage it later, all in one place.
              </p>
            </Reveal>

            <ul className="mt-8 space-y-3">
              {missionPoints.map((point, index) => (
                <Reveal
                  as="li"
                  key={point}
                  delay={300 + index * 120}
                  className="flex items-center gap-3 font-medium text-slate-800"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Icon className="h-4 w-4">
                      <path d="m5 12 5 5L20 7" />
                    </Icon>
                  </span>
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How booking works */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="about-display text-3xl font-semibold tracking-tight sm:text-4xl">
              From search to booking in four steps
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Everything happens in one place, without a single phone call.
            </p>
          </Reveal>

          <Reveal className="relative mt-14">
            {/* Horizontal line (tablet and up) */}
            <div
              className="absolute top-[22px] hidden h-0.5 md:block"
              style={{ left: "12.5%", right: "12.5%" }}
              aria-hidden="true"
            >
              <div className="tl-line h-full w-full bg-blue-300" />
            </div>

            <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative flex gap-4 md:block md:text-center"
                >
                  {/* Vertical connector (mobile) */}
                  {index < steps.length - 1 && (
                    <span
                      className="absolute left-[21px] top-12 -bottom-8 w-0.5 bg-blue-200 md:hidden"
                      aria-hidden="true"
                    />
                  )}

                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white shadow-md ring-8 ring-slate-50 md:mx-auto">
                    {index + 1}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold md:mt-5">
                      {step.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Who it's for */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="about-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for everyone in the appointment process
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Each group gets the tools that fit their role.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {audiences.map((item, index) => (
            <Reveal key={item.title} delay={index * 120}>
              <div className="h-full rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  {item.icon}
                </div>

                <h3 className="about-display mt-5 text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="bg-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="about-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What we stand for
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-blue-200">
              These principles guide how MediCare is designed and how it treats
              the people who use it.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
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
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <h2 className="about-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Quick answers about booking and using MediCare.
            </p>
          </Reveal>

          <Reveal
            delay={150}
            className="border-t border-slate-200 lg:col-span-3"
          >
            {faqs.map((item, index) => (
              <FaqItem
                key={item.q}
                id={index}
                question={item.q}
                answer={item.a}
                open={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Medical notice */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal>
          <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
            <Icon className="mt-0.5 h-6 w-6 shrink-0 text-amber-600">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </Icon>

            <div>
              <h2 className="text-lg font-semibold text-amber-900">
                A note on medical care
              </h2>
              <p className="mt-2 leading-relaxed text-amber-800">
                MediCare helps you arrange appointments. It does not provide
                medical advice, diagnosis or emergency care. In an emergency,
                contact your local emergency services right away.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-blue-900 p-8 text-white sm:p-12">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-2 text-emerald-300/25"
              aria-hidden="true"
            >
              <EcgLine className="w-full" />
            </div>

            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h2 className="about-display text-2xl font-semibold tracking-tight sm:text-4xl">
                  Ready to find your doctor?
                </h2>
                <p className="mt-3 text-blue-100">
                  Browse our doctors, check availability and book your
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
      </section>
    </div>
  );
};

export default About;
