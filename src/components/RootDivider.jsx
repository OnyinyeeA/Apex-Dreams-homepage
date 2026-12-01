// A thin branching line, echoing the root/tree emblem on the RootMax
// label. Used as the site's one recurring structural device between
// sections, instead of a plain horizontal rule.
export default function RootDivider({ className = '' }) {
  return (
    <svg
      className={`root-divider ${className}`}
      viewBox="0 0 240 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 24 H84" stroke="#2748a8" strokeWidth="1" />
      <path d="M84 24 H156" stroke="#3b66e0" strokeWidth="1.25" />
      <path d="M156 24 H240" stroke="#2748a8" strokeWidth="1" />
      <path d="M104 24 L118 10" stroke="#3b66e0" strokeWidth="1" />
      <path d="M104 24 L118 38" stroke="#3b66e0" strokeWidth="1" />
      <path d="M136 24 L122 10" stroke="#3b66e0" strokeWidth="1" />
      <path d="M136 24 L122 38" stroke="#3b66e0" strokeWidth="1" />
      <circle cx="120" cy="24" r="3.5" fill="#3b66e0" />
    </svg>
  )
}