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

const tags = [
  { icon: "✅", text: "Gratis para siempre" },
  { icon: "✅", text: "Sin registro" },
  { icon: "✅", text: "Exporta a PDF" },
];

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glowPulse = interpolate(Math.sin((frame * Math.PI) / 22), [-1, 1], [0.12, 0.32]);

  const logoScale = spring({
    fps,
    frame,
    config: { damping: 14, stiffness: 110 },
    durationInFrames: 40,
  });
  const logoOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const titleOpacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const titleY = interpolate(frame, [20, 38], [28, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const btnScale = spring({
    fps,
    frame: frame - 40,
    config: { damping: 14, stiffness: 130 },
    durationInFrames: 28,
  });
  const btnOpacity = interpolate(frame - 40, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 55%, rgba(108,99,255,${glowPulse}) 0%, ${COLORS.bg} 65%)`,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        padding: "0 60px",
      }}
    >
      {/* Top gradient bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal}, ${COLORS.orange})`,
        }}
      />

      {/* App icon */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          marginBottom: 42,
        }}
      >
        <div
          style={{
            width: 126,
            height: 126,
            borderRadius: 32,
            background: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.teal} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 90px rgba(108,99,255,0.52), 0 0 40px rgba(0,212,170,0.22)`,
          }}
        >
          <svg width="70" height="70" viewBox="0 0 80 80" fill="none">
            <rect x="14" y="8" width="40" height="50" rx="6" fill="white" fillOpacity="0.92" />
            <rect x="21" y="20" width="26" height="3.5" rx="1.75" fill={COLORS.accent} />
            <rect x="21" y="29" width="19" height="3.5" rx="1.75" fill={COLORS.accent} fillOpacity="0.55" />
            <rect x="21" y="38" width="22" height="3.5" rx="1.75" fill={COLORS.accent} fillOpacity="0.55" />
            <circle cx="52" cy="55" r="14" fill={COLORS.teal} />
            <path d="M46 55 L51 60 L59 49" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
          marginBottom: 52,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 66,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.04,
            letterSpacing: -2,
          }}
        >
          Cierra más
          <br />
          proyectos con
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Scope IT
          </span>
        </div>
      </div>

      {/* CTA button */}
      <div
        style={{
          opacity: btnOpacity,
          transform: `scale(${btnScale})`,
          width: "100%",
          marginBottom: 44,
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.teal} 100%)`,
            borderRadius: 26,
            padding: "34px 40px",
            textAlign: "center",
            boxShadow: `0 10px 50px rgba(108,99,255,0.52), 0 0 90px rgba(0,212,170,0.18)`,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 38,
              fontWeight: 800,
              color: COLORS.white,
              letterSpacing: -0.8,
            }}
          >
            Descarga gratis
          </div>
          <div
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 23,
              fontWeight: 500,
              color: "rgba(255,255,255,0.82)",
              marginTop: 8,
            }}
          >
            📱 Disponible en Android
          </div>
        </div>
      </div>

      {/* Tags */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        {tags.map((tag, i) => {
          const delay = 55 + i * 10;
          const opacity = interpolate(frame - delay, [0, 14], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });
          return (
            <div
              key={i}
              style={{
                opacity,
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: 26,
                fontWeight: 500,
                color: COLORS.gray,
              }}
            >
              {tag.icon} {tag.text}
            </div>
          );
        })}
      </div>

      {/* Bottom gradient bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.accent}, ${COLORS.orange})`,
        }}
      />
    </AbsoluteFill>
  );
};
