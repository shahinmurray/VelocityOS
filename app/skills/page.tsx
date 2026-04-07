"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import ReactMarkdown from "react-markdown";
import {
  BarChart3,
  Calculator,
  Calendar,
  Check,
  CheckSquare,
  ClipboardList,
  Columns,
  Compass,
  Crown,
  ExternalLink,
  GitPullRequest,
  Globe,
  Handshake,
  HeartHandshake,
  Lock,
  Layout,
  Lightbulb,
  List,
  ListFilter,
  Map as MapIcon,
  MessageCircle,
  Mic,
  Network,
  Package,
  Presentation,
  RefreshCw,
  Rocket,
  Search,
  Shield,
  Layers,
  Timer,
  Users,
  Book,
  BookOpen,
  Play,
  Wrench
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NavShell } from "@/components/nav-shell";
import { SKILL_NODES } from "@/data/skill-nodes";
import type { SkillNode } from "@/types/domain";
import { useAppStore } from "@/store/useAppStore";

const CANVAS_W = 1200;
const CANVAS_H = 800;

function branchColorVar(branch: SkillNode["branch"]): string {
  if (branch === "scrum") return "var(--success)";
  if (branch === "roles") return "var(--progress)";
  if (branch === "flow") return "var(--accent)";
  // root/capstone belong to the neutral charcoal family in this v1 visual system.
  return "var(--accent)";
}

function radiusForNodeSize(nodeSize: SkillNode["nodeSize"]) {
  return nodeSize === "large" ? 32 : 22;
}

function edgePoint(centerX: number, centerY: number, radius: number, targetX: number, targetY: number) {
  const angle = Math.atan2(targetY - centerY, targetX - centerX);
  return {
    x: centerX + radius * Math.cos(angle),
    y: centerY + radius * Math.sin(angle)
  };
}

type IconComponent = ComponentType<{
  size?: number | string;
  color?: string;
  x?: number | string;
  y?: number | string;
  className?: string;
}>;

function iconComponentByName(name: string): IconComponent {
  const map: Record<string, IconComponent> = {
    Compass,
    Layout,
    Timer,
    ClipboardList,
    MessageCircle,
    Presentation,
    RefreshCw,
    Mic,
    Calendar,
    Layers,
    Crown,
    Shield,
    Users,
    Handshake,
    ListFilter,
    CheckSquare,
    Lightbulb,
    Network,
    HeartHandshake,
    Search,
    List,
    Package,
    Map: MapIcon,
    GitPullRequest,
    Columns,
    Rocket,
    BarChart3,
    Globe,
    Calculator
  };
  return map[name] ?? Search;
}

