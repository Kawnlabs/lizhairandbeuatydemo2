/** Treatment + info icons. Stroke colour is inherited from CSS. */
export const icons = {
  braids: (
    <>
      <path d="M7 3v18M12 3v18M17 3v18" />
      <path d="M7 7l5 3 5-3M7 12l5 3 5-3M7 17l5 3 5-3" />
    </>
  ),
  cornrows: (
    <>
      <path d="M4 18c2-8 5-12 8-14" />
      <path d="M9 20c2-8 5-12 8-14" />
      <path d="M14 21c1.5-6 3.5-9.5 6-12" />
    </>
  ),
  weave: (
    <>
      <path d="M3 7c4-4 7 4 11 0s6 2 7 1" />
      <path d="M3 13c4-4 7 4 11 0s6 2 7 1" />
      <path d="M3 19c4-4 7 4 11 0s6 2 7 1" />
    </>
  ),
  wig: (
    <>
      <path d="M12 4a7 7 0 0 0-7 7v7c2-2 3-5 3-8 1 2 2 3 4 3s3-1 4-3c0 3 1 6 3 8v-7a7 7 0 0 0-7-7z" />
      <path d="M9 21h6" />
    </>
  ),
  kids: (
    <>
      <path d="M12 20s-7-4.4-7-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7 2.6C19 15.6 12 20 12 20z" />
      <path d="M9 10h.01M15 10h.01" />
    </>
  ),
  beauty: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
      <path d="M18 16l.8 2.2L21 19l-2.2.8L18 22l-.8-2.2L15 19l2.2-.8z" />
    </>
  ),
} as const;

export type IconName = keyof typeof icons;

export const PinIcon = (
  <>
    <path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>
);

export const PhoneIcon = <path d="M4 5c0 8 7 15 15 15l2-4-5-2-2 2c-3-1.5-5.5-4-7-7l2-2-2-5z" />;

export const ClockIcon = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </>
);

export const Arrow = () => <span className="ar">→</span>;
