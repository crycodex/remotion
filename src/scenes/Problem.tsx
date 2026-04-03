import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../constants";

const painPoints = [
  { emoji: "⏰", text: "Horas calculando precios" },
  { emoji: "📊", text: "Hojas de cálculo caóticas" },
  { emoji: "😬", text: "Cotizaciones inconsistentes" },
];

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const headerY = interpolate(frame, [0, 18], [-32, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #0D1120 0%, ${COLORS.bg} 100%)`,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "0 64px",
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
          textAlign: "center",
          marginBottom: 64,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.orange,
            letterSpacing: 4,
            textTransform: "uppercase" as const,
            marginBottom: 18,
          }}
        >
          El problema
        </div>
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 62,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }}
        >
          Cotizar software
          <br />
          <span style={{ color: COLORS.orange }}>es un caos</span>
        </div>
      </div>

      {/* Pain point cards */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
        {painPoints.map((point, i) => {
          const delay = 22 + i * 14;
          const cardSpring = spring({
            fps,
            frame: frame - delay,
            config: { damping: 20, stiffness: 200 },
            durationInFrames: 28,
          });
          const cardOpacity = interpolate(frame - delay, [0, 14], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });
          const cardX = interpolate(cardSpring, [0, 1], [70, 0]);

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `translateX(${cardX}px)`,
                background: `linear-gradient(135deg, ${COLORS.bgCard} 0%, #151E2E 100%)`,
                borderRadius: 22,
                padding: "26px 32px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                border: `1.5px solid rgba(255,107,53,0.22)`,
                boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
              }}
            >
              <span style={{ fontSize: 54, lineHeight: 1 }}>{point.emoji}</span>
              <span
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: 34,
                  fontWeight: 600,
                  color: COLORS.white,
                  letterSpacing: -0.3,
                }}
              >
                {point.text}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
