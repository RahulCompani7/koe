const PATHS: Record<string, React.ReactNode> = {
  night: (
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
  ),
  rooms: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V8l7-4 7 4v13" />
      <path d="M10 21v-5h4v5" />
    </>
  ),
  cost: (
    <>
      <path d="M6 4h12" />
      <path d="M6 9h12" />
      <path d="M15 4a4.5 4.5 0 0 1 0 9H8l7 7" />
    </>
  ),
  calc: (
    <>
      <path d="M4 7h10M18 7h2" />
      <path d="M4 12h4M12 12h8" />
      <path d="M4 17h12M20 17h0" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="17" r="2" />
    </>
  ),
  how: (
    <>
      <path d="M8 5h11M8 12h11M8 19h11" />
      <circle cx="4" cy="5" r="1.4" />
      <circle cx="4" cy="12" r="1.4" />
      <circle cx="4" cy="19" r="1.4" />
    </>
  ),
  trust: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-2.5Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  why: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5" />
      <path d="M9.5 12.5h5M9.5 16h3" />
    </>
  ),
  built: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13.5 6-3 12" />
    </>
  ),
  cta: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
};

export default function NavIcon({ name }: { name: string }) {
  return (
    <span className="koe-icon" aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {PATHS[name]}
      </svg>
    </span>
  );
}
