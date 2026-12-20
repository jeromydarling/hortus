import React from "react";

export const tokens = {
  primary: "#0d6f74",
  accent: "#5d7d4a",
  warn: "#aa6d22",
  bg: "#f7f6f2",
  surface: "#fbfaf7",
  text: "#26231d",
  muted: "#706b63",
};

export function ParishPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ backgroundColor: tokens.bg, minHeight: "100vh", padding: 24 }}>
      <h1 style={{ fontFamily: "Instrument Serif, serif", color: tokens.text, fontSize: 28, margin: 0 }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontFamily: "Work Sans, sans-serif", color: tokens.muted, fontSize: 14, marginTop: 4 }}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        backgroundColor: tokens.surface,
        borderRadius: 10,
        padding: 16,
        fontFamily: "Work Sans, sans-serif",
        color: tokens.text,
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: "Instrument Serif, serif",
        color: tokens.text,
        fontSize: 22,
        marginTop: 32,
        marginBottom: 12,
      }}
    >
      {children}
    </h2>
  );
}

export function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 600,
        padding: "2px 8px",
        borderRadius: 12,
        backgroundColor: color,
        color: "#fff",
        textTransform: "capitalize",
      }}
    >
      {label}
    </span>
  );
}

export const kindColors: Record<string, string> = {
  neighbor: tokens.accent,
  parishioner: tokens.primary,
  tithe: tokens.warn,
};
