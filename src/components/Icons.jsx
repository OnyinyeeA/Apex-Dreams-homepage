// Small line-art icon set, stroke-based to match the thin gold
// root-line motif used elsewhere on the site.

const base = {
  width: 28,
  height: 28,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconLeaf(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20c8-1 14-6 15-15-9 1-14 7-15 15Z" />
      <path d="M5 19c3-4 6-7 12-13" />
    </svg>
  )
}

export function IconShield(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function IconStar(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6L3.3 9.2l6.1-.6L12 3Z" />
    </svg>
  )
}

export function IconDiamond(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h12l3 6-9 12L3 9l3-6Z" />
      <path d="M3 9h18M9 3l3 6 3-6M8.5 9 12 21l3.5-12" />
    </svg>
  )
}

export function IconBottle(props) {
  return (
    <svg {...base} {...props}>
      <path d="M10 2h4v4l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3V2Z" />
      <path d="M9 13h6" />
    </svg>
  )
}

export function IconUsers(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="8.5" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M3 20c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M14.5 15.2c2.4.3 4 2 4.5 4.8" />
    </svg>
  )
}
