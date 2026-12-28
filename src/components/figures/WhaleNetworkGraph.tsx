"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Image, { getImageProps } from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";
import type { Dictionary } from "@/common/i18n/dictionaries";
import whaleDataRaw from "@/data/whale-network.json";

type WhaleNetworkLabels = Dictionary["whaleNetwork"];

export interface NetworkMember {
  name: string;
  role: keyof WhaleNetworkLabels["roles"];
  // Presidents carry their term year, shown after the role label.
  year?: string;
  diretoria: keyof WhaleNetworkLabels["squads"];
  rotation: string;
  picture: string;
}

export interface NetworkNode {
  id: string;
  x: number;
  y: number;
  member: NetworkMember;
}

export interface WhaleNetworkData {
  viewBox: { width: number; height: number } | string;
  nodes: NetworkNode[];
  edges: [string, string][];
}

const whaleData = whaleDataRaw as unknown as WhaleNetworkData;

interface WhaleNetworkGraphProps {
  className?: string;
}

// The graph uses color to differentiate squads, independently of UI states.
const SQUAD_COLORS: Record<string, string> = {
  nlp: "rgb(var(--primary))",
  cv: "#38BDF8",
  bioinfo: "#2DD4BF",
  data: "#60A5FA",
  mlops: "#818CF8",
  trainees: "#00E3FF",
  founders: "#E0F2FE",
};

function roleLabel(member: NetworkMember, labels: WhaleNetworkLabels) {
  const role = labels.roles[member.role];
  return member.year ? `${role} ${member.year}` : role;
}

// Tries the small optimized photo, then the original file, then the initial.
// Starts after mount so errors are never missed before hydration.
function NodePhoto({
  member,
  x,
  y,
  radius,
  clipPath,
}: {
  member: { name: string; picture: string };
  x: number;
  y: number;
  radius: number;
  clipPath: string;
}) {
  const [attempt, setAttempt] = useState(-1);
  useEffect(() => setAttempt(0), []);

  const sources = [
    getImageProps({ src: member.picture, alt: "", width: 64, height: 64 }).props
      .src,
    member.picture,
  ];
  const src = sources[attempt];

  if (!src)
    return (
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-muted-foreground type-label"
      >
        {member.name.charAt(0)}
      </text>
    );

  return (
    <image
      key={src}
      href={src}
      x={x - radius}
      y={y - radius}
      width={radius * 2}
      height={radius * 2}
      clipPath={clipPath}
      preserveAspectRatio="xMidYMid slice"
      onError={() => setAttempt(attempt + 1)}
    />
  );
}

