import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function GlassCard({
  children,
  className = "",
  onClick,
  style,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl hover:bg-white/15 hover:border-blue-400/30 transition-all duration-300 ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
        boxShadow:
          "0 8px 32px 0 rgba(43, 81, 197, 0.1), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)",
        ...style
      }}
    >
      {children}
    </div>
  );
}