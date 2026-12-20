"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ROUTE_NODES = [
  { id: "chennai", label: "Chennai HQ", x: 350, y: 78, primary: true },
  { id: "ambattur", label: "Ambattur", x: 312, y: 58, primary: false },
  { id: "sriperumbudur", label: "Sriperumbudur", x: 280, y: 92, primary: false },
  { id: "oragadam", label: "Oragadam", x: 306, y: 122, primary: false },
  { id: "hosur", label: "Hosur", x: 140, y: 108, primary: false },
  { id: "coimbatore", label: "Coimbatore", x: 96, y: 196, primary: false },
  { id: "tiruppur", label: "Tiruppur", x: 146, y: 192, primary: false },
  { id: "trichy", label: "Trichy", x: 222, y: 204, primary: false },
  { id: "madurai", label: "Madurai", x: 178, y: 274, primary: false },
] as const;

const ROUTE_PATHS = [
  "M350 78 L312 58",
  "M350 78 L280 92 L306 122",
  "M350 78 L280 92 L140 108",
  "M140 108 L96 196 L146 192",
  "M280 92 L222 204 L178 274",
  "M146 192 L222 204",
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

            <ScrollReveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-white/10 bg-[#222B35] p-6">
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
              <div className="rounded-2xl border border-white/10 bg-[#222B35] p-4 sm:p-6">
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

                  {/* Animated Corridor Routes */}
                  {ROUTE_PATHS.map((d, idx) => (
                    <motion.path
                      key={d}
                      d={d}
                      fill="none"
                      stroke="#F36B21"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="6 6"
                      initial={
                        reduceMotion ? undefined : { pathLength: 0, opacity: 0.3 }
                      }
                      whileInView={
                        reduceMotion ? undefined : { pathLength: 1, opacity: 0.9 }
                      }
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 1.2,
                        delay: idx * 0.14,
                        ease: "easeOut",
                      }}
                    />
                  ))}

                  {/* Industrial Hub Nodes */}
                  {ROUTE_NODES.map((node) => (
                    <g key={node.id}>
                      {node.primary ? (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="12"
                          fill="#F36B21"
                          fillOpacity="0.2"
                        />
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
                        x={node.x}
                        y={node.y - 11}
                        textAnchor="middle"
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
