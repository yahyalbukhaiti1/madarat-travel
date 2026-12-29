import React from "react";

interface MadaratLogoProps {
  variant?: "light" | "dark";
  showTag?: boolean;
  className?: string;
}

export function MadaratLogo({
  variant = "dark",
  showTag = true,
  className = "",
}: MadaratLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Emblem SVG representing orbit (مدار) + flight/travel path */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="44"
          height="44"
          rx="12"
          fill={isLight ? "#FFFFFF" : "#0B3B8C"}
        />
        <ellipse
          cx="24"
          cy="24"
          rx="15"
          ry="8.5"
          transform="rotate(-28 24 24)"
          stroke="#F97316"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle
          cx="24"
          cy="24"
          r="5"
          fill={isLight ? "#0B3B8C" : "#FFFFFF"}
        />
        <circle cx="37" cy="17" r="3" fill="#F97316" />
      </svg>

      <div className="flex flex-col leading-tight">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            isLight ? "text-white" : "text-[#0B3B8C]"
          }`}
        >
          مدارات
        </span>
        {showTag && (
          <span
            className={`text-[11px] font-medium ${
              isLight ? "text-blue-100" : "text-slate-500"
            }`}
          >
            للسفريات وخدمات الحج والعمرة
          </span>
        )}
      </div>
    </div>
  );
}
