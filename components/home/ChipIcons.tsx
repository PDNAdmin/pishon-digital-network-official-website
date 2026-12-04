/** Bold, filled chip icons (24 grid) shared by the v2 homepage sections. They fill 66–70% of their tile. */
const INK = "var(--color-ink)";
export const IconSite = () => (
  <svg viewBox="0 0 24 24" className="h-[66%] w-[66%]">
    <rect x="2.5" y="4" width="19" height="16" rx="3" fill={INK} />
    <rect x="4.6" y="8.8" width="14.8" height="9.2" rx="1.6" fill="var(--color-paper)" />
    <circle cx="5.7" cy="6.5" r="0.95" fill="var(--color-gold)" />
    <circle cx="8.2" cy="6.5" r="0.95" fill="var(--color-coral)" />
    <circle cx="10.7" cy="6.5" r="0.95" fill="var(--color-green)" />
    <path d="M12.6 10.6 L18.4 13 L15.8 13.8 L14.8 16.6 Z" fill={INK} strokeLinejoin="round" />
  </svg>
);
export const IconPerson = () => (
  <svg viewBox="0 0 24 24" className="h-[66%] w-[66%]">
    <circle cx="12" cy="8.2" r="4.2" fill={INK} />
    <path d="M3.8 21c0-4.7 3.6-7.6 8.2-7.6s8.2 2.9 8.2 7.6z" fill={INK} />
  </svg>
);
export const IconAgent = () => (
  <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]">
    <path d="M4.2 4.2h15.6a2.4 2.4 0 0 1 2.4 2.4v9a2.4 2.4 0 0 1-2.4 2.4H11.4L6.2 21.6V18H4.2a2.4 2.4 0 0 1-2.4-2.4v-9a2.4 2.4 0 0 1 2.4-2.4z" fill="var(--color-gold)" />
    <circle cx="7.8" cy="11.1" r="1.45" fill={INK} />
    <circle cx="12" cy="11.1" r="1.45" fill={INK} />
    <circle cx="16.2" cy="11.1" r="1.45" fill={INK} />
  </svg>
);
export const IconNight = () => (
  <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]">
    <rect x="5.8" y="2" width="12.4" height="20" rx="2.8" fill={INK} />
    <rect x="7.6" y="4.6" width="8.8" height="13.6" rx="1.2" fill="var(--color-paper)" />
    <path d="M13.3 7.2a3.6 3.6 0 1 0 2.4 6.2 2.9 2.9 0 0 1-2.4-6.2z" fill={INK} />
    <circle cx="12" cy="20.2" r="0.8" fill="var(--color-paper)" />
  </svg>
);