export default function WhaleNetworkGraph({
  className = "",
}: WhaleNetworkGraphProps) {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  // Initial state: no node is selected until user interacts with it
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);

    // Reset 6-second timer on every selection
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setSelectedNodeId(null);
    }, 6000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  // Dynamic animated node positions for fluid ripple
  const [nodePositions, setNodePositions] = useState<{
    [id: string]: { x: number; y: number };
  }>(() => {
    const initial: { [id: string]: { x: number; y: number } } = {};
    whaleData.nodes.forEach((n) => {
      initial[n.id] = { x: n.x, y: n.y };
    });
    return initial;
  });

  const positionsRef = useRef<{ [id: string]: { x: number; y: number } }>({
    ...nodePositions,
  });

  // Fluid wave physics without repelling the cursor:
  // Node under cursor is locked at rest position (R_MIN = 32px) so selection is effortless!
  useEffect(() => {
    if (reduceMotion) return;

    let animId: number;
    const startTime = performance.now();

    const updateWave = () => {
      const now = performance.now();
      const elapsed = now - startTime;
      const mouse = mouseRef.current;
      const R_MIN = 32; // Selection deadzone: node stays perfectly anchored
      const R_MAX = 150; // Ripple envelope radius
      let hasChanges = false;
      const nextPositions: { [id: string]: { x: number; y: number } } = {};

      for (let i = 0; i < whaleData.nodes.length; i++) {
        const node = whaleData.nodes[i];
        const current = positionsRef.current[node.id] || {
          x: node.x,
          y: node.y,
        };

        const targetX = node.x; // Never displace horizontally away from cursor
        let targetY = node.y;

        if (mouse.active) {
          const dx = node.x - mouse.x;
          const dy = node.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          // Only ripple neighbor nodes; keep node directly under cursor anchored!
          if (dist > R_MIN && dist < R_MAX) {
            const norm = (dist - R_MIN) / (R_MAX - R_MIN);
            const envelope = Math.sin(norm * Math.PI);
            // Gentle transverse vertical ripple (water surface wave)
            const waveY =
              Math.sin(elapsed * 0.004 - dist * 0.038) * 7.5 * envelope;
            targetY = node.y + waveY;
          }
        }

        // Smooth spring interpolation
        const nx = current.x + (targetX - current.x) * 0.12;
        const ny = current.y + (targetY - current.y) * 0.12;

        if (
          Math.abs(nx - current.x) > 0.03 ||
          Math.abs(ny - current.y) > 0.03
        ) {
          hasChanges = true;
        }

        nextPositions[node.id] = { x: nx, y: ny };
        positionsRef.current[node.id] = { x: nx, y: ny };
      }

      if (hasChanges || mouse.active) {
        setNodePositions({ ...nextPositions });
      }

      animId = requestAnimationFrame(updateWave);
    };

    animId = requestAnimationFrame(updateWave);
    return () => cancelAnimationFrame(animId);
  }, [reduceMotion]);

  // Convert mouse coordinates into SVG space (808x503)
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 808;
    const y = ((e.clientY - rect.top) / rect.height) * 503;
    mouseRef.current = { x, y, active: true };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
    setHoveredNodeId(null);
  };

  // Adjacency map
  const adjacency = useMemo(() => {
    const map = new Map<string, Set<string>>();
    whaleData.nodes.forEach((n) => map.set(n.id, new Set()));
    whaleData.edges.forEach(([u, v]) => {
      map.get(u)?.add(v);
      map.get(v)?.add(u);
    });
    return map;
  }, []);

  // Selection takes priority over hover so mouse movement does not override clicked member
  const activeNodeId = selectedNodeId || hoveredNodeId;
  const connectedNeighbors = useMemo(() => {
    if (!activeNodeId) return new Set<string>();
    return adjacency.get(activeNodeId) || new Set<string>();
  }, [activeNodeId, adjacency]);

  const selectedNode = useMemo(() => {
    return whaleData.nodes.find((n) => n.id === selectedNodeId) || null;
  }, [selectedNodeId]);

  return (
    <div
      onClick={() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setSelectedNodeId(null);
      }}
      className={`relative flex flex-col items-center w-full select-none ${className}`}
    >
      {/* Main SVG Graph with Clean Whale Tail Silhoutte */}
      <div className="relative w-full aspect-[808/503] max-w-[480px] flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox="0 0 808 503"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => {
            if (timerRef.current) clearTimeout(timerRef.current);
            setSelectedNodeId(null);
          }}
          style={{
            WebkitTapHighlightColor: "transparent",
            touchAction: "manipulation",
          }}
          className="w-full h-full brand-glow overflow-visible cursor-pointer"
        >
          <defs>
            {/* Edge Base Gradient */}
            <linearGradient
              id="edge-gradient"
              gradientUnits="userSpaceOnUse"
              x1="404"
              y1="36"
              x2="404"
              y2="470"
            >
              <stop offset="0%" stopColor="#00E3FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.8" />
            </linearGradient>

            {/* Edge Active Gradient */}
            <linearGradient
              id="edge-active"
              gradientUnits="userSpaceOnUse"
              x1="404"
              y1="36"
              x2="404"
              y2="470"
            >
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="rgb(var(--primary))" />
            </linearGradient>

            {/* Neon Glow Filter */}
            <filter
              id="whale-glow"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Dynamic ClipPaths for circular avatars */}
            {whaleData.nodes.map((node) => {
              const pos = nodePositions[node.id] || { x: node.x, y: node.y };
              const isFocused = node.id === activeNodeId;
              const isNeighbor = connectedNeighbors.has(node.id);
              const r = isFocused ? 24 : isNeighbor ? 18 : 15.5;
              return (
                <clipPath key={`clip-${node.id}`} id={`clip-${node.id}`}>
                  <circle cx={pos.x} cy={pos.y} r={r} />
                </clipPath>
              );
            })}
          </defs>

          {/* LAYER 1: Edges */}
          <g className="edges-layer pointer-events-none">
            {whaleData.edges.map(([u, v], idx) => {
              const nodeU = whaleData.nodes.find((n) => n.id === u);
              const nodeV = whaleData.nodes.find((n) => n.id === v);
              if (!nodeU || !nodeV) return null;

              const posU = nodePositions[u] || { x: nodeU.x, y: nodeU.y };
              const posV = nodePositions[v] || { x: nodeV.x, y: nodeV.y };

              const isEdgeActive =
                activeNodeId && (activeNodeId === u || activeNodeId === v);
              const isNeighborEdge =
                activeNodeId &&
                (isEdgeActive ||
                  (connectedNeighbors.has(u) && connectedNeighbors.has(v)));

              let stroke = "url(#edge-gradient)";
              let strokeWidth = 1.8;
              let opacity = 0.65;

              if (activeNodeId) {
                if (isEdgeActive) {
                  stroke = "url(#edge-active)";
                  strokeWidth = 3;
                  opacity = 1;
                } else if (isNeighborEdge) {
                  stroke = "rgb(var(--primary))";
                  strokeWidth = 2;
                  opacity = 0.75;
                } else {
                  opacity = 0.18;
                }
              }

              // Ensure purely vertical or horizontal lines never evaluate to zero bounding box
              const x1 = posU.x;
              const y1 = posU.y;
              const x2 = posV.x === posU.x ? posV.x + 0.001 : posV.x;
              const y2 = posV.y === posU.y ? posV.y + 0.001 : posV.y;

              return (
                <line
                  key={`edge-${idx}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeOpacity={opacity}
                  strokeLinecap="round"
                  filter={isEdgeActive ? "url(#whale-glow)" : undefined}
                />
              );
            })}
          </g>

          {/* LAYER 2: Nodes */}
          <g className="nodes-layer">
            {whaleData.nodes.map((node) => {
              const pos = nodePositions[node.id] || { x: node.x, y: node.y };
              const isSelected = selectedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const isFocused = isSelected || (!selectedNodeId && isHovered);
              const isNeighbor = connectedNeighbors.has(node.id);

              let nodeOpacity = 1;
              if (activeNodeId) {
                if (!isFocused && !isNeighbor) {
                  nodeOpacity = 0.35;
                }
              }

              const radius = isFocused ? 24 : isNeighbor ? 18 : 15.5;
              const squadColor =
                SQUAD_COLORS[node.member.diretoria] ?? "rgb(var(--primary))";

              return (
                <g
                  key={node.id}
                  opacity={nodeOpacity}
                  className="cursor-pointer transition-opacity duration-fast select-none"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNodeClick(node.id);
                  }}
                  aria-label={`${node.member.name} - ${roleLabel(node.member, t.whaleNetwork)}`}
                >
                  {/* Outer pulse ring on focused node */}
                  {isFocused && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={radius + 6}
                      fill="none"
                      stroke={squadColor}
                      strokeWidth={2.2}
                      strokeDasharray="4 2"
                      className="animate-spin"
                      style={{
                        transformOrigin: `${pos.x}px ${pos.y}px`,
                        animationDuration: "8s",
                      }}
                      opacity={0.85}
                    />
                  )}

                  {/* Neighbor highlight ring */}
                  {isNeighbor && !isFocused && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={radius + 3}
                      fill="none"
                      stroke={squadColor}
                      strokeWidth={1.6}
                      opacity={0.7}
                    />
                  )}

                  {/* Dark backing base */}
                  <circle cx={pos.x} cy={pos.y} r={radius} fill="#001420" />

                  {/* Member Photo */}
                  <NodePhoto
                    member={node.member}
                    x={pos.x}
                    y={pos.y}
                    radius={radius}
                    clipPath={`url(#clip-${node.id})`}
                  />

                  {/* Outer Ring */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={radius}
                    fill="none"
                    stroke={isFocused ? "#ffffff" : squadColor}
                    strokeWidth={isFocused ? 2.5 : isNeighbor ? 1.8 : 1.4}
                    strokeOpacity={isFocused ? 1 : isNeighbor ? 0.9 : 0.75}
                    filter={isFocused ? "url(#whale-glow)" : undefined}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Auto-dismissing Selected Member Card (6 seconds) */}
      {/* Overlays the graph's empty lower area so no space is reserved for it */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.15,
                ease: "easeOut",
              }}
              className="pointer-events-auto z-20 flex w-full max-w-[420px] items-center gap-3 rounded-lg border bg-surface p-3 shadow-popover"
            >
              <div className="relative size-9 shrink-0 overflow-hidden rounded-full bg-muted">
                <Image
                  src={selectedNode.member.picture}
                  alt={selectedNode.member.name}
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate type-label">
                  {selectedNode.member.name}
                </p>
                <p className="mt-1 truncate type-helper">
                  {roleLabel(selectedNode.member, t.whaleNetwork)}
                  <span className="mx-2 text-muted-foreground">/</span>
                  <span className="type-eyebrow">
                    {t.whaleNetwork.squads[selectedNode.member.diretoria]}
                  </span>
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (timerRef.current) clearTimeout(timerRef.current);
                  setSelectedNodeId(null);
                }}
                aria-label={t.whaleNetwork.close}
                className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
