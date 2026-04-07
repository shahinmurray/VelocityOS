"use client";

import { useMemo } from "react";
import { scaleLinear } from "d3-scale";
import { motion } from "framer-motion";
import { NodeProgress, SkillNode } from "@/types/domain";

export function SkillTreeGraph({
  nodes,
  progress,
  onStart,
  onComplete
}: {
  nodes: SkillNode[];
  progress: Record<string, NodeProgress>;
  onStart: (id: string) => void;
  onComplete: (id: string) => void;
}) {
  const xScale = useMemo(() => scaleLinear().domain([0, 1240]).range([80, 1560]), []);
  const yScale = useMemo(() => scaleLinear().domain([80, 700]).range([60, 560]), []);

  return (
    <div className="coach-card overflow-x-auto">
      <svg viewBox="0 0 1640 620" className="min-w-[1200px]">
        {nodes.flatMap((node) =>
          node.prerequisiteIds.map((req) => {
            const from = nodes.find((n) => n.id === req);
            if (!from) return null;
            return (
              <line
                key={`${req}-${node.id}`}
                x1={xScale(from.position.x)}
                y1={yScale(from.position.y)}
                x2={xScale(node.position.x)}
                y2={yScale(node.position.y)}
                stroke="#D4D4CF"
                strokeWidth={1.5}
              />
            );
          })
        )}
        {nodes.map((node) => {
          const status = progress[node.id]?.status ?? "locked";
          const color =
            status === "completed" ? "#4A7C59" : status === "in_progress" ? "#C4A35A" : status === "locked" ? "#D4D4CF" : "#2C2C2C";
          return (
            <motion.g
              key={node.id}
              whileHover={{ scale: 1.04 }}
              className="cursor-pointer"
              onClick={() => {
                if (status === "locked") return;
                if (status === "available") onStart(node.id);
                else onComplete(node.id);
              }}
            >
              <circle
                cx={xScale(node.position.x)}
                cy={yScale(node.position.y)}
                r={26}
                fill={status === "locked" ? "#FAFAF9" : color}
                stroke={color}
                strokeDasharray={status === "locked" ? "4 4" : "0"}
              />
              <text x={xScale(node.position.x)} y={yScale(node.position.y) + 4} textAnchor="middle" fontSize="10" fill={status === "locked" ? "#A3A3A0" : "#FFFFFF"}>
                {node.xpRequired}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
