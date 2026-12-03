/** Inline SVG icons. All decorative by default (aria-hidden). */
const svg = (body, { size = 24, cls = '', viewBox = '0 0 24 24', stroke = true } = {}) =>
  `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="${viewBox}" aria-hidden="true" focusable="false"${
    stroke ? ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"' : ' fill="currentColor"'
  }>${body}</svg>`;

export const icons = {
  arrowRight: (o) => svg('<path d="M5 12h14M13 6l6 6-6 6"/>', o),
  chevronDown: (o) => svg('<path d="M6 9l6 6 6-6"/>', o),
  menu: (o) => svg('<path d="M4 7h16M4 12h16M4 17h16"/>', o),
  close: (o) => svg('<path d="M6 6l12 12M18 6L6 18"/>', o),
  phone: (o) => svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>', o),
  mail: (o) => svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', o),
  pin: (o) => svg('<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', o),
  clock: (o) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', o),
  facebook: (o) =>
    svg('<path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8a0 0 0 010 0z"/>', o),
  check: (o) => svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', o),
  alert: (o) => svg('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>', o),
  plus: (o) => svg('<path d="M12 5v14M5 12h14"/>', o),
  expand: (o) => svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', o),
  // service icons
  tree: (o) =>
    svg('<path d="M12 2l5 7h-2.5l4 5.5h-3L20 19H4l4.5-4.5h-3l4-5.5H7z"/><path d="M12 19v3"/>', { ...o, stroke: false }),
  shears: (o) =>
    svg('<circle cx="6" cy="18" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M7.8 16.2L19 3M16.2 16.2L5 3"/>', o),
  stump: (o) =>
    svg(
      '<path d="M5 9.5c0-1.4 3.1-2.5 7-2.5s7 1.1 7 2.5-3.1 2.5-7 2.5-7-1.1-7-2.5z"/><path d="M5 9.5V17c0 .6-.8 1.6-2 2.3M19 9.5V17c0 .6.8 1.6 2 2.3M8.5 18.8L8 21M15.5 18.8L16 21M12 19v2.5"/><path d="M9.5 9.5c0-.6 1.1-1 2.5-1s2.5.4 2.5 1-1.1 1-2.5 1-2.5-.4-2.5-1z"/><path d="M12 3v2.5M9 4l.8 1.8M15 4l-.8 1.8"/>',
      o
    ),
  branch: (o) =>
    svg('<path d="M3 20c5-2 9-6 11-12M9 15c2.5 0 5 .5 7 2M12 10.5c-.5-2.5 0-5 1.5-7"/><path d="M17 17.5c1.6-.3 2.8.6 3.5 2-1.6.4-2.9-.3-3.5-2zM13.5 3.5c1.5.6 2 2 1.6 3.5-1.4-.5-2-1.9-1.6-3.5z"/>', o),
  // benefit icons (outlined)
  shield: (o) =>
    svg('<path d="M12 3l7.5 3v5.5c0 4.7-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.8-7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>', o),
  leaf: (o) =>
    svg('<path d="M20 4c-9 0-15 4.5-15 11 0 2.3 1 4 2.5 5 6.5 0 12.5-5 12.5-16z"/><path d="M4 21c3-5 7-9 12-12"/>', o),
  handshake: (o) =>
    svg(
      '<path d="M2.5 11l3.5-4 4 1.5L13 6l4 1 4.5 4"/><path d="M2.5 11l2 2M21.5 11l-2.3 2.4"/><path d="M6.5 15l2.3 2.3a1.4 1.4 0 002-2L8.5 13M8.8 17.3l1.2 1.2a1.4 1.4 0 002-2M10 18.5l.8.8a1.4 1.4 0 002-2l-1-1M12.8 17.3a1.4 1.4 0 002-2l-3.8-3.8L13 9.5l6.2 3.9a1.4 1.4 0 01-2 2l-2.4-1.6"/>',
      o
    ),
  chat: (o) => svg('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>', o),
  medal: (o) => svg('<circle cx="12" cy="14" r="6"/><path d="M8.5 3h7l-2 5.5h-3zM12 11.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>', o),
  home: (o) => svg('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>', o),
  chainsaw: (o) =>
    svg(
      '<g transform="rotate(-18 12 12)"><path d="M10 10h10.2a2.4 2.4 0 010 4.8H10z"/><path d="M12 10l.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2M12 14.8l.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2"/><path d="M10 8.4H5.4A2.4 2.4 0 003 10.8v3.6a2.4 2.4 0 002.4 2.4H10z"/><path d="M4.6 8.4V7a3 3 0 013-3h1.3A1.3 1.3 0 0110.2 5.3v3.1"/><circle cx="6.4" cy="12.6" r="1.1"/></g>',
      o
    ),
  grinder: (o) =>
    svg('<circle cx="9" cy="14" r="5"/><circle cx="9" cy="14" r="1.6"/><path d="M9 9V7.5M13.2 11.5l1.3-.8M14 14h1.5M4 14H2.5M5 10.5l-1.2-.9"/><path d="M13 9l5-4 3 1.5-4 6"/><path d="M15.5 18.5l1.5 1M17.5 16.5l2 .3M16.6 20.6l.6 1.4"/>', o),
  sprout: (o) => svg('<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-3.6 2.6-6 6.5-6 0 3.7-2.7 6-6.5 6z"/><path d="M7 21h10"/>', o),
};

/** Three evergreen silhouettes used in the temporary wordmark. */
export const logoTrees = (cls = '') =>
  `<svg class="logo__trees ${cls}" viewBox="0 0 64 44" width="64" height="44" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M14 14l6.5 9h-3l5 7h-3.3l5.3 7.5H4.5L9.8 30H6.5l5-7h-3z" opacity=".88"/>
    <path fill="currentColor" d="M32 2l8 11h-3.6l6 8.4h-4l6.6 9.4H35.2V40h-6.4v-9.2H19l6.6-9.4h-4l6-8.4H24z"/>
    <path fill="currentColor" d="M50 14l-6.5 9h3l-5 7h3.3l-5.3 7.5h21l-5.3-7.5h3.3l-5-7h3z" opacity=".88"/>
  </svg>`;

/** Decorative row of evergreen silhouettes (for dark sections). */
export const evergreenRow = (cls = '') => {
  const trees = [
    [0, 64, 26], [22, 88, 34], [50, 70, 28], [72, 100, 38], [104, 76, 30], [128, 58, 24],
  ];
  const paths = trees
    .map(([x, h, w]) => {
      const t = 120 - h;
      const m = x + w / 2;
      return `<path d="M${m} ${t}L${x + w * 0.82} ${t + h * 0.38}H${x + w * 0.66}L${x + w} ${t + h * 0.72}H${x + w * 0.74}L${x + w * 1.08} ${120}H${x - w * 0.08}L${x + w * 0.26} ${t + h * 0.72}H${x}L${x + w * 0.34} ${t + h * 0.38}H${x + w * 0.18}Z"/>`;
    })
    .join('');
  return `<svg class="evergreens ${cls}" viewBox="-4 0 168 120" preserveAspectRatio="xMinYMax meet" aria-hidden="true" focusable="false"><g fill="currentColor">${paths}</g></svg>`;
};
