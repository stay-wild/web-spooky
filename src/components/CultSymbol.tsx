import React from "react";

interface CultSymbolProps {
  className?: string;
  size?: number;
  color?: string; // fallback or override
}

export const CultSymbol: React.FC<CultSymbolProps> = ({
  className = "",
  size = 64,
  color,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      {/* Top sacred circle */}
      <circle
        cx="100"
        cy="35"
        r="18"
        fill={color || "currentColor"}
      />

      {/* Main horizontal curved yoke/bar */}
      <path
        d="M 34,56 C 40,58 65,68 100,68 C 135,68 160,58 166,56 C 160,68 140,74 100,74 C 60,74 40,68 34,56 Z"
        fill={color || "currentColor"}
      />

      {/* Outer Left Tooth */}
      <path
        d="M 38,62 L 42,98 L 52,65 Z"
        fill={color || "currentColor"}
      />

      {/* Inner Left Tooth (Spike) */}
      <path
        d="M 59,65 Q 63,100 59,134 Q 68,100 73,66 Z"
        fill={color || "currentColor"}
      />

      {/* Inner Right Tooth (Spike) */}
      <path
        d="M 127,66 Q 132,100 141,134 Q 137,100 141,65 Z"
        fill={color || "currentColor"}
      />

      {/* Outer Right Tooth */}
      <path
        d="M 148,65 L 158,98 L 162,62 Z"
        fill={color || "currentColor"}
      />

      {/* Central sacred anchor/hook of the primordial line */}
      <path
        d="M 93,68 C 93,100 84,130 76,160 C 68,190 75,215 100,215 C 122,215 125,190 118,140 C 114,142 114,155 114,165 C 114,185 110,198 100,198 C 88,198 83,185 89,160 C 95,130 106,100 107,68 Z"
        fill={color || "currentColor"}
      />
    </svg>
  );
};
