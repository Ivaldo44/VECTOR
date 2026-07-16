import React, { useMemo } from "react";
import { motion } from "framer-motion";

export default function LabLiquidAnimation() {
  // Generate stable mock demand priority nodes for the GUT matrix representation
  const nodes = useMemo(() => {
    const arr = [];
    const matrixLabels = [
      { label: "G:5", desc: "Extremamente Grave", type: "gravity", severity: "high" },
      { label: "U:5", desc: "Imediata", type: "urgency", severity: "high" },
      { label: "T:5", desc: "Piorará Rapidamente", type: "trend", severity: "high" },
      { label: "G:4", desc: "Muito Grave", type: "gravity", severity: "medium-high" },
      { label: "U:4", desc: "Urgente", type: "urgency", severity: "medium-high" },
      { label: "T:4", desc: "Piorará a Curto Prazo", type: "trend", severity: "medium-high" },
      { label: "G:3", desc: "Grave", type: "gravity", severity: "medium" },
      { label: "U:3", desc: "O Mais Rápido Possível", type: "urgency", severity: "medium" },
      { label: "T:3", desc: "Piorará a Médio Prazo", type: "trend", severity: "medium" },
      { label: "G:2", desc: "Pouco Grave", type: "gravity", severity: "low" },
      { label: "U:2", desc: "Pode Esperar", type: "urgency", severity: "low" },
      { label: "T:2", desc: "Piorará a Longo Prazo", type: "trend", severity: "low" },
    ];

    for (let i = 0; i < 18; i++) {
      const config = matrixLabels[i % matrixLabels.length];
      const sizeWidth = 55 + (i % 3) * 10; // Capsule width
      const left = 10 + (i * 23) % 81; // Balanced horizontal distribution (10% to 91%)
      const duration = 12 + (i * 4) % 15; // Drift duration (12s to 27s for serene flow)
      const delay = (i * 1.7) % 12; // Balanced stagger delay
      
      // Select priority colors based on severity
      let colorBg = "rgba(16, 185, 129, 0.08)"; // Green base (low)
      let colorBorder = "rgba(16, 185, 129, 0.25)";
      let textColor = "rgba(16, 185, 129, 0.7)";
      
      if (config.severity === "high") {
        colorBg = "rgba(234, 88, 12, 0.08)"; // Orange-red (high)
        colorBorder = "rgba(234, 88, 12, 0.25)";
        textColor = "rgba(234, 88, 12, 0.75)";
      } else if (config.severity === "medium-high") {
        colorBg = "rgba(242, 146, 34, 0.08)"; // Orange (medium-high)
        colorBorder = "rgba(242, 146, 34, 0.25)";
        textColor = "rgba(242, 146, 34, 0.75)";
      } else if (config.severity === "medium") {
        colorBg = "rgba(234, 179, 8, 0.08)"; // Yellow (medium)
        colorBorder = "rgba(234, 179, 8, 0.25)";
        textColor = "rgba(202, 138, 4, 0.75)";
      }

      const horizontalWiggle = 20 + (i % 3) * 20; // 20px to 60px sweep sway

      arr.push({
        id: i,
        label: config.label,
        desc: config.desc,
        width: sizeWidth,
        left: `${left}%`,
        duration,
        delay,
        colorBg,
        colorBorder,
        textColor,
        wiggle: horizontalWiggle,
      });
    }
    return arr;
  }, []);

  // Structural vector grid lines or background paths
  const vectorPaths = useMemo(() => {
    return [
      { d: "M 0 100 Q 250 80 500 120 T 1000 90", delay: 1, duration: 25, color: "rgba(234, 88, 12, 0.04)" },
      { d: "M 0 300 Q 300 350 600 280 T 1000 320", delay: 3, duration: 30, color: "rgba(242, 146, 34, 0.03)" },
      { d: "M 0 500 Q 200 450 500 520 T 1000 480", delay: 5, duration: 28, color: "rgba(16, 185, 129, 0.04)" },
    ];
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Sleek coordinate grid reflecting a vector graph layout */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-30" />

      {/* Drifting background vector paths */}
      <svg className="absolute inset-0 w-full h-full opacity-60">
        {vectorPaths.map((path, idx) => (
          <motion.path
            key={`path-${idx}`}
            d={path.d}
            fill="none"
            stroke={path.color}
            strokeWidth="2"
            strokeLinecap="round"
            animate={{
              d: [
                path.d,
                path.d.replace("120", "150").replace("280", "250").replace("520", "550"),
                path.d
              ]
            }}
            transition={{
              duration: path.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: path.delay
            }}
          />
        ))}
      </svg>

      {/* Floating GUT Priority Capsules rising slowly */}
      {nodes.map((node) => (
        <motion.div
          key={`node-${node.id}`}
          className="absolute rounded-full border flex items-center justify-center px-3 py-1 font-mono text-[10px] font-extrabold shadow-sm backdrop-blur-[1px]"
          style={{
            width: node.width,
            height: 26,
            left: node.left,
            bottom: "-40px",
            backgroundColor: node.colorBg,
            borderColor: node.colorBorder,
            color: node.textColor,
            boxShadow: `0 2px 8px ${node.colorBg}`,
          }}
          animate={{
            y: [0, -1100], // Smooth slow rise
            x: [0, node.wiggle, -node.wiggle, node.wiggle / 2, 0], // Sinuous priority trajectory
            opacity: [0, 1, 1, 0.7, 0], // Smooth fade in and out
            rotate: [0, 8, -8, 4, 0],
          }}
          transition={{
            duration: node.duration,
            repeat: Infinity,
            delay: node.delay,
            ease: "easeInOut",
          }}
        >
          <span className="tracking-widest">{node.label}</span>
        </motion.div>
      ))}

      {/* Dynamic light sweep gradient overlay */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-emerald-500/5 via-transparent to-transparent blur-xl pointer-events-none" 
      />
    </div>
  );
}
