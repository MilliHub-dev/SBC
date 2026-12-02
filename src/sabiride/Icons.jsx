/* Copied from sabiride/src/components/Icons.jsx (Sabi Ride design). Keep in sync with that file. */
/* Inline SVG icons, lifted from the original page. */

const stroke = (w = 2) => ({ fill: 'none', stroke: 'currentColor', strokeWidth: w });

export const CarIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 1 1.7V17a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4.3A2 2 0 0 1 5 11zm2.2 0h9.6l-1.1-3.4a.5.5 0 0 0-.5-.3H8.8a.5.5 0 0 0-.5.3L7.2 11zM7 14.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
  </svg>
);

export const CarSimpleIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 1 1.7V17a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4.3A2 2 0 0 1 5 11z" />
  </svg>
);

export const AppleIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4 1-1.4 1.3-2.7 1.4-2.8-.1 0-2.7-1-2.7-4.2zM13.9 5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
  </svg>
);

export const PlayIcon = (p) => (
  <svg viewBox="0 0 24 24" {...p}>
    <path fill="#34D399" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.7-.6-1.2V3.5c0-.5.2-1 .6-1.2z" />
    <path fill="#60A5FA" d="m16.7 8.7-3.3 3.3-9.8-9.7c.2-.1.5-.2.8-.2.3 0 .5.1.8.2l11.5 6.4z" />
    <path fill="#F87171" d="m16.7 15.3-11.5 6.4c-.3.2-.5.2-.8.2-.3 0-.6-.1-.8-.2l9.8-9.7 3.3 3.3z" />
    <path fill="#FBBF24" d="M20.4 12c0 .6-.3 1.1-.8 1.4l-2.9 1.9-3.3-3.3 3.3-3.3 2.9 1.9c.5.3.8.8.8 1.4z" />
  </svg>
);

export const ShieldIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const VideoIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg>
);
export const NairaIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><circle cx="12" cy="12" r="9" /><path d="M9 9h6M9 12h6M12 9v8" /></svg>
);
export const PinIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const StarIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7L12 3z" /></svg>
);
export const TrendIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>
);
export const ClockIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const CardIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} {...p}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h4" /></svg>
);
export const BoxIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M21 8 12 3 3 8v8l9 5 9-5V8z" /><path d="m3 8 9 5 9-5M12 13v8" /></svg>
);
export const UsersIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16.5 14.2c2.9.3 5 2.4 5 5.3" /></svg>
);
export const SplitIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" {...p}><path d="M4 6c5 0 6 6 10 6h6M4 18c5 0 6-6 10-6" /><circle cx="20" cy="12" r="1.5" fill="currentColor" /></svg>
);
export const BagIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
);
export const BowlIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" {...p}><path d="M3 12h18a9 9 0 0 1-18 0z" /><path d="M8 8c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5M16 8c0-1.5 1-2 1-3.5" /></svg>
);
export const WalletIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7z" /><path d="M4 7l11-3v3" /><circle cx="16" cy="13.5" r="1.3" fill="currentColor" /></svg>
);
export const ArrowIcon = ({ w = 2.2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const CheckIcon = ({ w = 2.4, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const MailIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>
);
export const PhoneIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M5 3h3.5l1.7 4.5-2.2 1.4a11 11 0 0 0 7.1 7.1l1.4-2.2L21 15.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
);
export const MenuIcon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}><path d="M4 8h16M4 16h16" /></svg>
);
export const CloseIcon = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);

export const SocialIcon = ({ name }) => {
  switch (name) {
    case 'facebook':
      return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" /></svg>;
    case 'linkedin':
      return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4 6h4v1.7c.6-1 2-2 4-2 4 0 4 2.7 4 6V21h-4v-5.5c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H10z" /></svg>;
    case 'instagram':
      return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>;
    case 'x':
      return <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" /></svg>;
    default:
      return null;
  }
};

export const BoltIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" /></svg>
);
export const PlugIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v5" /></svg>
);
export const WrenchIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5z" /></svg>
);
export const ChartIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
);
export const SparkIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" /></svg>
);
export const ChatIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinejoin="round" {...p}><path d="M4 5h16v11H9l-5 4V5z" /><path d="M8 9.5h8M8 12.5h5" /></svg>
);
export const RouteIcon = ({ w = 2, ...p }) => (
  <svg viewBox="0 0 24 24" {...stroke(w)} strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7" /></svg>
);
