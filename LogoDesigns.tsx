import { motion } from 'framer-motion';

// Original Logo Recreation with Running Figure
export function OriginalLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={`w-full h-full ${className}`}>
      <defs>
        <linearGradient id="originalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD93D" />
          <stop offset="100%" stopColor="#F4D03F" />
        </linearGradient>
        <linearGradient id="originalRunnerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C547" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
      {/* D Shape */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#originalGradient)"
      />
      {/* Running Figure */}
      <g fill="url(#originalRunnerGradient)">
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        {/* Trailing Arm (back) */}
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        {/* Leading Leg (lifted, forward) */}
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        {/* Trailing Leg (extended back, pushing off) */}
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
        {/* Motion Lines */}
        <g stroke="url(#originalRunnerGradient)" strokeWidth="2" fill="none" opacity="0.6">
          <path d="M 85 75 Q 80 75 75 78" />
          <path d="M 88 85 Q 83 85 78 88" />
          <path d="M 90 95 Q 85 95 80 98" />
        </g>
      </g>
    </svg>
  );
}

// Neon Cyber Logo with Running Figure
export function NeonLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={`w-full h-full ${className}`}>
      <defs>
        <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFFF" />
          <stop offset="50%" stopColor="#0080FF" />
          <stop offset="100%" stopColor="#8000FF" />
        </linearGradient>
        <linearGradient id="neonRunnerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#00FFFF" />
          <stop offset="100%" stopColor="#0080FF" />
        </linearGradient>
        <filter id="neonGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="runnerGlow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* D Shape */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#neonGradient)"
        filter="url(#neonGlow)"
        stroke="#00FFFF"
        strokeWidth="2"
        style={{ filter: 'drop-shadow(0 0 20px #00FFFF)' }}
      />
      {/* Running Figure */}
      <g fill="url(#neonRunnerGradient)" filter="url(#runnerGlow)">
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        {/* Trailing Arm (back) */}
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        {/* Leading Leg (lifted, forward) */}
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        {/* Trailing Leg (extended back, pushing off) */}
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
      </g>
      {/* Electric Motion Lines */}
      <g stroke="#00FFFF" strokeWidth="3" fill="none" opacity="0.8" filter="url(#neonGlow)">
        <path d="M 85 75 Q 80 75 75 78" />
        <path d="M 88 85 Q 83 85 78 88" />
        <path d="M 90 95 Q 85 95 80 98" />
        <path d="M 125 70 Q 130 70 135 73" />
      </g>
    </svg>
  );
}

