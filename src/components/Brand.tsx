export default function Brand({ right }: { right?: string }) {
  return (
    <header className="topbar">
      <span className="brand">
        <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M6 16h52v11a5 5 0 0 0 0 10v11H6V37a5 5 0 0 0 0-10z" fill="#ffe7a3" />
          <circle cx="32" cy="32" r="10" fill="#ff5c8a" />
          <circle cx="32" cy="32" r="4" fill="#14105c" />
        </svg>
        <span>
          Lotería <b>Guanaca</b>
        </span>
      </span>
      {right && <span className="topbar-meta">{right}</span>}
    </header>
  )
}
