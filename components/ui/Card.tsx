import React, { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  showArrow?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, subtitle, action, showArrow }) => {
  return (
    <div className={`bg-core-card rounded-[22px] p-5 relative overflow-hidden ${className}`}>
      {(title || action || showArrow) && (
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            {title && <h3 className="text-lg font-semibold text-white tracking-tight">{title}</h3>}
            {showArrow && <ChevronRight size={18} className="text-neutral-500" />}
          </div>
          <div className="flex items-center gap-2">
            {subtitle && <p className="text-xs text-core-muted uppercase font-medium">{subtitle}</p>}
            {action && <div>{action}</div>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
};