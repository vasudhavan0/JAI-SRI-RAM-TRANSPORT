"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ROUTE_NODES = [
  {
    id: "chennai",
    label: "Chennai HQ",
    x: 368,
    y: 74,
    dx: 0,
    dy: -16,
    anchor: "middle" as const,
    primary: true,
  },
  {
    id: "ambattur",
    label: "Ambattur",
    x: 308,
    y: 44,
    dx: -10,
    dy: -8,
    anchor: "end" as const,
    primary: false,
  },
  {
    id: "sriperumbudur",
    label: "Sriperumbudur",
    x: 256,
    y: 98,
    dx: -10,
    dy: -10,
    anchor: "end" as const,
    primary: false,
  },
  {
    id: "oragadam",
    label: "Oragadam",
    x: 326,
    y: 138,
    dx: 10,
    dy: 14,
    anchor: "start" as const,
    primary: false,
  },
  {
    id: "hosur",
    label: "Hosur",
    x: 118,
    y: 94,
    dx: 0,
    dy: -12,
    anchor: "middle" as const,
    primary: false,
  },
  {
    id: "coimbatore",
    label: "Coimbatore",
    x: 68,
    y: 212,
    dx: 0,
    dy: 18,
    anchor: "middle" as const,
    primary: false,
  },
  {
    id: "tiruppur",
    label: "Tiruppur",
    x: 158,
    y: 184,
    dx: 0,
    dy: -12,
    anchor: "middle" as const,
    primary: false,
  },
  {
    id: "trichy",
    label: "Trichy",
    x: 248,
    y: 212,
    dx: 12,
    dy: 4,
    anchor: "start" as const,
    primary: false,
  },
  {
    id: "madurai",
    label: "Madurai",
    x: 184,
    y: 284,
    dx: 0,
    dy: 18,
    anchor: "middle" as const,
    primary: false,
  },
] as const;

const ROUTE_PATHS = [
  { id: "c-amb", d: "M368 74 L308 44", dur: "2.4s" },
  { id: "c-sri-ora", d: "M368 74 L256 98 L326 138", dur: "3.2s" },
  { id: "c-hos", d: "M368 74 L256 98 L118 94", dur: "3.8s" },
  { id: "hos-cbe-tir", d: "M118 94 L68 212 L158 184", dur: "3.6s" },
  { id: "sri-try-mdu", d: "M256 98 L248 212 L184 284", dur: "4s" },
  { id: "tir-try", d: "M158 184 L248 212", dur: "2.6s" },
] as const;

export function CoverageSection() {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="coverage"
      className="border-t border-white/10 bg-[#101820] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <SectionHeading
                tone="dark"
                eyebrow={t.coverage.eyebrow}
                title={t.coverage.title}
                description={t.coverage.description}
              />
            </ScrollReveal>

            <ScrollReveal variant="fadeInRight" delay={0.1}>
              <div className="glass-hover-card mt-8 rounded-2xl border border-white/10 bg-[#222B35]/90 p-6 hover:border-accent/50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.coverage.hubsTitle}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {t.coverage.hubs.map((hub) => (
                    <span
                      key={hub}
                      className="inline-flex items-center rounded-full border border-white/15 bg-[#101820] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-accent hover:text-accent sm:text-sm"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollReveal delay={0.12}>
              <div className="glass-hover-card rounded-2xl border border-white/10 bg-[#222B35]/90 p-4 sm:p-6 hover:border-accent/50">
                <svg
                  viewBox="0 0 430 330"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Animated Tamil Nadu industrial road corridor map"
                >
                  <rect
                    x="1"
                    y="1"
                    width="428"
                    height="328"
                    rx="16"
                    fill="#101820"
                    stroke="rgba(255,255,255,0.08)"
                  />

                  {/* Subtle grid lines */}
                  {[80, 160, 240].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="410"
                      y2={y}
                      stroke="rgba(255,255,255,0.04)"
                      strokeDasharray="4 6"
                    />
                  ))}

                  {/* Base Corridor Lines */}
                  {ROUTE_PATHS.map((route) => (
                    <path
                      key={`${route.id}-base`}
                      d={route.d}
                      fill="none"
                      stroke="#F36B21"
                      strokeOpacity="0.25"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ))}

                  {/* Continuously Moving Dashed Flow Lines */}
                  {ROUTE_PATHS.map((route) => (
                    <motion.path
                      key={route.id}
                      d={route.d}
                      fill="none"
                      stroke="#F36B21"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="6 8"
                      animate={
                        reduceMotion
                          ? undefined
                          : { strokeDashoffset: [0, -28] }
                      }
                      transition={
                        reduceMotion
                          ? undefined
                          : {
                              duration: 1.4,
                              repeat: Infinity,
                              ease: "linear",
                            }
                      }
                    />
                  ))}

                  {/* Moving Freight Pulse Dots Along Corridors */}
                  {!reduceMotion
                    ? ROUTE_PATHS.map((route) => (
                        <circle
                          key={`${route.id}-pulse`}
                          r="3.2"
                          fill="#FFFFFF"
                          stroke="#F36B21"
                          strokeWidth="1.5"
                        >
                          <animateMotion
                            dur={route.dur}
                            repeatCount="indefinite"
                            path={route.d}
                          />
                        </circle>
                      ))
                    : null}

                  {/* Industrial Hub Nodes & Non-Overlapping Labels */}
                  {ROUTE_NODES.map((node) => (
                    <g key={node.id}>
                      {node.primary ? (
                        <>
                          {!reduceMotion ? (
                            <motion.circle
                              cx={node.x}
                              cy={node.y}
                              r="10"
                              fill="none"
                              stroke="#F36B21"
                              strokeWidth="1.5"
                              initial={{ scale: 0.8, opacity: 0.8 }}
                              animate={{ scale: 1.9, opacity: 0 }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              style={{
                                transformOrigin: `${node.x}px ${node.y}px`,
                              }}
                            />
                          ) : null}
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="12"
                            fill="#F36B21"
                            fillOpacity="0.22"
                          />
                        </>
                      ) : null}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.primary ? 6 : 4.5}
                        fill={node.primary ? "#F36B21" : "#FFFFFF"}
                        stroke="#101820"
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.x + node.dx}
                        y={node.y + node.dy}
                        textAnchor={node.anchor}
                        fill={node.primary ? "#F36B21" : "#E2E8F0"}
                        fontSize={node.primary ? "11" : "10"}
                        fontWeight={node.primary ? "700" : "500"}
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
