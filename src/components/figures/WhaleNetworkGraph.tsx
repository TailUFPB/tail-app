"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useT } from "@/providers/LanguageProvider";
import whaleDataRaw from "@/data/whale-network.json";

export interface NetworkMember {
  name: string;
  role: string;
  diretoria: string;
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

const SQUAD_COLORS: { [key: string]: { stroke: string; bg: string; text: string; glow: string } } = {
  NLP: { stroke: "#20C5FE", bg: "rgba(32, 197, 254, 0.15)", text: "#7DD3FC", glow: "rgba(32, 197, 254, 0.55)" },
  "CV // Sports": { stroke: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)", text: "#BAE6FD", glow: "rgba(56, 189, 248, 0.55)" },
  BioInfo: { stroke: "#2DD4BF", bg: "rgba(45, 212, 191, 0.15)", text: "#99F6E4", glow: "rgba(45, 212, 191, 0.55)" },
  Dados: { stroke: "#60A5FA", bg: "rgba(96, 165, 250, 0.15)", text: "#BFDBFE", glow: "rgba(96, 165, 250, 0.55)" },
  MLOps: { stroke: "#818CF8", bg: "rgba(129, 140, 248, 0.15)", text: "#C7D2FE", glow: "rgba(129, 140, 248, 0.55)" },
  Trainees: { stroke: "#00E3FF", bg: "rgba(0, 227, 255, 0.15)", text: "#A5F3FC", glow: "rgba(0, 227, 255, 0.55)" },
  Fundadores: { stroke: "#E0F2FE", bg: "rgba(32, 197, 254, 0.22)", text: "#F0F9FF", glow: "rgba(32, 197, 254, 0.75)" },
};

const DEFAULT_SQUAD_COLOR = {
  stroke: "#20C5FE",
  bg: "rgba(32, 197, 254, 0.15)",
  text: "#7DD3FC",
  glow: "rgba(32, 197, 254, 0.5)",
};

export default function WhaleNetworkGraph({ className = "" }: WhaleNetworkGraphProps) {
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
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  // Dynamic animated node positions for fluid ripple
  const [nodePositions, setNodePositions] = useState<{ [id: string]: { x: number; y: number } }>(() => {
    const initial: { [id: string]: { x: number; y: number } } = {};
    whaleData.nodes.forEach((n) => {
      initial[n.id] = { x: n.x, y: n.y };
    });
    return initial;
  });

  const positionsRef = useRef<{ [id: string]: { x: number; y: number } }>({ ...nodePositions });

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
        const current = positionsRef.current[node.id] || { x: node.x, y: node.y };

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
            const waveY = Math.sin(elapsed * 0.004 - dist * 0.038) * 7.5 * envelope;
            targetY = node.y + waveY;
          }
        }

        // Smooth spring interpolation
        const nx = current.x + (targetX - current.x) * 0.12;
        const ny = current.y + (targetY - current.y) * 0.12;

        if (Math.abs(nx - current.x) > 0.03 || Math.abs(ny - current.y) > 0.03) {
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

  const selectedSquadColor = useMemo(() => {
    if (!selectedNode) return DEFAULT_SQUAD_COLOR;
    return SQUAD_COLORS[selectedNode.member.diretoria] || DEFAULT_SQUAD_COLOR;
  }, [selectedNode]);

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
          style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
          className="w-full h-full drop-shadow-[0_0_24px_rgba(32,197,254,0.3)] overflow-visible cursor-pointer"
        >
          <defs>
            {/* Edge Base Gradient */}
            <linearGradient id="edge-gradient" gradientUnits="userSpaceOnUse" x1="404" y1="36" x2="404" y2="470">
              <stop offset="0%" stopColor="#00E3FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.8" />
            </linearGradient>

            {/* Edge Active Gradient */}
            <linearGradient id="edge-active" gradientUnits="userSpaceOnUse" x1="404" y1="36" x2="404" y2="470">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#20C5FE" />
            </linearGradient>

            {/* Neon Glow Filter */}
            <filter id="whale-glow" x="-30%" y="-30%" width="160%" height="160%">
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
                  stroke = "#20C5FE";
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
              const squadColor = SQUAD_COLORS[node.member.diretoria] || DEFAULT_SQUAD_COLOR;

              return (
                <g
                  key={node.id}
                  opacity={nodeOpacity}
                  className="cursor-pointer transition-opacity duration-150 outline-none focus:outline-none focus:ring-0 select-none"
                  style={{ WebkitTapHighlightColor: "transparent", outline: "none" }}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNodeClick(node.id);
                  }}
                  aria-label={`${node.member.name} - ${node.member.role}`}
                >
                  {/* Outer pulse ring on focused node */}
                  {isFocused && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={radius + 6}
                      fill="none"
                      stroke={squadColor.stroke}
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
                      stroke={squadColor.stroke}
                      strokeWidth={1.6}
                      opacity={0.7}
                    />
                  )}

                  {/* Dark backing base */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={radius}
                    fill="#001420"
                  />

                  {/* Member Photo */}
                  <image
                    href={node.member.picture}
                    x={pos.x - radius}
                    y={pos.y - radius}
                    width={radius * 2}
                    height={radius * 2}
                    clipPath={`url(#clip-${node.id})`}
                    preserveAspectRatio="xMidYMid slice"
                  />

                  {/* Outer Ring */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={radius}
                    fill="none"
                    stroke={isFocused ? "#ffffff" : squadColor.stroke}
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
      <div className="w-full flex justify-center items-center h-[76px] mt-2">
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="w-full max-w-[420px] p-2.5 px-3.5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_24px_rgba(32,197,254,0.2)] flex items-center justify-between gap-3 z-20 min-h-[60px]"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div
                  className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 shadow-[0_0_12px_rgba(32,197,254,0.35)] transition-colors duration-200"
                  style={{
                    borderColor: selectedSquadColor.stroke,
                  }}
                >
                  <Image
                    src={selectedNode.member.picture}
                    alt={selectedNode.member.name}
                    fill
                    sizes="40px"
                    className="object-cover transition-opacity duration-200"
                  />
                </div>
                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-semibold text-white truncate">
                      {selectedNode.member.name}
                    </h4>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold transition-colors duration-200"
                      style={{
                        backgroundColor: selectedSquadColor.bg,
                        color: selectedSquadColor.text,
                        borderColor: selectedSquadColor.stroke,
                        borderWidth: 1,
                      }}
                    >
                      {selectedNode.member.diretoria}
                    </span>
                  </div>
                  <p className="text-xs text-cyan-300/90 truncate mt-0.5 font-medium">
                    {selectedNode.member.role.replace(/\s*\([^)]*\)/, "").trim()}
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (timerRef.current) clearTimeout(timerRef.current);
                  setSelectedNodeId(null);
                }}
                aria-label={t.whaleNetwork?.close || "Fechar card"}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all text-xs"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
