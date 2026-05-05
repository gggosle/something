function IconBase({ children, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-6 w-6 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="square"
      strokeLinejoin="miter"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

export function LayersIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="m12 3 9 4-9 4-9-4 9-4Z" />
      <path d="m3 12 9 4 9-4" />
      <path d="m3 17 9 4 9-4" />
    </IconBase>
  );
}

export function GridIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect height="7" width="7" x="3" y="3" />
      <rect height="7" width="7" x="14" y="3" />
      <rect height="7" width="7" x="3" y="14" />
      <rect height="7" width="7" x="14" y="14" />
    </IconBase>
  );
}

export function CalendarIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 6h16v15H4z" />
      <path d="M4 10h16" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </IconBase>
  );
}

export function SettingsIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="m4.9 4.9 2.1 2.1" />
      <path d="m17 17 2.1 2.1" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="m4.9 19.1 2.1-2.1" />
      <path d="m17 7 2.1-2.1" />
    </IconBase>
  );
}

export function LogoutIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M10 4H4v16h6" />
      <path d="M14 8l4 4-4 4" />
      <path d="M8 12h10" />
    </IconBase>
  );
}

export function MoveIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 2v20" />
      <path d="M8 6l4-4 4 4" />
      <path d="M8 18l4 4 4-4" />
      <path d="M2 12h20" />
      <path d="M6 8l-4 4 4 4" />
      <path d="M18 8l4 4-4 4" />
    </IconBase>
  );
}

export function CloneIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect height="11" width="11" x="8" y="8" />
      <path d="M5 16H4V4h12v1" />
    </IconBase>
  );
}

export function TrashIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M7 7v13h10V7" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </IconBase>
  );
}

