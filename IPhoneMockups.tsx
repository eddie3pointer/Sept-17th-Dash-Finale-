import React from 'react';

interface IPhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
  color?: 'black' | 'silver' | 'gold' | 'blue' | 'purple';
}

// iPhone 15 Pro Mockup
export function IPhone15Pro({ children, className = "", color = 'black' }: IPhoneMockupProps) {
  const colorStyles = {
    black: {
      frame: '#1a1a1a',
      border: '#333333',
      button: '#2a2a2a'
    },
    silver: {
      frame: '#e5e5e5',
      border: '#d1d1d1',
      button: '#c8c8c8'
    },
    gold: {
      frame: '#f7e7ce',
      border: '#e6d4b7',
      button: '#d4c2a5'
    },
    blue: {
      frame: '#4a90e2',
      border: '#3a7bc8',
      button: '#2a6bb0'
    },
    purple: {
      frame: '#8b5cf6',
      border: '#7c3aed',
      button: '#6d28d9'
    }
  };

  const colors = colorStyles[color];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 300 620"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="screenClip">
            <rect x="20" y="25" width="260" height="570" rx="45" ry="45" />
          </clipPath>
          <linearGradient id="frameGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors.frame} />
            <stop offset="50%" stopColor={colors.border} />
            <stop offset="100%" stopColor={colors.frame} />
          </linearGradient>
        </defs>
        
        {/* Outer Frame */}
        <rect
          x="10"
          y="10"
          width="280"
          height="600"
          rx="55"
          ry="55"
          fill="url(#frameGradient)"
          stroke={colors.border}
          strokeWidth="2"
        />
        
        {/* Inner Frame */}
        <rect
          x="15"
          y="15"
          width="270"
          height="590"
          rx="50"
          ry="50"
          fill={colors.frame}
        />
        
        {/* Screen */}
        <rect
          x="20"
          y="25"
          width="260"
          height="570"
          rx="45"
          ry="45"
          fill="#000000"
        />
        
        {/* Dynamic Island */}
        <ellipse
          cx="150"
          cy="50"
          rx="50"
          ry="18"
          fill="#0a0a0a"
        />
        
        {/* Side Buttons */}
        {/* Volume Down */}
        <rect x="5" y="150" width="3" height="35" rx="1.5" fill={colors.button} />
        {/* Volume Up */}
        <rect x="5" y="120" width="3" height="25" rx="1.5" fill={colors.button} />
        {/* Action Button */}
        <rect x="5" y="190" width="3" height="15" rx="1.5" fill={colors.button} />
        {/* Power Button */}
        <rect x="292" y="180" width="3" height="50" rx="1.5" fill={colors.button} />
        
        {/* Home Indicator */}
        <rect
          x="130"
          y="580"
          width="40"
          height="4"
          rx="2"
          fill="#ffffff"
          opacity="0.3"
        />
        
        {/* Content Area */}
        <foreignObject
          x="20"
          y="25"
          width="260"
          height="570"
          clipPath="url(#screenClip)"
        >
          <div className="w-full h-full bg-white rounded-[45px] overflow-hidden">
            {children}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// iPhone 14 Pro Mockup
export function IPhone14Pro({ children, className = "", color = 'black' }: IPhoneMockupProps) {
  const colorStyles = {
    black: { frame: '#1a1a1a', border: '#333333', button: '#2a2a2a' },
    silver: { frame: '#e5e5e5', border: '#d1d1d1', button: '#c8c8c8' },
    gold: { frame: '#f7e7ce', border: '#e6d4b7', button: '#d4c2a5' },
    blue: { frame: '#4a90e2', border: '#3a7bc8', button: '#2a6bb0' },
    purple: { frame: '#8b5cf6', border: '#7c3aed', button: '#6d28d9' }
  };

  const colors = colorStyles[color];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 300 620"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="screenClip14">
            <rect x="20" y="25" width="260" height="570" rx="42" ry="42" />
          </clipPath>
        </defs>
        
        {/* Frame */}
        <rect
          x="10"
          y="10"
          width="280"
          height="600"
          rx="52"
          ry="52"
          fill={colors.frame}
          stroke={colors.border}
          strokeWidth="2"
        />
        
        {/* Screen */}
        <rect
          x="20"
          y="25"
          width="260"
          height="570"
          rx="42"
          ry="42"
          fill="#000000"
        />
        
        {/* Notch (older style) */}
        <path
          d="M 120 25 Q 120 40 135 40 L 165 40 Q 180 40 180 25"
          fill={colors.frame}
        />
        
        {/* Buttons */}
        <rect x="5" y="150" width="3" height="35" rx="1.5" fill={colors.button} />
        <rect x="5" y="120" width="3" height="25" rx="1.5" fill={colors.button} />
        <rect x="292" y="180" width="3" height="50" rx="1.5" fill={colors.button} />
        
        {/* Home Indicator */}
        <rect x="130" y="580" width="40" height="4" rx="2" fill="#ffffff" opacity="0.3" />
        
        <foreignObject x="20" y="25" width="260" height="570" clipPath="url(#screenClip14)">
          <div className="w-full h-full bg-white rounded-[42px] overflow-hidden">
            {children}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// iPhone 13 Mockup
export function IPhone13({ children, className = "", color = 'black' }: IPhoneMockupProps) {
  const colorStyles = {
    black: { frame: '#1a1a1a', border: '#333333', button: '#2a2a2a' },
    silver: { frame: '#e5e5e5', border: '#d1d1d1', button: '#c8c8c8' },
    gold: { frame: '#f7e7ce', border: '#e6d4b7', button: '#d4c2a5' },
    blue: { frame: '#4a90e2', border: '#3a7bc8', button: '#2a6bb0' },
    purple: { frame: '#8b5cf6', border: '#7c3aed', button: '#6d28d9' }
  };

  const colors = colorStyles[color];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 300 620"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="screenClip13">
            <rect x="20" y="30" width="260" height="560" rx="40" ry="40" />
          </clipPath>
        </defs>
        
        {/* Frame */}
        <rect
          x="10"
          y="10"
          width="280"
          height="600"
          rx="50"
          ry="50"
          fill={colors.frame}
          stroke={colors.border}
          strokeWidth="2"
        />
        
        {/* Screen */}
        <rect
          x="20"
          y="30"
          width="260"
          height="560"
          rx="40"
          ry="40"
          fill="#000000"
        />
        
        {/* Traditional Notch */}
        <path
          d="M 110 30 Q 110 50 130 50 L 170 50 Q 190 50 190 30"
          fill={colors.frame}
        />
        
        {/* Buttons */}
        <rect x="5" y="150" width="3" height="35" rx="1.5" fill={colors.button} />
        <rect x="5" y="120" width="3" height="25" rx="1.5" fill={colors.button} />
        <rect x="292" y="180" width="3" height="50" rx="1.5" fill={colors.button} />
        
        {/* Home Indicator */}
        <rect x="130" y="575" width="40" height="4" rx="2" fill="#ffffff" opacity="0.3" />
        
        <foreignObject x="20" y="30" width="260" height="560" clipPath="url(#screenClip13)">
          <div className="w-full h-full bg-white rounded-[40px] overflow-hidden">
            {children}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// iPhone SE Mockup (with home button)
export function IPhoneSE({ children, className = "", color = 'black' }: IPhoneMockupProps) {
  const colorStyles = {
    black: { frame: '#1a1a1a', border: '#333333', button: '#2a2a2a' },
    silver: { frame: '#e5e5e5', border: '#d1d1d1', button: '#c8c8c8' },
    gold: { frame: '#f7e7ce', border: '#e6d4b7', button: '#d4c2a5' },
    blue: { frame: '#4a90e2', border: '#3a7bc8', button: '#2a6bb0' },
    purple: { frame: '#8b5cf6', border: '#7c3aed', button: '#6d28d9' }
  };

  const colors = colorStyles[color];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 280 600"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="screenClipSE">
            <rect x="20" y="80" width="240" height="440" rx="3" ry="3" />
          </clipPath>
        </defs>
        
        {/* Frame */}
        <rect
          x="10"
          y="10"
          width="260"
          height="580"
          rx="45"
          ry="45"
          fill={colors.frame}
          stroke={colors.border}
          strokeWidth="2"
        />
        
        {/* Screen */}
        <rect
          x="20"
          y="80"
          width="240"
          height="440"
          rx="3"
          ry="3"
          fill="#000000"
        />
        
        {/* Home Button */}
        <circle
          cx="140"
          cy="545"
          r="25"
          fill={colors.button}
          stroke={colors.border}
          strokeWidth="2"
        />
        <circle
          cx="140"
          cy="545"
          r="20"
          fill={colors.frame}
        />
        
        {/* Speaker */}
        <rect x="110" y="40" width="60" height="6" rx="3" fill={colors.button} />
        
        {/* Front Camera */}
        <circle cx="140" cy="25" r="4" fill={colors.button} />
        
        {/* Buttons */}
        <rect x="5" y="180" width="3" height="35" rx="1.5" fill={colors.button} />
        <rect x="5" y="150" width="3" height="25" rx="1.5" fill={colors.button} />
        <rect x="272" y="200" width="3" height="50" rx="1.5" fill={colors.button} />
        
        <foreignObject x="20" y="80" width="240" height="440" clipPath="url(#screenClipSE)">
          <div className="w-full h-full bg-white overflow-hidden">
            {children}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}

// Landscape iPhone 15 Pro
export function IPhone15ProLandscape({ children, className = "", color = 'black' }: IPhoneMockupProps) {
  const colorStyles = {
    black: { frame: '#1a1a1a', border: '#333333', button: '#2a2a2a' },
    silver: { frame: '#e5e5e5', border: '#d1d1d1', button: '#c8c8c8' },
    gold: { frame: '#f7e7ce', border: '#e6d4b7', button: '#d4c2a5' },
    blue: { frame: '#4a90e2', border: '#3a7bc8', button: '#2a6bb0' },
    purple: { frame: '#8b5cf6', border: '#7c3aed', button: '#6d28d9' }
  };

  const colors = colorStyles[color];

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="0 0 620 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="screenClipLandscape">
            <rect x="25" y="20" width="570" height="260" rx="45" ry="45" />
          </clipPath>
        </defs>
        
        {/* Frame */}
        <rect
          x="10"
          y="10"
          width="600"
          height="280"
          rx="55"
          ry="55"
          fill={colors.frame}
          stroke={colors.border}
          strokeWidth="2"
        />
        
        {/* Screen */}
        <rect
          x="25"
          y="20"
          width="570"
          height="260"
          rx="45"
          ry="45"
          fill="#000000"
        />
        
        {/* Dynamic Island (rotated) */}
        <ellipse
          cx="570"
          cy="150"
          rx="18"
          ry="50"
          fill="#0a0a0a"
        />
        
        {/* Buttons (repositioned for landscape) */}
        <rect x="150" y="5" width="35" height="3" rx="1.5" fill={colors.button} />
        <rect x="120" y="5" width="25" height="3" rx="1.5" fill={colors.button} />
        <rect x="190" y="5" width="15" height="3" rx="1.5" fill={colors.button} />
        <rect x="180" y="292" width="50" height="3" rx="1.5" fill={colors.button} />
        
        {/* Home Indicator */}
        <rect x="20" y="130" width="4" height="40" rx="2" fill="#ffffff" opacity="0.3" />
        
        <foreignObject x="25" y="20" width="570" height="260" clipPath="url(#screenClipLandscape)">
          <div className="w-full h-full bg-white rounded-[45px] overflow-hidden">
            {children}
          </div>
        </foreignObject>
      </svg>
    </div>
  );
}