// Holographic Logo with Running Figure
export function HolographicLogo({ className = "" }: { className?: string }) {
  return (
    <motion.svg 
      viewBox="0 0 200 150" 
      className={`w-full h-full ${className}`}
      animate={{ 
        filter: [
          'hue-rotate(0deg)',
          'hue-rotate(180deg)',
          'hue-rotate(360deg)'
        ]
      }}
      transition={{ 
        duration: 4,
        repeat: Infinity,
        ease: "linear"
      }}
    >
      <defs>
        <linearGradient id="holoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF0080" />
          <stop offset="25%" stopColor="#8000FF" />
          <stop offset="50%" stopColor="#0080FF" />
          <stop offset="75%" stopColor="#00FF80" />
          <stop offset="100%" stopColor="#FF8000" />
        </linearGradient>
        <linearGradient id="holoRunnerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="33%" stopColor="#FF0080" />
          <stop offset="66%" stopColor="#0080FF" />
          <stop offset="100%" stopColor="#00FF80" />
        </linearGradient>
        <linearGradient id="holoReflection" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="30%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="70%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      {/* D Shape */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#holoGradient)"
      />
      {/* Running Figure */}
      <motion.g 
        fill="url(#holoRunnerGradient)"
        animate={{ 
          x: [0, 3, 0],
          y: [0, -2, 0]
        }}
        transition={{ 
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        {/* Trailing Arm (back) */}
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        {/* Leading Leg (lifted, forward) */}
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        {/* Trailing Leg (extended back, pushing off) */}
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
      </motion.g>
      {/* Holographic Motion Trails */}
      <motion.g 
        stroke="url(#holoGradient)" 
        strokeWidth="2" 
        fill="none" 
        opacity="0.7"
        animate={{ x: [-5, 5, -5] }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <path d="M 85 75 Q 80 75 75 78" />
        <path d="M 88 85 Q 83 85 78 88" />
        <path d="M 90 95 Q 85 95 80 98" />
      </motion.g>
      {/* Holographic Reflection */}
      <motion.path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#holoReflection)"
        animate={{ x: [-200, 200] }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.svg>
  );
}

// Chrome Metallic Logo with Running Figure
export function ChromeLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={`w-full h-full ${className}`}>
      <defs>
        <linearGradient id="chromeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8E8E8" />
          <stop offset="25%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#C0C0C0" />
          <stop offset="75%" stopColor="#808080" />
          <stop offset="100%" stopColor="#404040" />
        </linearGradient>
        <linearGradient id="chromeRunnerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0F0F0" />
          <stop offset="25%" stopColor="#D0D0D0" />
          <stop offset="50%" stopColor="#A0A0A0" />
          <stop offset="75%" stopColor="#707070" />
          <stop offset="100%" stopColor="#505050" />
        </linearGradient>
        <radialGradient id="chromeHighlight" cx="30%" cy="30%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <radialGradient id="runnerHighlight" cx="40%" cy="20%" r="60%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.4)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <filter id="chromeFilter">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feOffset dx="2" dy="2" result="offset"/>
          <feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer>
          <feMerge> 
            <feMergeNode in="offset"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* D Shape */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#chromeGradient)"
        filter="url(#chromeFilter)"
        stroke="#606060"
        strokeWidth="1"
      />
      {/* Running Figure */}
      <g fill="url(#chromeRunnerGradient)" filter="url(#chromeFilter)">
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        {/* Trailing Arm (back) */}
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        {/* Leading Leg (lifted, forward) */}
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        {/* Trailing Leg (extended back, pushing off) */}
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
      </g>
      {/* Chrome Highlights */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#chromeHighlight)"
      />
      {/* Runner Highlights */}
      <g fill="url(#runnerHighlight)">
        <circle cx="110" cy="45" r="8" />
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
      </g>
    </svg>
  );
}

// 3D Extruded Logo with Running Figure
export function ExtrudedLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" className={`w-full h-full ${className}`}>
      <defs>
        <linearGradient id="topFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD93D" />
          <stop offset="100%" stopColor="#F4D03F" />
        </linearGradient>
        <linearGradient id="sideFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C547" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id="runnerTopFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C547" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <linearGradient id="runnerSideFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>
      
      {/* Side face (3D depth) of D */}
      <path
        d="M 30 30 
           L 70 30
           Q 140 30 170 60
           Q 190 80 190 95
           Q 190 110 170 130
           Q 140 160 70 160
           L 30 160
           L 30 30 Z"
        fill="url(#sideFace)"
        transform="translate(10, 10)"
      />
      
      {/* 3D Running Figure - Side Faces */}
      <g transform="translate(10, 10)" fill="url(#runnerSideFace)">
        {/* Head side */}
        <ellipse cx="110" cy="45" rx="7" ry="8" />
        {/* Body side */}
        <ellipse cx="107" cy="70" rx="5" ry="18" />
        {/* Arms and legs sides */}
        <ellipse cx="119" cy="65" rx="2" ry="12" transform="rotate(25 119 65)" />
        <ellipse cx="94" cy="68" rx="2" ry="10" transform="rotate(-30 94 68)" />
        <ellipse cx="114" cy="95" rx="3" ry="15" transform="rotate(35 114 95)" />
        <ellipse cx="99" cy="105" rx="3" ry="18" transform="rotate(-25 99 105)" />
      </g>
      
      {/* Top face of D */}
      <path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#topFace)"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      
      {/* 3D Running Figure - Top Faces */}
      <g fill="url(#runnerTopFace)" stroke="#D4AF37" strokeWidth="0.5">
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <ellipse cx="120" cy="65" rx="3" ry="12" transform="rotate(25 120 65)" />
        {/* Trailing Arm (back) */}
        <ellipse cx="95" cy="68" rx="3" ry="10" transform="rotate(-30 95 68)" />
        {/* Leading Leg (lifted, forward) */}
        <ellipse cx="115" cy="95" rx="4" ry="15" transform="rotate(35 115 95)" />
        {/* Trailing Leg (extended back, pushing off) */}
        <ellipse cx="100" cy="105" rx="4" ry="18" transform="rotate(-25 100 105)" />
      </g>
      
      {/* 3D connecting edges for runner */}
      <g stroke="#B8860B" strokeWidth="1" fill="none" opacity="0.6">
        <line x1="120" y1="55" x2="119" y2="55" />
        <line x1="118" y1="80" x2="117" y2="80" />
        <line x1="125" y1="95" x2="124" y2="95" />
      </g>
    </svg>
  );
}

// Animated Pulse Logo with Running Figure
export function AnimatedLogo({ className = "" }: { className?: string }) {
  return (
    <motion.svg 
      viewBox="0 0 200 150" 
      className={`w-full h-full ${className}`}
    >
      <defs>
        <radialGradient id="pulseGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="50%" stopColor="#F7931E" />
          <stop offset="100%" stopColor="#FFD93D" />
        </radialGradient>
        <radialGradient id="pulseRunnerGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#FF8C42" />
          <stop offset="70%" stopColor="#F7931E" />
          <stop offset="100%" stopColor="#E85A4F" />
        </radialGradient>
        <filter id="pulseGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="runnerPulse">
          <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* D Shape */}
      <motion.path
        d="M 20 20 
           L 60 20
           Q 130 20 160 50
           Q 180 70 180 85
           Q 180 100 160 120
           Q 130 150 60 150
           L 20 150
           L 20 20 Z"
        fill="url(#pulseGradient)"
        filter="url(#pulseGlow)"
        animate={{
          scale: [1, 1.05, 1],
          filter: [
            'drop-shadow(0 0 10px #FF6B35)',
            'drop-shadow(0 0 20px #F7931E)',
            'drop-shadow(0 0 10px #FF6B35)'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      {/* Animated Running Figure */}
      <motion.g 
        fill="url(#pulseRunnerGradient)" 
        filter="url(#runnerPulse)"
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 2, 0],
          filter: [
            'drop-shadow(0 0 5px #FFFFFF)',
            'drop-shadow(0 0 15px #FF8C42)',
            'drop-shadow(0 0 5px #FFFFFF)'
          ]
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <ellipse cx="108" cy="70" rx="6" ry="18" />
        {/* Leading Arm (extended forward) */}
        <motion.ellipse 
          cx="120" 
          cy="65" 
          rx="3" 
          ry="12" 
          transform="rotate(25 120 65)"
          animate={{ transform: ["rotate(25 120 65)", "rotate(35 120 65)", "rotate(25 120 65)"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Trailing Arm (back) */}
        <motion.ellipse 
          cx="95" 
          cy="68" 
          rx="3" 
          ry="10" 
          transform="rotate(-30 95 68)"
          animate={{ transform: ["rotate(-30 95 68)", "rotate(-40 95 68)", "rotate(-30 95 68)"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Leading Leg (lifted, forward) */}
        <motion.ellipse 
          cx="115" 
          cy="95" 
          rx="4" 
          ry="15" 
          transform="rotate(35 115 95)"
          animate={{ transform: ["rotate(35 115 95)", "rotate(45 115 95)", "rotate(35 115 95)"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Trailing Leg (extended back, pushing off) */}
        <motion.ellipse 
          cx="100" 
          cy="105" 
          rx="4" 
          ry="18" 
          transform="rotate(-25 100 105)"
          animate={{ transform: ["rotate(-25 100 105)", "rotate(-35 100 105)", "rotate(-25 100 105)"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>
      {/* Energy Speed Lines */}
      <motion.g 
        stroke="url(#pulseGradient)" 
        strokeWidth="3" 
        fill="none" 
        opacity="0.8"
        animate={{ x: [-10, 0, -10], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M 75 70 Q 70 70 65 73" />
        <path d="M 78 80 Q 73 80 68 83" />
        <path d="M 80 90 Q 75 90 70 93" />
      </motion.g>
    </motion.svg>
  );
}

// Minimal Tech Logo with Running Figure
export function MinimalTechLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 150" className={`w-full h-full ${className}`}>
      <defs>
        <linearGradient id="techGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="100%" stopColor="#0099CC" />
        </linearGradient>
      </defs>
      {/* D Shape Outline */}
      <path
        d="M 25 25 
           L 65 25
           Q 125 25 155 55
           Q 175 75 175 85
           Q 175 95 155 115
           Q 125 145 65 145
           L 25 145
           L 25 25 Z"
        fill="none"
        stroke="url(#techGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 8px #00D4FF)' }}
      />
      
      {/* Running Figure - Minimal Tech Style */}
      <g stroke="url(#techGradient)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 6px #00D4FF)' }}>
        {/* Head */}
        <circle cx="110" cy="45" r="8" />
        {/* Body */}
        <line x1="110" y1="53" x2="108" y2="85" />
        {/* Leading Arm (extended forward) */}
        <polyline points="108,60 125,55 130,62" />
        {/* Trailing Arm (back) */}
        <polyline points="108,62 90,65 85,70" />
        {/* Leading Leg (lifted, forward) */}
        <polyline points="108,85 118,95 125,110" />
        {/* Trailing Leg (extended back, pushing off) */}
        <polyline points="108,85 95,100 90,118" />
      </g>
      
      {/* Tech circuit lines and data visualization */}
      <g stroke="#00D4FF" strokeWidth="1" opacity="0.6">
        {/* Circuit connections */}
        <line x1="30" y1="35" x2="45" y2="35" />
        <line x1="30" y1="45" x2="40" y2="45" />
        <line x1="155" y1="95" x2="170" y2="95" />
        <line x1="160" y1="105" x2="170" y2="105" />
        
        {/* Data points */}
        <circle cx="35" cy="40" r="2" fill="#00D4FF" />
        <circle cx="165" cy="100" r="2" fill="#00D4FF" />
        
        {/* Speed/motion indicators */}
        <g opacity="0.8">
          <line x1="75" y1="70" x2="65" y2="72" strokeWidth="2" />
          <line x1="78" y1="80" x2="68" y2="82" strokeWidth="2" />
          <line x1="80" y1="90" x2="70" y2="92" strokeWidth="2" />
        </g>
        
        {/* Digital elements */}
        <rect x="32" y="50" width="6" height="2" fill="#00D4FF" opacity="0.5" />
        <rect x="32" y="54" width="4" height="2" fill="#00D4FF" opacity="0.5" />
        <rect x="160" y="115" width="8" height="2" fill="#00D4FF" opacity="0.5" />
        <rect x="162" y="119" width="6" height="2" fill="#00D4FF" opacity="0.5" />
      </g>
    </svg>
  );
}