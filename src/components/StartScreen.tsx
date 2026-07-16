import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserPlus, LogIn } from "lucide-react";

interface StartScreenProps {
  onStart: (mode: "login" | "register") => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [step, setStep] = useState<"welcome" | "leaving_login" | "leaving_register">("welcome");

  const handleLoginClick = () => {
    if (step !== "welcome") return;
    setStep("leaving_login");
    setTimeout(() => {
      localStorage.setItem("vector_user_visited_before", "true");
      onStart("login");
    }, 600);
  };

  const handleCadastroClick = () => {
    if (step !== "welcome") return;
    setStep("leaving_register");
    setTimeout(() => {
      localStorage.setItem("vector_user_visited_before", "true");
      onStart("register");
    }, 600);
  };

  return (
    <motion.div 
      animate={{ 
        backgroundColor: step === "welcome" ? "#FAF9F6" : "#F4FAF6" 
      }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] overflow-hidden flex flex-col items-center justify-center select-none font-sans"
    >
      
      {/* -------------------------------------------------------------
          BACKGROUND ARTWORK & HIGH-TECH OVERLAYS
          ------------------------------------------------------------- */}

      {/* 1. Ambient Glowing Orbs (Premium modern overlay look with inverted colors) */}
      <motion.div 
        animate={{ 
          backgroundColor: step === "welcome" ? "#D1FAE5" : "#10B981",
          opacity: step === "welcome" ? 0.35 : 0.25,
          scale: step === "welcome" ? 1 : 1.25
        }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          backgroundColor: step === "welcome" ? "#FEF3C7" : "#65A630",
          opacity: step === "welcome" ? 0.25 : 0.2,
          scale: step === "welcome" ? 1 : 1.15
        }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full filter blur-[100px] pointer-events-none" 
      />

      {/* Modern Tech Matrix Grid Layer (Subtle tech overlay with inverted colors) */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="techGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <motion.path 
                d="M 40 0 L 0 0 0 40" 
                fill="none" 
                animate={{ stroke: step === "welcome" ? "rgba(7, 86, 24, 0.05)" : "rgba(16, 185, 129, 0.1)" }}
                strokeWidth="0.5" 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle 
                cx="0" 
                cy="0" 
                r="1" 
                animate={{ fill: step === "welcome" ? "rgba(7, 86, 24, 0.08)" : "rgba(16, 185, 129, 0.15)" }}
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#techGrid)" />
        </svg>
      </div>

      {/* 2. Halftone Dot Grid on the top-left */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 pointer-events-none">
        <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotPattern" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
              <motion.circle 
                cx="2" 
                cy="2" 
                r="1.5" 
                animate={{ fill: step === "welcome" ? "#BFD8C5" : "rgba(16, 185, 129, 0.2)" }} 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPattern)" />
        </svg>
      </div>

      {/* 3. Decorative Corner Brackets (Draw themselves in on entrance, with inverted transition colors) */}
      <div className="absolute top-12 left-12 hidden md:block pointer-events-none select-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <motion.path 
            d="M 0 0 L 30 0 M 0 0 L 0 30" 
            strokeWidth="1.5" 
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: 1,
              stroke: step === "welcome" ? "rgba(7, 86, 24, 0.3)" : "rgba(16, 185, 129, 0.5)"
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <motion.circle 
            cx="2" 
            cy="2" 
            r="2" 
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              fill: step === "welcome" ? "#65A630" : "#10B981"
            }}
            transition={{ delay: 1, duration: 0.3 }}
          />
        </svg>
      </div>
      <div className="absolute top-12 right-12 hidden md:block pointer-events-none select-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <motion.path 
            d="M 60 0 L 30 0 M 60 0 L 60 30" 
            strokeWidth="1.5" 
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: 1,
              stroke: step === "welcome" ? "rgba(7, 86, 24, 0.3)" : "rgba(16, 185, 129, 0.5)"
            }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
          />
          <motion.circle 
            cx="58" 
            cy="2" 
            r="2" 
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              fill: step === "welcome" ? "#65A630" : "#10B981"
            }}
            transition={{ delay: 1.15, duration: 0.3 }}
          />
        </svg>
      </div>
      <div className="absolute bottom-12 left-12 hidden md:block pointer-events-none select-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <motion.path 
            d="M 0 60 L 30 60 M 0 60 L 0 30" 
            strokeWidth="1.5" 
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: 1,
              stroke: step === "welcome" ? "rgba(7, 86, 24, 0.3)" : "rgba(16, 185, 129, 0.5)"
            }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
          <motion.circle 
            cx="2" 
            cy="58" 
            r="2" 
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              fill: step === "welcome" ? "#65A630" : "#10B981"
            }}
            transition={{ delay: 1.3, duration: 0.3 }}
          />
        </svg>
      </div>
      <div className="absolute bottom-12 right-12 hidden md:block pointer-events-none select-none">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <motion.path 
            d="M 60 60 L 30 60 M 60 60 L 60 30" 
            strokeWidth="1.5" 
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: 1,
              stroke: step === "welcome" ? "rgba(7, 86, 24, 0.3)" : "rgba(16, 185, 129, 0.5)"
            }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.45 }}
          />
          <motion.circle 
            cx="58" 
            cy="58" 
            r="2" 
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              fill: step === "welcome" ? "#65A630" : "#10B981"
            }}
            transition={{ delay: 1.45, duration: 0.3 }}
          />
        </svg>
      </div>

      {/* 4. Background Technology Circuit Lines drawing themselves */}
      <motion.svg 
        animate={{ color: step === "welcome" ? "rgba(7, 86, 24, 0.15)" : "rgba(16, 185, 129, 0.2)" }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 top-1/4 w-[280px] h-[350px] hidden lg:block pointer-events-none" 
        viewBox="0 0 280 350"
      >
        <motion.path
          d="M 0 60 L 120 60 L 180 120 L 180 240 L 220 280 L 280 280"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
        />
        <motion.circle
          cx="180"
          cy="120"
          r="3"
          fill="#10B981"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, duration: 0.3 }}
        />
        <motion.circle
          cx="280"
          cy="280"
          r="4.5"
          fill="#F58220"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2.4, duration: 0.3 }}
        />
      </motion.svg>

      <motion.svg 
        animate={{ color: step === "welcome" ? "rgba(7, 86, 24, 0.15)" : "rgba(245, 184, 46, 0.2)" }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-0 top-1/3 w-[280px] h-[350px] hidden lg:block pointer-events-none" 
        viewBox="0 0 280 350"
      >
        <motion.path
          d="M 280 60 L 160 60 L 100 120 L 100 240 L 60 280 L 0 280"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.4 }}
        />
        <motion.circle
          cx="100"
          cy="240"
          r="3"
          fill="#F5B82E"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.8, duration: 0.3 }}
        />
        <motion.circle
          cx="0"
          cy="280"
          r="4.5"
          fill="#10B981"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2.9, duration: 0.3 }}
        />
      </motion.svg>

      {/* 5. Interactive floating delicate particles using Framer Motion */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: i % 2 === 0 ? "8px" : "12px",
              height: i % 2 === 0 ? "8px" : "12px",
              backgroundColor: i % 3 === 0 ? "#65A630" : i % 3 === 1 ? "#F58220" : "#F5B82E",
              opacity: 0.25,
              left: `${15 + i * 14}%`,
              top: `${20 + (i * 11) % 60}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, i % 2 === 0 ? 15 : -15, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* 6. Abstract Network / Node Constellation on the top-right with flowing data signal packets */}
      <div className="absolute top-0 right-0 w-2/5 h-2/5 opacity-[0.7] pointer-events-none">
        <svg viewBox="0 0 400 300" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Subtle network lines with inverted transition colors */}
          <motion.line x1="280" y1="40" x2="350" y2="100" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 184, 46, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" />
          <motion.line x1="350" y1="100" x2="330" y2="200" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 184, 46, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" />
          <motion.line x1="280" y1="40" x2="250" y2="140" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 130, 32, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" strokeDasharray="3 3" />
          <motion.line x1="250" y1="140" x2="330" y2="200" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 130, 32, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" />
          <motion.line x1="250" y1="140" x2="180" y2="220" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 130, 32, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" strokeDasharray="2 2" />
          <motion.line x1="330" y1="200" x2="180" y2="220" animate={{ stroke: step === "welcome" ? "#BFD8C5" : "rgba(245, 184, 46, 0.3)" }} transition={{ duration: 3.5 }} strokeWidth="0.75" />
          
          {/* Animated data packet signals moving along paths */}
          <motion.circle
            cx="280"
            cy="40"
            r="3"
            fill="#F58220"
            animate={{
              cx: [280, 350, 330, 280],
              cy: [40, 100, 200, 40],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          <motion.circle
            cx="250"
            cy="140"
            r="2.5"
            fill="#65A630"
            animate={{
              cx: [250, 180, 330, 250],
              cy: [140, 220, 200, 140],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
              delay: 1.5,
            }}
          />
          
          {/* Constellation nodes (matching the green & orange dots of the image) */}
          <circle cx="280" cy="40" r="5" fill="#65A630" className="animate-pulse" />
          <circle cx="350" cy="100" r="5" fill="#F58220" />
          <circle cx="250" cy="140" r="5.5" fill="#F29222" />
          <circle cx="330" cy="200" r="6" fill="#F5B82E" />
          <circle cx="180" cy="220" r="4.5" fill="#65A630" />
        </svg>
      </div>

      {/* 7. Layered Flowing Curves/Waves at the bottom-left and bottom-right (with dynamic color inversion) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft elegant wave curves drawing the smooth organic shapes at bottom-right */}
        <motion.svg 
          animate={{ color: step === "welcome" ? "#075618" : "#0a1f13" }}
          transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 right-0 w-[60%] h-[45%] fill-current" 
          viewBox="0 0 600 450" 
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="1">
              <motion.stop 
                offset="0%" 
                animate={{ stopColor: step === "welcome" ? "#73BFA6" : "#7c2d12", stopOpacity: step === "welcome" ? 0.45 : 0.2 }} 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }} 
              />
              <motion.stop 
                offset="100%" 
                animate={{ stopColor: step === "welcome" ? "#075618" : "#0a0f0d", stopOpacity: step === "welcome" ? 0.75 : 0.6 }} 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }} 
              />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0" y1="1" x2="1" y2="0">
              <motion.stop 
                offset="0%" 
                animate={{ stopColor: step === "welcome" ? "#8FCBB5" : "#b45309", stopOpacity: step === "welcome" ? 0.3 : 0.15 }} 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }} 
              />
              <motion.stop 
                offset="100%" 
                animate={{ stopColor: step === "welcome" ? "#4A8C6F" : "#0d1310", stopOpacity: step === "welcome" ? 0.6 : 0.4 }} 
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }} 
              />
            </linearGradient>
          </defs>
          
          {/* Back light wave */}
          <path d="M 120 450 C 350 420, 480 320, 600 200 L 600 450 Z" fill="url(#waveGrad2)" opacity="0.6" />
          {/* Front dark-emerald gradient wave */}
          <path d="M 0 450 C 250 400, 380 250, 600 120 L 600 450 Z" fill="url(#waveGrad)" />
          {/* Accent light lines overlay */}
          <path d="M 10 440 C 260 390, 390 240, 580 110" stroke="#FAF9F6" strokeWidth="1.5" fill="none" opacity="0.4" />
        </motion.svg>

        {/* Waves at bottom-left */}
        <motion.svg 
          animate={{ color: step === "welcome" ? "#8FCBB5" : "rgba(245, 184, 46, 0.2)" }}
          transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-0 w-[45%] h-[35%]" 
          viewBox="0 0 400 300" 
          preserveAspectRatio="none" 
          fill="none"
        >
          <path d="M 0 100 C 120 180, 200 240, 350 300" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
          <path d="M 0 160 C 100 210, 160 250, 280 300" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.4" />
          <motion.path 
            d="M 0 60 C 150 140, 220 220, 380 300" 
            animate={{ stroke: step === "welcome" ? "#F58220" : "#34D399" }} 
            transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
            strokeWidth="1" 
            opacity="0.15" 
          />
        </motion.svg>
      </div>

      {/* -------------------------------------------------------------
          CENTER CONTENT: LOGO AND ACTION BUTTONS
          ------------------------------------------------------------- */}
      <AnimatePresence>
        <motion.div
          key="welcome"
          initial={{ opacity: 1, x: 0 }}
          animate={{ 
            x: step === "welcome" ? 0 : step === "leaving_register" ? "-100vw" : "100vw",
            opacity: step === "welcome" ? 1 : 0
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center max-w-4xl px-6 absolute z-10"
        >
          {/* Main Logo & Title Row with technology-inspired spring entrance animations */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 60,
              damping: 18,
              duration: 1.2
            }}
            className="flex items-center justify-center mb-10 relative p-12"
          >
            {/* Outer High-Tech Circular HUD scopes with path-drawing and continuous rotation */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              <motion.svg 
                viewBox="0 0 500 500" 
                animate={{ color: step === "welcome" ? "rgba(7, 86, 24, 0.1)" : "rgba(245, 184, 46, 0.15)" }}
                transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute h-72 sm:h-96 md:h-[520px] lg:h-[580px] aspect-square"
              >
                {/* Pulsing Outer Core Ring (Green Glow inverting on transition) */}
                <motion.circle
                  cx="250"
                  cy="250"
                  r="165"
                  fill="none"
                  animate={{ 
                    opacity: [0.15, 0.75, 0.15],
                    rotate: [0, 360],
                    stroke: step === "welcome" ? "#65A630" : "#F5B82E"
                  }}
                  strokeWidth="3"
                  strokeDasharray="60 140"
                  transition={{
                    opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 24, repeat: Infinity, ease: "linear" },
                    stroke: { duration: 3.5, ease: [0.16, 1, 0.3, 1] }
                  }}
                  className="filter drop-shadow-[0_0_8px_rgba(101,166,48,0.5)]"
                />

                {/* Ring 1: Staggered dash sweep scope */}
                <motion.circle
                  cx="250"
                  cy="250"
                  r="185"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="40 10 10 10 80 20"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{
                    pathLength: { duration: 1.8, ease: "easeOut" },
                    rotate: { duration: 35, repeat: Infinity, ease: "linear" }
                  }}
                />
                {/* Ring 2: Micro ticking border rotating backwards */}
                <motion.circle
                  cx="250"
                  cy="250"
                  r="192"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                  initial={{ pathLength: 0, rotate: 180 }}
                  animate={{ pathLength: 1, rotate: -180 }}
                  transition={{
                    pathLength: { duration: 2.2, ease: "easeOut", delay: 0.15 },
                    rotate: { duration: 45, repeat: Infinity, ease: "linear" }
                  }}
                />
                {/* Ring 3: Tech Accent Brackets (Green inverting on transition) */}
                <motion.circle
                  cx="250"
                  cy="250"
                  r="175"
                  fill="none"
                  stroke={step === "welcome" ? "#65A630" : "#F5B82E"}
                  strokeWidth="2.5"
                  strokeDasharray="30 150"
                  initial={{ pathLength: 0, rotate: -45 }}
                  animate={{ 
                    pathLength: 1, 
                    rotate: 315,
                    stroke: step === "welcome" ? "#65A630" : "#F5B82E"
                  }}
                  transition={{
                    pathLength: { duration: 1.5, ease: "easeOut", delay: 0.3 },
                    rotate: { duration: 25, repeat: Infinity, ease: "linear" }
                  }}
                  className="opacity-30"
                />
              </motion.svg>
            </div>

            {/* White circular backdrop with shadow behind the Vector Logo (inverting color on transition) */}
            <motion.div 
              animate={{
                backgroundColor: step === "welcome" ? "#FFFFFF" : "rgba(16, 185, 129, 0.05)",
                borderColor: step === "welcome" ? "rgba(7, 86, 24, 0.1)" : "rgba(245, 184, 46, 0.25)"
              }}
              transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute rounded-full border shadow-[0_16px_40px_rgba(7,86,24,0.15)] w-48 h-48 sm:w-60 sm:h-60 md:w-[320px] md:h-[320px] lg:w-[365px] lg:h-[365px] z-5 pointer-events-none" 
            />

            <img 
              src="https://raw.githubusercontent.com/nitlabcedro/assets/refs/heads/main/logo-vector2.png" 
              alt="Vector Logo" 
              className="h-64 sm:h-80 md:h-[440px] lg:h-[480px] w-auto object-contain select-none relative z-10 filter drop-shadow-[0_8px_16px_rgba(7,86,24,0.06)]"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Tech status indicator badge above button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: 0.75, 
              y: 0,
              color: step === "welcome" ? "#075618" : "#A7F3D0"
            }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex items-center gap-2 mb-4 text-[11px] font-mono tracking-widest select-none uppercase font-semibold"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            SISTEMA ONLINE // CONEXÃO PRONTA
          </motion.div>

          {/* Action Button: Login with tech styles and hover effects */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, type: "spring", stiffness: 100 }}
            className="flex items-center justify-center w-full max-w-md px-4"
          >
            <button
              onClick={handleLoginClick}
              className="w-full sm:w-auto px-12 py-4 bg-[#075618] hover:bg-[#054E15] text-white font-sans font-semibold text-base md:text-lg rounded-full shadow-[0_8px_16px_rgba(7,86,24,0.15)] hover:shadow-[0_12px_24px_rgba(7,86,24,0.3)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2.5 select-none uppercase tracking-wider"
            >
              <LogIn className="size-5" />
              Entrar
            </button>
          </motion.div>
        </motion.div>
      </AnimatePresence>

    </motion.div>
  );
};
