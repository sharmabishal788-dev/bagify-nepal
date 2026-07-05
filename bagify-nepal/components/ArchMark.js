export default function ArchMark({ className = "", animate = true }) {
  return (
    <svg
      viewBox="0 0 84 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 24 C2 8, 20 2, 42 2 C64 2, 82 8, 82 24"
        stroke="#C9A227"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={animate ? "220" : "0"}
        className={animate ? "animate-arch" : ""}
      />
    </svg>
  );
}
