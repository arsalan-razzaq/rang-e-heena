const ICONS = {
  cart: (
    <>
      <path d="M3 5h2l2.1 10.1a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H7" />
      <circle cx="10" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </>
  ),
  checkout: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </>
  ),
  package: (
    <>
      <path d="M12 3l8 4.4v9.2L12 21 4 16.6V7.4L12 3z" />
      <path d="M12 12 20 7.4" />
      <path d="M12 12 4 7.4" />
      <path d="M12 21v-9" />
    </>
  ),
  truck: (
    <>
      <path d="M3 7h11v8H3z" />
      <path d="M14 10h4l3 3v2h-7z" />
      <circle cx="7.5" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.8-2.7 7.8-7 10-4.3-2.2-7-5.2-7-10V6l7-3z" />
      <path d="M9 12.3 11.3 14.6 15.5 10.4" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  phone: (
    <>
      <path d="M5.5 3.8h3.2l1.4 3.8-1.7 1.8a14.4 14.4 0 0 0 6.2 6.2l1.8-1.7 3.8 1.4v3.2a2 2 0 0 1-2.1 2A17.4 17.4 0 0 1 3.5 5.9a2 2 0 0 1 2-2.1z" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M6 9.5V21h12V9.5" />
      <path d="M10 21v-6h4v6" />
    </>
  ),
  note: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="2" />
      <path d="M8 8.5h8M8 12h8M8 15.5h5" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 16.5z" />
      <path d="M4 8h15" />
      <circle cx="16.8" cy="13" r="1.1" />
    </>
  ),
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <circle cx="5" cy="6" r="1" />
      <circle cx="5" cy="12" r="1" />
      <circle cx="5" cy="18" r="1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5l3 2" />
    </>
  ),
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.4 10.8 14.7 15.8 9.7" />
    </>
  ),
  alertCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5" />
      <circle cx="12" cy="16.3" r="0.8" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m13 7 6 5-6 5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7.8a4 4 0 1 1 8 0V10" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-2.2-1.6-2.2 1.6-2.2-1.6-2.2 1.6-2.2-1.6L6 20.5z" />
      <path d="M9 8h6M9 11.5h6M9 15h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M4 9h16" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.4" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: (
    <>
      <path d="M5 12h14" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V5h6v2" />
      <path d="M7 7l1 12h8l1-12" />
      <path d="M10 11.5v4.5M14 11.5v4.5" />
    </>
  ),
};

export default function UiIcon({ name, className = "" }) {
  const icon = ICONS[name];
  if (!icon) {
    return null;
  }

  return (
    <svg
      className={`ui-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}
