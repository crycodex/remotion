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

const steps = [
  { num: "1", label: "Selecciona el servicio", color: COLORS.accent },
  { num: "2", label: "Configura funcionalidades", color: COLORS.teal },
  { num: "3", label: "Genera tu PDF al instante", color: COLORS.orange },
];

const mockRows = [
  { label: "Servicio", value: "App Móvil", color: COLORS.accent },
  { label: "Plataforma", value: "iOS + Android", color: COLORS.teal },
  { label: "Funciones", value: "8 seleccionadas", color: COLORS.orange },
  { label: "Total", value: "$48,500 MXN", color: COLORS.teal, bold: true },
];

export const Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const headerY = interpolate(frame, [0, 18], [-28, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const phoneScale = spring({
    fps,
    frame: frame - 12,
    config: { damping: 16, stiffness: 100 },
    durationInFrames: 50,
  });
  const phoneOpacity = interpolate(frame, [12, 30], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.bg} 0%, #0C1420 100%)`,
        flexDirection: "column",
        alignItems: "center",
        padding: "70px 60px 60px",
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
            display: "inline-flex",
            alignItems: "center",
            background: `linear-gradient(135deg, ${COLORS.accent}1A, ${COLORS.teal}1A)`,
            border: `1.5px solid ${COLORS.accent}66`,
            borderRadius: 50,
            padding: "9px 28px",
            marginBottom: 20,
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 21,
              fontWeight: 700,
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: 2.5,
              textTransform: "uppercase" as const,
            }}
          >
            La solución
          </span>
        </div>
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 56,
            fontWeight: 800,
            color: COLORS.white,
            lineHeight: 1.08,
            letterSpacing: -1.5,
          }}
        >
          3 pasos para
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            cotizar perfecto
          </span>
        </div>
      </div>

      {/* Phone mockup */}
      <div
        style={{
          opacity: phoneOpacity,
          transform: `scale(${phoneScale})`,
          marginBottom: 48,
        }}
      >
        <div
          style={{
            width: 272,
            height: 348,
            borderRadius: 38,
            background: `linear-gradient(160deg, #1A2540, ${COLORS.bgCard})`,
            border: `2px solid rgba(108,99,255,0.42)`,
            boxShadow: `0 0 80px rgba(108,99,255,0.32), 0 24px 60px rgba(0,0,0,0.55)`,
            padding: "22px 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 11,
            overflow: "hidden",
          }}
        >
          {/* Phone top bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', system-ui",
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              Nueva Cotización
            </span>
          </div>

          {mockRows.map((row, i) => (
            <div
              key={i}
              style={{
                background: COLORS.bgCard2,
                borderRadius: 12,
                padding: "10px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', system-ui",
                  fontSize: 13,
                  color: COLORS.gray,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: "'Inter', system-ui",
                  fontSize: 14,
                  fontWeight: row.bold ? 700 : 500,
                  color: row.color,
                }}
              >
                {row.value}
              </span>
            </div>
          ))}

          <div
            style={{
              marginTop: 2,
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`,
              borderRadius: 14,
              padding: "13px",
              textAlign: "center",
              boxShadow: "0 4px 20px rgba(108,99,255,0.45)",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', system-ui",
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              📄 Generar Nota de Venta
            </span>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
        {steps.map((step, i) => {
          const delay = 30 + i * 14;
          const stepOpacity = interpolate(frame - delay, [0, 14], [0, 1], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });
          const stepX = interpolate(frame - delay, [0, 20], [-48, 0], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          });

          return (
            <div
              key={i}
              style={{
                opacity: stepOpacity,
                transform: `translateX(${stepX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${step.color}1A`,
                  border: `2px solid ${step.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', system-ui",
                    fontSize: 24,
                    fontWeight: 800,
                    color: step.color,
                  }}
                >
                  {step.num}
                </span>
              </div>
              <span
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: 30,
                  fontWeight: 600,
                  color: COLORS.white,
                  letterSpacing: -0.3,
                }}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
