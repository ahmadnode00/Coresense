import React from 'react';

interface ProgressRingProps {
  radius: number;
  stroke: number;
  progress: number;
  color?: string; // Fallback color
  gradientStart?: string;
  gradientEnd?: string;
  icon?: React.ReactNode;
  label?: React.ReactNode;
  subLabel?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({ 
  radius, 
  stroke, 
  progress, 
  color = '#3b82f6',
  gradientStart,
  gradientEnd,
  icon,
  label,
  subLabel
}) => {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  const id = React.useId(); // Unique ID for gradient definition

  return (
    <div className="flex items-center gap-6">
      <div className="relative flex items-center justify-center">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          {/* Gradient Definition */}
          {(gradientStart && gradientEnd) && (
            <defs>
              <linearGradient id={`grad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: gradientStart, stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: gradientEnd, stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          )}

          {/* Background Ring - Darker track */}
          <circle
            stroke="#111111" 
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          
          {/* Progress Ring */}
          <circle
            stroke={gradientStart ? `url(#grad-${id})` : color}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ 
                strokeDashoffset, 
                transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]"
          />
        </svg>

        {/* Inner Content with subtle pulse */}
        <div className="absolute inset-0 flex items-center justify-center text-core-text animate-pulse-slow">
            {icon}
        </div>
      </div>
      
      {(label || subLabel) && (
        <div className="flex flex-col">
          <div className="text-sm font-medium text-white/90">{subLabel}</div>
          <div className="text-3xl font-bold font-mono tracking-tight">{label}</div>
        </div>
      )}
    </div>
  );
};