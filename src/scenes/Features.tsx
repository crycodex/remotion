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

const features = [
  { icon: "🌐", title: "Sitio Web", desc: "Landing, e-commerce, corporativo", color: COLORS.accent },
  { icon: "📱", title: "App Móvil", desc: "iOS, Android o ambas", color: COLORS.teal },
  { icon: "⚙️", title: "Backend / API", desc: "Servicios e integraciones", color: COLORS.orange },
  { icon: "🤖", title: "IA & Automatización", desc: "Flujos inteligentes y chatbots", color: "#A78BFA" },
  { icon: "📣", title: "Marketing Digital", desc: "Redes, anuncios, email", color: "#34D399" },
  { icon: "📄", title: "PDF instantáneo", desc: "Nota de Venta con IVA", color: "#FCD34D" },
];

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 16], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const headerY = interpolate(frame, [0, 16], [-24, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: COLORS.bg,
        flexDirection: "column",
        alignItems: "center",
        padding: "72px 48px 52px",
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
          textAlign: "center",
          marginBottom: 44,
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 21,
            fontWeight: 700,
            color: COLORS.teal,
            letterSpacing: 3.5,
            textTransform: "uppercase" as const,
            marginBottom: 14,
          }}
        >
          Servicios incluidos
        </div>
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 52,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }}
        >
          Todo lo que
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            necesitas cotizar
          </span>
        </div>
      </div>

      {/* Feature grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
          width: "100%",
        }}
      >
        {features.map((feat, i) => {
          const delay = 14 + i * 9;
          const cardSpring = spring({
            fps,
            frame: frame - delay,
            config: { damping: 20, stiffness: 200 },
            durationInFrames: 28,
          });
          const cardOpacity = interpolate(frame - delay, [0, 12], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });

          return (
            <div
              key={i}
              style={{
                opacity: cardOpacity,
                transform: `scale(${cardSpring})`,
                background: `linear-gradient(145deg, ${COLORS.bgCard} 0%, #141C2E 100%)`,
                borderRadius: 20,
                padding: "22px 18px",
                border: `1.5px solid ${feat.color}2E`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                boxShadow: `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 ${feat.color}14`,
              }}
            >
              <div style={{ fontSize: 38, lineHeight: 1 }}>{feat.icon}</div>
              <div
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: feat.color,
                  letterSpacing: -0.2,
                }}
              >
                {feat.title}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: 15,
                  fontWeight: 400,
                  color: COLORS.gray,
                  lineHeight: 1.4,
                }}
              >
                {feat.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
