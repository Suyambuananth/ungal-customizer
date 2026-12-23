export function BrandLogo({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="UNGAL CUSTOMIZER Logo"
    >
      {/* Outer precision cube / frame */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="#141414"
        stroke="#141414"
        strokeWidth="2.5"
      />
      {/* Isometric fabricated prism */}
      <path
        d="M32 13L49 22.5V41.5L32 51L15 41.5V22.5L32 13Z"
        fill="#BDDA9F"
        stroke="#E9145E"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Inner U-C monogram & laser nozzle cross */}
      <path
        d="M24 26V35C24 38.866 27.582 42 32 42C36.418 42 40 38.866 40 35V26"
        stroke="#141414"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Raspberry Pink precision laser focal dot */}
      <circle cx="32" cy="24" r="3.8" fill="#E9145E" />
    </svg>
  );
}
