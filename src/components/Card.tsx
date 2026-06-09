import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hoverGlow = true,
}) => {
  const baseStyle = "bg-card rounded-2xl border border-black/5 p-6 transition-all duration-300 ease-out";
  const hoverStyle = hoverGlow 
    ? "hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow" 
    : "";
  
  return (
    <div
      onClick={onClick}
      className={`${baseStyle} ${hoverStyle} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
