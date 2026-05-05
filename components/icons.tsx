import * as React from "react";

type IcoProps = {
  d?: string;
  size?: number;
  stroke?: number;
  className?: string;
  children?: React.ReactNode;
  viewBox?: string;
};

export const Ico: React.FC<IcoProps> = ({
  d,
  size = 20,
  stroke = 1.6,
  className = "",
  children,
  viewBox = "0 0 24 24",
}) => (
  <svg
    width={size}
    height={size}
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {d ? <path d={d} /> : children}
  </svg>
);

type IconProps = Omit<IcoProps, "d" | "children" | "viewBox">;

export const IcoPlus = (p: IconProps) => (
  <Ico {...p}>
    <path d="M12 5v14M5 12h14" />
  </Ico>
);
export const IcoSearch = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Ico>
);
export const IcoChat = (p: IconProps) => (
  <Ico {...p}>
    <path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.3A8 8 0 1 1 21 12Z" />
  </Ico>
);
export const IcoFolder = (p: IconProps) => (
  <Ico {...p}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
  </Ico>
);
export const IcoCode = (p: IconProps) => (
  <Ico {...p}>
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </Ico>
);
export const IcoSettings = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </Ico>
);
export const IcoPalette = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="13.5" cy="6.5" r=".8" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".8" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".8" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".8" fill="currentColor" />
    <path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 1.4-3.4 2 2 0 0 1 1.4-3.4H17a5 5 0 0 0 5-5 9 9 0 0 0-10-8.2Z" />
  </Ico>
);
export const IcoChevronDown = (p: IconProps) => (
  <Ico {...p}>
    <path d="m6 9 6 6 6-6" />
  </Ico>
);
export const IcoChevronRight = (p: IconProps) => (
  <Ico {...p}>
    <path d="m9 6 6 6-6 6" />
  </Ico>
);
export const IcoChevronLeft = (p: IconProps) => (
  <Ico {...p}>
    <path d="m15 6-6 6 6 6" />
  </Ico>
);
export const IcoSidebar = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M9 4v16" />
  </Ico>
);
export const IcoSparkle = (p: IconProps) => (
  <Ico {...p}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M5.6 18.4l4.2-4.2M14.2 9.8l4.2-4.2" />
  </Ico>
);
export const IcoSend = (p: IconProps) => (
  <Ico {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Ico>
);
export const IcoMic = (p: IconProps) => (
  <Ico {...p}>
    <rect x="9" y="3" width="6" height="12" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </Ico>
);
export const IcoAttach = (p: IconProps) => (
  <Ico {...p}>
    <path d="M21 12.5 13 21a5 5 0 0 1-7-7l9-9a3.5 3.5 0 1 1 5 5l-9 9a2 2 0 1 1-3-3l8.5-8.5" />
  </Ico>
);
export const IcoCopy = (p: IconProps) => (
  <Ico {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Ico>
);
export const IcoThumbUp = (p: IconProps) => (
  <Ico {...p}>
    <path d="M7 10v10M3 12v6a2 2 0 0 0 2 2h11.3a2 2 0 0 0 2-1.5l1.5-7A2 2 0 0 0 17.8 9H14V5a2 2 0 0 0-2-2l-3 7H3Z" />
  </Ico>
);
export const IcoThumbDown = (p: IconProps) => (
  <Ico {...p}>
    <path d="M17 14V4M21 12V6a2 2 0 0 0-2-2H7.7a2 2 0 0 0-2 1.5l-1.5 7A2 2 0 0 0 6.2 15H10v4a2 2 0 0 0 2 2l3-7h2Z" />
  </Ico>
);
export const IcoRefresh = (p: IconProps) => (
  <Ico {...p}>
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" />
  </Ico>
);
export const IcoX = (p: IconProps) => (
  <Ico {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Ico>
);
export const IcoQuote = (p: IconProps) => (
  <Ico {...p}>
    <path d="M7 7h4v4a4 4 0 0 1-4 4M13 7h4v4a4 4 0 0 1-4 4" />
  </Ico>
);
export const IcoBranch = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="6" cy="6" r="2" />
    <circle cx="6" cy="18" r="2" />
    <circle cx="18" cy="8" r="2" />
    <path d="M6 8v8M6 14a8 8 0 0 0 8-8" />
  </Ico>
);
export const IcoBook = (p: IconProps) => (
  <Ico {...p}>
    <path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2V5ZM6 17h13" />
  </Ico>
);
export const IcoEdit = (p: IconProps) => (
  <Ico {...p}>
    <path d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
  </Ico>
);
export const IcoStar = (p: IconProps) => (
  <Ico {...p}>
    <path d="m12 3 2.6 5.6 6 .6-4.5 4 1.3 5.9L12 16l-5.4 3 1.3-5.8-4.5-4 6-.7L12 3Z" />
  </Ico>
);
export const IcoCpu = (p: IconProps) => (
  <Ico {...p}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
  </Ico>
);
export const IcoFile = (p: IconProps) => (
  <Ico {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5" />
  </Ico>
);
export const IcoTable = (p: IconProps) => (
  <Ico {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 10h18M9 4v16" />
  </Ico>
);
export const IcoMore = (p: IconProps) => (
  <Ico {...p}>
    <circle cx="5" cy="12" r="1.2" fill="currentColor" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    <circle cx="19" cy="12" r="1.2" fill="currentColor" />
  </Ico>
);
export const IcoArrowUp = (p: IconProps) => (
  <Ico {...p}>
    <path d="M12 19V5M5 12l7-7 7 7" />
  </Ico>
);

export const Logo: React.FC<{ size?: number; className?: string }> = ({
  size = 22,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
  >
    <g fill="currentColor">
      {[0, 60, 120].map((rot) => (
        <ellipse
          key={rot}
          cx="12"
          cy="12"
          rx="2.2"
          ry="10.5"
          transform={`rotate(${rot} 12 12)`}
        />
      ))}
    </g>
  </svg>
);