export default function SkillsPage() {
  const treeContainerRef = useRef<HTMLDivElement | null>(null);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SkillNode | null>(null);

  const [resourceExpanded, setResourceExpanded] = useState<Record<string, boolean>>({});

  const progress = useAppStore((s) => s.nodeProgress);
  const assessmentResult = useAppStore((s) => s.assessmentResult);
  const completeNode = useAppStore((s) => s.completeNode);

  const [tooltip, setTooltip] = useState<{ id: string; x: number; y: number; below: boolean } | null>(null);
  const [hoverNodeId, setHoverNodeId] = useState<string | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const t = setTimeout(() => {
      const container = treeContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const top = window.scrollY + rect.top + rect.height - window.innerHeight + 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    }, 0);
    return () => clearTimeout(t);
  }, [isMobile]);

  /** Desktop SVG uses curated positions from `data/skill-nodes` (crossing-free layout). */
  const visibleNodes = useMemo(() => SKILL_NODES, []);

  const nodesById = useMemo(() => Object.fromEntries(visibleNodes.map((n) => [n.id, n])), [visibleNodes]);

  const activeAncestorIds = useMemo(() => {
    if (!hoverNodeId) return new Set<string>();
    const out = new Set<string>();
    const visit = (id: string) => {
      if (out.has(id)) return;
      out.add(id);
      const node = nodesById[id];
      if (!node) return;
      for (const p of node.prerequisiteIds) visit(p);
    };
    visit(hoverNodeId);
    return out;
  }, [hoverNodeId, nodesById]);

  const branchT1 = useMemo(() => {
    const getTier1 = (branch: SkillNode["branch"]) =>
      visibleNodes
        .filter((n) => n.branch === branch && n.tier === 1)
        .sort((a, b) => a.position.y - b.position.y);
    return {
      scrum: getTier1("scrum"),
      roles: getTier1("roles"),
      flow: getTier1("flow")
    };
  }, [visibleNodes]);

  const panToNode = (nodeId: string) => {
    const node = nodesById[nodeId];
    const container = treeContainerRef.current;
    if (!node || !container) return;
    const rect = container.getBoundingClientRect();
    const svgHeightPx = container.clientWidth * (CANVAS_H / CANVAS_W);
    const nodeTopOnPage = window.scrollY + rect.top + (node.position.y / CANVAS_H) * svgHeightPx;
    window.scrollTo({ top: Math.max(0, nodeTopOnPage - window.innerHeight * 0.6), behavior: "smooth" });
  };

  const nodeStatus = (id: string) => progress[id]?.status ?? "locked";
  const nodeXp = (id: string) => progress[id]?.xpEarned ?? 0;
  const hasAssessment = Boolean(assessmentResult);

  const branches = useMemo(
    () => [
      { key: "scrum" as const, label: "SCRUM FRAMEWORK" },
      { key: "roles" as const, label: "ROLES & COLLABORATION" },
      { key: "flow" as const, label: "FLOW & IMPROVEMENT" }
    ],
    []
  );

  const renderDesktop = () => (
    <div id="skill-tree-container" ref={treeContainerRef} className="relative w-full max-w-full overflow-x-hidden">
      {!hasAssessment && (
        <div className="mb-4 rounded-md border border-accent-soft bg-surface px-6 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-secondary">
              Your skill tree is waiting. Take the assessment to unlock your personalized path.
            </p>
            <a href="/assessment" className="rounded-lg bg-accent px-4 py-2 text-sm text-white">
              Take Assessment
            </a>
          </div>
        </div>
      )}
      <div
        className="relative w-full rounded-md bg-surface-elevated"
      >
        <svg
          viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
          preserveAspectRatio="xMidYMin meet"
          width="100%"
          className="block w-full select-none"
        >
          <defs>
            <linearGradient id="capstoneGrad" x1="600" y1="80" x2="600" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--success)" />
              <stop offset="50%" stopColor="var(--progress)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g>
            {/* Branch labels */}
            {branches.map((b) => {
              const t1 = branchT1[b.key];
              if (t1.length === 0) return null;
              const x = t1.reduce((acc, n) => acc + n.position.x, 0) / t1.length;
              const y = Math.max(...t1.map((n) => n.position.y)) + 48;
              return (
                <text
                  key={b.key}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  fontSize={11}
                  letterSpacing={2}
                  fill={branchColorVar(b.key as SkillNode["branch"])}
                  fillOpacity={0.5}
                  style={{ fontFamily: "var(--font-mono)", textTransform: "uppercase" }}
                >
                  {b.label}
                </text>
              );
            })}

            {/* Trunk (root -> branch separation) */}
            {(() => {
              const root = nodesById["agile-mindset"];
              if (!root) return null;
              const rootX = root.position.x;
              const rootY = root.position.y;

              const rootRadius = radiusForNodeSize(root.nodeSize);
              const trunkStart = { x: rootX, y: rootY - rootRadius };

              const makeTrunk = (tier1: SkillNode[], gradId: "trunkScrum" | "trunkRoles" | "trunkFlow") => {
                if (!tier1.length) return null;
                const sorted = tier1.slice().sort((a, b) => a.position.x - b.position.x);
                const middleIndex = Math.floor((sorted.length - 1) / 2);
                const entryX =
                  sorted.length % 2 === 1
                    ? sorted[middleIndex].position.x
                    : (sorted[middleIndex].position.x + sorted[middleIndex + 1].position.x) / 2;
                const entryY = sorted.reduce((acc, n) => acc + n.position.y, 0) / sorted.length;

                const allLocked = tier1.every((n) => nodeStatus(n.id) === "locked");
                const active = tier1.some((n) => activeAncestorIds.has(n.id));
                const branchColor = gradId === "trunkScrum" ? "var(--success)" : gradId === "trunkRoles" ? "var(--progress)" : "var(--accent)";

                return (
                  <g>
                    {active && (
                      <line
                        x1={trunkStart.x}
                        y1={trunkStart.y}
                        x2={entryX}
                        y2={entryY}
                        stroke={branchColor}
                        strokeWidth={2.5}
                        opacity={0.3}
                        filter="url(#glow)"
                      />
                    )}
                    <line
                      x1={trunkStart.x}
                      y1={trunkStart.y}
                      x2={entryX}
                      y2={entryY}
                      stroke={branchColor}
                      strokeWidth={active ? 2.5 : 1.5}
                      strokeOpacity={active ? 1 : allLocked ? 0.3 : 0.6}
                      strokeDasharray={allLocked ? "6 4" : "none"}
                    />

                    {sorted.length > 1 &&
                      sorted.map((n) => {
                        const nodeRadius = radiusForNodeSize(n.nodeSize);
                        const nodeEdge = edgePoint(n.position.x, n.position.y, nodeRadius, entryX, entryY);
                        const nodeActive = activeAncestorIds.has(n.id);
                        return (
                          <g key={`trunk-entry-${n.id}`}>
                            {nodeActive && (
                              <line
                                x1={entryX}
                                y1={entryY}
                                x2={nodeEdge.x}
                                y2={nodeEdge.y}
                                stroke={branchColor}
                                strokeWidth={2.5}
                                opacity={0.3}
                                filter="url(#glow)"
                              />
                            )}
                            <line
                              x1={entryX}
                              y1={entryY}
                              x2={nodeEdge.x}
                              y2={nodeEdge.y}
                              stroke={branchColor}
                              strokeWidth={nodeActive ? 2.5 : 1.25}
                              strokeOpacity={nodeActive ? 1 : allLocked ? 0.25 : 0.55}
                              strokeDasharray={allLocked ? "6 4" : "none"}
                            />
                          </g>
                        );
                      })}
                  </g>
                );
              };

              return (
                <>
                  {makeTrunk(branchT1.scrum, "trunkScrum")}
                  {makeTrunk(branchT1.roles, "trunkRoles")}
                  {makeTrunk(branchT1.flow, "trunkFlow")}
                </>
              );
            })()}

            {/* Connection lines (derived from prerequisite graph) */}
            {visibleNodes.map((node) =>
              node.prerequisiteIds.map((reqId) => {
                const parent = nodesById[reqId];
                if (!parent) return null;
                // Only render edges if both ends are in the current visible set.
                if (!visibleNodes.some((n) => n.id === parent.id) || !visibleNodes.some((n) => n.id === node.id)) return null;
                if (parent.branch === "root" && node.tier === 1) return null;

                const childStatus = nodeStatus(node.id);
                const unlocked = childStatus !== "locked";
                const x1 = parent.position.x;
                const y1 = parent.position.y;
                const x2 = node.position.x;
                const y2 = node.position.y;
                const highlight = hoverNodeId !== null && activeAncestorIds.has(parent.id) && activeAncestorIds.has(node.id);
                const branch = node.branch;
                const branchColor = branchColorVar(branch);

                const siblings = visibleNodes
                  .filter((n) => n.prerequisiteIds.includes(reqId) && !(parent.branch === "root" && n.tier === 1))
                  .sort((a, b) => a.position.x - b.position.x || a.id.localeCompare(b.id));
                const siblingIndex = Math.max(0, siblings.findIndex((s) => s.id === node.id));
                const siblingSpread = (siblingIndex - (siblings.length - 1) / 2) * 4;

                const parentRadius = radiusForNodeSize(parent.nodeSize);
                const childRadius = radiusForNodeSize(node.nodeSize);
                const parentEdge = edgePoint(x1, y1, parentRadius, x2 + siblingSpread, y2);
                const childEdge = edgePoint(x2, y2, childRadius, x1 + siblingSpread, y1);

                return (
                  <g key={`${reqId}-${node.id}`}>
                    {highlight && (
                      <line
                        x1={parentEdge.x}
                        y1={parentEdge.y}
                        x2={childEdge.x}
                        y2={childEdge.y}
                        stroke={branchColor}
                        strokeWidth={2.5}
                        opacity={0.3}
                        filter="url(#glow)"
                      />
                    )}
                    <line
                      x1={parentEdge.x}
                      y1={parentEdge.y}
                      x2={childEdge.x}
                      y2={childEdge.y}
                      stroke={unlocked ? branchColor : "var(--locked)"}
                      strokeWidth={highlight ? 2.5 : unlocked ? 2 : 1.5}
                      strokeDasharray={unlocked ? "0" : "6 4"}
                      opacity={highlight ? 1 : unlocked ? 0.8 : 0.4}
                    />
                  </g>
                );
              })
            )}

            {/* Nodes */}
            {visibleNodes.map((node) => {
              const status = nodeStatus(node.id);
              const xp = nodeXp(node.id);
              const pct = node.xpRequired ? Math.min(1, xp / node.xpRequired) : 0;

              const locked = status === "locked";
              const completed = status === "completed";
              const inProgress = status === "in_progress";

              const radius = radiusForNodeSize(node.nodeSize);
              const branchColor = branchColorVar(node.branch);
              const iconColor =
                node.branch === "root" ? "var(--accent)" : node.branch === "capstone" ? "var(--accent)" : branchColor;
              const borderStroke =
                node.branch === "capstone"
                  ? "url(#capstoneGrad)"
                  : node.branch === "root"
                    ? "var(--accent)"
                    : branchColor;

              const fill = completed ? branchColor : locked ? "var(--surface-elevated)" : "var(--surface)";
              const stroke = locked ? "var(--locked)" : completed ? borderStroke : borderStroke;
              const strokeDasharray = locked ? "6 4" : "0";
              const strokeWidth = locked ? 1.5 : completed ? 2 : inProgress ? 2.5 : 2;

              const iconSize = node.nodeSize === "large" ? 20 : 18;
              const iconX = node.position.x - iconSize / 2;
              const iconY = node.position.y - iconSize / 2;
              const Icon = completed ? Check : iconComponentByName(node.icon);

              const showDoubleRing = node.nodeSize === "large";
              const innerRadius = Math.max(0, radius - 5);
              const ringR = Math.max(0, radius - 6);
              const ringC = 2 * Math.PI * ringR;
              const ringDashOffset = ringC * (1 - pct);
              const isAvailable = status === "available";

              return (
                <g
                  key={node.id}
                  onMouseEnter={(e) => {
                    const containerRect = treeContainerRef.current?.getBoundingClientRect();
                    const left = containerRect?.left ?? 0;
                    const top = containerRect?.top ?? 0;
                    const x = e.clientX - left;
                    const y = e.clientY - top;
                    setTooltip({ id: node.id, x, y, below: y < 90 });
                    setHoverNodeId(node.id);
                  }}
                  onMouseLeave={() => {
                    setTooltip(null);
                    setHoverNodeId(null);
                  }}
                  onClick={(e) => {
                    const statusNow = nodeStatus(node.id);
                    const isRoot = node.id === "agile-mindset" || node.branch === "root";
                    const blockedPreAssessment = !hasAssessment && !isRoot && statusNow === "locked";
                    if (blockedPreAssessment) {
                      const containerRect = treeContainerRef.current?.getBoundingClientRect();
                      const left = containerRect?.left ?? 0;
                      const top = containerRect?.top ?? 0;
                      const x = e.clientX - left;
                      const y = e.clientY - top;
                      setTooltip({ id: node.id, x, y, below: y < 90 });
                      setHoverNodeId(node.id);
                      return;
                    }
                    if (statusNow === "locked") return;
                    setSelected(node);
                    panToNode(node.id);
                  }}
                  style={{ cursor: locked ? "default" : "pointer", opacity: locked ? 0.7 : 1 }}
                >
                  {node.id === "agile-mindset" && hoverNodeId ? (
                    <circle
                      cx={node.position.x}
                      cy={node.position.y}
                      r={radius + 6}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={2}
                      strokeOpacity={0.55}
                      filter="url(#glow)"
                    />
                  ) : null}
                  {/* Outer ring */}
                  <circle
                    cx={node.position.x}
                    cy={node.position.y}
                    r={radius}
                    fill={fill}
                    fillOpacity={completed ? 0.15 : 1}
                    stroke={stroke}
                    strokeDasharray={strokeDasharray}
                    strokeWidth={strokeWidth}
                    className={isAvailable ? "skill-pulse" : undefined}
                  />

                  {/* Double ring for large keystones + root/capstone */}
                  {showDoubleRing && (
                    <circle
                      cx={node.position.x}
                      cy={node.position.y}
                      r={innerRadius}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={2}
                      opacity={locked ? 0.6 : 1}
                    />
                  )}

                  {/* Lock badge */}
                  {locked && (
                    <>
                      <circle cx={node.position.x + radius - 10} cy={node.position.y + radius - 10} r={8} fill="var(--surface)" />
                      <Lock size={10} color="var(--text-muted)" x={node.position.x + radius - 15} y={node.position.y + radius - 13} />
                    </>
                  )}

                  {inProgress && (
                    <>
                      <circle
                        cx={node.position.x}
                        cy={node.position.y}
                        r={ringR}
                        fill="none"
                        stroke={branchColor}
                        strokeOpacity={0.3}
                        strokeWidth={3}
                      />
                      <circle
                        cx={node.position.x}
                        cy={node.position.y}
                        r={ringR}
                        fill="none"
                        stroke={branchColor}
                        strokeWidth={3}
                        strokeDasharray={`${ringC} ${ringC}`}
                        strokeDashoffset={ringDashOffset}
                        strokeLinecap="round"
                        transform={`rotate(-90 ${node.position.x} ${node.position.y})`}
                        className="skill-pulse"
                      />
                    </>
                  )}

                  {completed && (
                    <Check
                      size={iconSize}
                      color={iconColor}
                      x={iconX}
                      y={iconY}
                    />
                  )}

                  {/* Node icon (not shown on completed because it is already the check mark above) */}
                  {!completed && (
                    <g transform={`translate(${iconX}, ${iconY})`}>
                      <Icon size={iconSize} color={locked ? "var(--locked)" : iconColor} />
                    </g>
                  )}
                </g>
              );
            })}

          </g>
        </svg>

        {/* Tooltip */}
        <AnimatePresence>
          {tooltip && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeOut" } }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="pointer-events-none absolute z-20 rounded-[12px] bg-surface px-4 py-3 text-xs text-text-secondary"
              style={{
                left: tooltip.x,
                top: tooltip.below ? tooltip.y + 14 : tooltip.y - 12,
                maxWidth: 240,
                transform: tooltip.below ? "translateX(-50%)" : "translate(-50%, -100%)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
              }}
            >
              {(() => {
                const n = nodesById[tooltip.id];
                const st = nodeStatus(tooltip.id);
                const prereqId = n?.prerequisiteIds?.[0];
                const prereqTitle = prereqId ? nodesById[prereqId]?.title : null;
                const statusLine =
                  st === "available"
                    ? "Available"
                    : st === "in_progress"
                      ? `In Progress — ${nodeXp(tooltip.id)}/${n?.xpRequired ?? 0} XP`
                      : st === "completed"
                        ? "Completed"
                        : !hasAssessment
                          ? "Take the assessment to unlock your path"
                          : `Locked — requires ${prereqTitle ?? "a prerequisite"}`;

                const branchColor = n ? branchColorVar(n.branch) : "var(--accent)";

                return (
                  <>
                    <div className="text-[14px] font-semibold text-text-primary">{n?.title}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span
                        className="rounded px-2 py-1 text-[11px]"
                        style={{
                          backgroundColor: `color-mix(in oklab, ${branchColor} 10%, white)`,
                          color: branchColor
                        }}
                      >
                        {n ? `Tier ${n.tier}` : ""}
                      </span>
                      {n && (
                        <span className="rounded bg-accent-soft px-2 py-1 text-[11px] text-text-secondary">
                          {n.category}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 text-sm text-text-secondary">{statusLine}</div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <motion.aside
            initial={{ x: 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 24, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-y-0 right-0 z-30 w-full max-w-md overflow-y-auto border-l border-accent-soft bg-surface p-6 shadow-soft"
          >
            <button onClick={() => setSelected(null)} className="text-sm text-text-secondary">
              Close
            </button>

            <h2 className="mt-3 text-2xl font-medium">{selected.title}</h2>
            <div className="mt-2 flex gap-2 text-xs">
              <span className="rounded bg-accent-soft px-2 py-1">Tier {selected.tier}</span>
              <span className="rounded bg-accent-soft px-2 py-1">{selected.category}</span>
            </div>

            <div className="mt-4">
              <p className="text-sm text-text-secondary">
                {nodeXp(selected.id)} / {selected.xpRequired} XP
              </p>
              <div className="mt-2 h-2 rounded-full bg-accent-soft">
                <div
                  className="h-2 rounded-full bg-progress"
                  style={{ width: `${Math.min(100, (nodeXp(selected.id) / selected.xpRequired) * 100)}%` }}
                />
              </div>
            </div>

            <div className="mt-5 rounded-md bg-surface-elevated p-4">
              <h3 className="text-sm font-medium text-text-primary">Learning</h3>
              <div className="mt-2 prose prose-sm">
                <ReactMarkdown>{selected.contentMarkdown}</ReactMarkdown>
              </div>
            </div>

            {/* Complete node */}
            {nodeStatus(selected.id) !== "completed" && nodeXp(selected.id) >= selected.xpRequired && (
              <div className="mt-5">
                <button onClick={() => completeNode(selected.id)} className="mt-4 w-full rounded-lg bg-success px-4 py-3 text-sm text-white">
                  Complete this node
                </button>
              </div>
            )}


            {/* Prerequisites */}
            <div className="mt-5">
              <p className="text-xs uppercase tracking-wide text-text-muted">Prerequisites</p>
              {selected.prerequisiteIds.length === 0 ? (
                <div className="mt-2 text-sm text-text-secondary">None</div>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.prerequisiteIds.map((pid) => {
                    const node = nodesById[pid];
                    if (!node) return null;
                    return (
                      <button
                        key={pid}
                        onClick={() => {
                          panToNode(pid);
                          setSelected(node);
                        }}
                        className="rounded-md border border-accent-soft bg-white px-2 py-1 text-xs text-text-secondary"
                      >
                        {node.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Resources */}
            <div className="mt-6">
              <div className="border-t border-accent-soft pt-4">
                <h3 className="text-sm font-medium">Go Deeper</h3>
              </div>

              <div className="mt-3 space-y-3">
                {selected.resources.map((r, idx) => {
                  if (r.source === "in-app") {
                    const expanded = resourceExpanded[`${selected.id}-${r.title}-${idx}`] ?? false;
                    return (
                      <div key={r.title + idx} className="rounded-md bg-surface-elevated p-3">
                        <button
                          className="w-full text-left text-sm font-medium text-text-primary"
                          onClick={() => setResourceExpanded((prev) => ({ ...prev, [`${selected.id}-${r.title}-${idx}`]: !expanded }))}
                        >
                          {r.title} <span className="text-text-muted">{expanded ? "−" : "+"}</span>
                        </button>
                        {expanded && (
                          <div className="mt-2 prose prose-sm">
                            <ReactMarkdown>{r.contentMarkdown ?? ""}</ReactMarkdown>
                          </div>
                        )}
                      </div>
                    );
                  }

                  const Icon =
                    r.type === "video"
                      ? Play
                      : r.type === "book"
                        ? Book
                        : r.type === "tool"
                          ? Wrench
                          : BookOpen;
                  return (
                    <div key={r.title + idx} className="rounded-md bg-surface-elevated p-3">
                      <div className="flex items-start justify-between gap-2">
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-focus hover:underline"
                        >
                          {r.title}
                        </a>
                        <ExternalLink size={14} className="text-text-muted" />
                      </div>
                      <div className="mt-1 text-xs text-text-muted">
                        <Icon size={14} className="inline-block align-[-2px]" /> {r.type}
                        {r.author ? ` · ${r.author}` : ""}
                      </div>
                      <div className="mt-2 text-sm text-text-secondary">{r.description}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );

  const renderMobile = () => {
    const root = nodesById["agile-mindset"];
    const capstone = nodesById["organizational-agility"];

    const MobileNodeCard = ({ node }: { node: SkillNode }) => {
      const st = nodeStatus(node.id);
      const xp = nodeXp(node.id);
      const locked = st === "locked";
      const completed = st === "completed";
      const inProgress = st === "in_progress";

      const borderColor =
        node.branch === "root" || node.branch === "capstone" ? "var(--accent)" : branchColorVar(node.branch);
      const Icon = completed ? Check : iconComponentByName(node.icon);

      const statusBadge =
        locked
          ? "Locked"
          : completed
            ? "Completed"
            : inProgress
              ? `In Progress (${xp}/${node.xpRequired})`
              : "Available";

      const isKeystone = node.nodeSize === "large" && node.branch !== "root" && node.branch !== "capstone";

      return (
        <button
          onClick={() => setSelected(node)}
          className="w-full rounded-md border border-accent-soft bg-white p-3 text-left"
          style={isKeystone ? { borderLeft: `4px solid ${borderColor}`, paddingLeft: 16 } : undefined}
        >
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-full border"
              style={{
                borderColor: locked ? "var(--locked)" : borderColor,
                background: locked ? "var(--surface-elevated)" : "white"
              }}
            >
              <Icon size={18} color={locked ? "var(--locked)" : borderColor} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-text-primary">{node.title}</div>
              <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                <span className="rounded bg-accent-soft px-2 py-1 text-text-secondary">Tier {node.tier}</span>
                <span className="rounded bg-accent-soft px-2 py-1" style={{ color: locked ? "var(--text-muted)" : borderColor }}>
                  {statusBadge}
                </span>
              </div>
            </div>
          </div>
        </button>
      );
    };

    const branchOrder: Array<SkillNode["branch"]> = ["scrum", "roles", "flow"];

    const BranchSection = ({ branch }: { branch: SkillNode["branch"] }) => {
      const label = branch === "scrum" ? "Scrum Framework" : branch === "roles" ? "Roles & Collaboration" : "Flow & Improvement";
      const accent = branchColorVar(branch);
      const nodes = SKILL_NODES.filter((n) => n.branch === branch).sort((a, b) => a.tier - b.tier);

      return (
        <details className="rounded-lg border border-accent-soft bg-surface p-3" open={branch === "scrum"}>
          <summary className="cursor-pointer list-none">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
                <span className="text-sm font-medium text-text-primary">{label}</span>
              </div>
              <span className="text-text-muted">Show</span>
            </div>
          </summary>
          <div className="mt-3 space-y-2">
            {nodes.map((n) => (
              <MobileNodeCard key={n.id} node={n} />
            ))}
          </div>
        </details>
      );
    };

    return (
      <div className="space-y-4">
        {root && <MobileNodeCard node={root} />}
        {branchOrder.map((b) => (
          <BranchSection key={b} branch={b} />
        ))}
        {capstone && <MobileNodeCard node={capstone} />}
      </div>
    );
  };

  return (
    <NavShell>
      <div className="space-y-4">
        <section className="coach-card">
          <h1 className="text-2xl font-medium">Skill Tree</h1>
          <p className="mt-2 text-text-secondary">Unlock practical agile capabilities one practice at a time.</p>

          <div className="mt-4 flex items-center gap-2 rounded-md border border-accent-soft bg-surface-elevated px-3 py-2">
            <Search size={14} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search nodes"
              className="w-full bg-transparent text-sm outline-none"
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                const q = search.trim().toLowerCase();
                if (!q) return;
                const match = SKILL_NODES.find((n) => n.title.toLowerCase().includes(q));
                if (!match) return;
                setSelected(match);
                panToNode(match.id);
              }}
            />
          </div>
        </section>

        {isMobile ? renderMobile() : renderDesktop()}
      </div>
    </NavShell>
  );
}

