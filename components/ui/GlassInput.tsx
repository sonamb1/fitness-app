"use client";

import { LucideIcon } from "lucide-react";

interface GlassInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
  type?: string;
  className?: string;
  onKeyDown?: (e: React.KeyboardEvent) => void;
}

export default function GlassInput({
  value,
  onChange,
  placeholder,
  icon: Icon,
  type = "text",
  className = "",
  onKeyDown,
}: GlassInputProps) {
  return (
    <div className={`relative ${className}`}>
      {Icon && (
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`glass-input ${Icon ? "pl-12" : ""}`}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
