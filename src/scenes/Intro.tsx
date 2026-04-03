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

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    fps,
    frame,
    config: { damping: 14, stiffness: 120 },
    durationInFrames: 40,
  });

  const logoOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const titleOpacity = interpolate(frame, [28, 48], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const titleY = interpolate(frame, [28, 48], [36, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const subtitleOpacity = interpolate(frame, [44, 62], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const subtitleY = interpolate(frame, [44, 62], [20, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const glowPulse = interpolate(Math.sin((frame * Math.PI) / 30), [-1, 1], [0.2, 0.5]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 38%, rgba(108,99,255,0.28) 0%, ${COLORS.bg} 62%)`,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      {/* Glow orb background */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(108,99,255,${glowPulse}) 0%, transparent 70%)`,
          top: "28%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* App icon */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          marginBottom: 36,
        }}
      >
        <div
          style={{
            width: 148,
            height: 148,
            borderRadius: 38,
            background: `linear-gradient(135deg, ${COLORS.accent} 0%, ${COLORS.teal} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 70px rgba(108,99,255,0.65), 0 0 140px rgba(0,212,170,0.28)`,
          }}
        >
          <svg width="84" height="84" viewBox="0 0 80 80" fill="none">
            <rect x="14" y="8" width="40" height="50" rx="6" fill="white" fillOpacity="0.92" />
            <rect x="21" y="20" width="26" height="3.5" rx="1.75" fill={COLORS.accent} />
            <rect x="21" y="29" width="19" height="3.5" rx="1.75" fill={COLORS.accent} fillOpacity="0.55" />
            <rect x="21" y="38" width="22" height="3.5" rx="1.75" fill={COLORS.accent} fillOpacity="0.55" />
            <circle cx="52" cy="55" r="14" fill={COLORS.teal} />
            <path d="M46 55 L51 60 L59 49" stroke="white" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 88,
            fontWeight: 800,
            color: COLORS.white,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          Scope{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            IT
          </span>
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          marginTop: 22,
          textAlign: "center",
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 33,
            fontWeight: 400,
            color: COLORS.gray,
            lineHeight: 1.5,
            letterSpacing: 0.3,
          }}
        >
          Cotizaciones profesionales
          {"\n"}en segundos
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, transparent, ${COLORS.accent}, ${COLORS.teal}, transparent)`,
          opacity: subtitleOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
