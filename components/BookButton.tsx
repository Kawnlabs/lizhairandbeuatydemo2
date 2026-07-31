"use client";

import { type ReactNode, type CSSProperties } from "react";

export function CalInit() {
  return null;
}

export default function BookButton({
  children,
  variant = "solid",
  size = "md",
  shine = false,
  className = "",
  style,
  onClick,
}: {
  children: ReactNode;
  variant?: "solid" | "white" | "link";
  size?: "md" | "sm";
  shine?: boolean;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}) {
  const cls =
    variant === "link"
      ? "tlink"
      : ["btn", variant === "white" && "btn-white", size === "sm" && "btn-sm", shine && "shine"]
          .filter(Boolean)
          .join(" ");

  const handleClick = (e: React.MouseEvent) => {
    onClick?.();
    window.dispatchEvent(new CustomEvent("open-booking-modal"));
  };

  return (
    <button
      type="button"
      className={`${cls} ${className}`.trim()}
      style={style}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
