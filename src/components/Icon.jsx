const shapes = {
  gear: (
    <>
      <circle cx="12" cy="12" r="3.3" />
      <path d="M12 2.6v3.1M12 18.3v3.1M2.6 12h3.1M18.3 12h3.1M5.3 5.3l2.2 2.2M16.5 16.5l2.2 2.2M18.7 5.3l-2.2 2.2M7.5 16.5l-2.2 2.2" />
    </>
  ),
  plant: (
    <>
      <path d="M2.8 20.4h18.4" />
      <path d="M6 20.4V9.4l6-4.2 6 4.2v11" />
      <path d="M9.6 20.4v-5.2h4.8v5.2" />
      <path d="M6 13.4h12" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4.2" width="18" height="15.6" rx="3" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="M4.2 17.2l4.8-3.8 3.9 2.9 3-2.2 3.9 3.1" />
    </>
  ),
  calc: (
    <>
      <rect x="5" y="2.8" width="14" height="18.4" rx="3" />
      <rect x="8.2" y="6" width="7.6" height="3.6" rx="1.2" />
      <path d="M8.6 14h.02M12 14h.02M15.4 14h.02M8.6 17.4h.02M12 17.4h.02M15.4 17.4h.02" />
    </>
  ),
  users: (
    <>
      <circle cx="9.2" cy="8.8" r="3.2" />
      <path d="M3.4 20c0-3.3 2.6-5.6 5.8-5.6s5.8 2.3 5.8 5.6" />
      <circle cx="17.4" cy="9.4" r="2.4" />
      <path d="M16.2 14.7c2.8.4 4.6 2.4 4.6 5.3" />
    </>
  ),
  phone: (
    <path d="M6.4 3.6h3.1l1.6 4-2.1 1.5a11.4 11.4 0 0 0 5.9 5.9l1.5-2.1 4 1.6v3.1a2.1 2.1 0 0 1-2.3 2.1A17 17 0 0 1 4.3 5.9a2.1 2.1 0 0 1 2.1-2.3z" />
  ),
  login: (
    <>
      <path d="M13.6 3.6h3.6A2.4 2.4 0 0 1 19.6 6v12a2.4 2.4 0 0 1-2.4 2.4h-3.6" />
      <path d="M10 8.2 5.8 12l4.2 3.8M6.2 12h9.4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19" />
    </>
  ),
  bolt: <path d="M13.4 2.4 5.6 13.6h4.8L9.6 21.6l7.8-11.6h-4.8l.8-7.6z" />,
  battery: (
    <>
      <rect x="2.4" y="7" width="16" height="10" rx="2.6" />
      <path d="M21 10.4v3.2M6 12h5.4" />
    </>
  ),
  monitor: (
    <>
      <rect x="2.8" y="4" width="18.4" height="12" rx="2.6" />
      <path d="M9 20.2h6M12 16v4.2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 19 5.4v6c0 4.3-2.9 7.6-7 9.5-4.1-1.9-7-5.2-7-9.5v-6l7-2.6z" />
      <path d="M9 11.9l2.1 2.1 4-4" />
    </>
  ),
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="3" />
      <path d="m3.6 7 8.4 6 8.4-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.4c4.2-4.4 6.4-7.8 6.4-10.6a6.4 6.4 0 1 0-12.8 0c0 2.8 2.2 6.2 6.4 10.6z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 7.2V12l3.4 2" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m4.8 12.4 4.6 4.6L19.2 7.2" />,
  arrow: <path d="M19 12H5M11 6l-6 6 6 6" />,
  moon: <path d="M20.4 14.6A8.6 8.6 0 0 1 9.4 3.6a8.6 8.6 0 1 0 11 11z" />,
  cart: (
    <>
      <path d="M3 4.4h2.3l2.2 10.3a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 1.95-1.55L20.4 8H6.3" />
      <circle cx="9.6" cy="19.6" r="1.6" />
      <circle cx="16.9" cy="19.6" r="1.6" />
    </>
  ),
};

export default function Icon({ name, size = 20, strokeWidth = 1.7, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {shapes[name] ?? shapes.sun}
    </svg>
  );
}
