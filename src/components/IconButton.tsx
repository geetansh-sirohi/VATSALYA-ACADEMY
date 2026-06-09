import React from 'react';

interface IconButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  color?: 'default' | 'primary' | 'white-outlined' | 'purple' | 'danger';
  className?: string;
  ariaLabel: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  onClick,
  active = false,
  color = 'default',
  className = '',
  ariaLabel,
}) => {
  const baseStyle = "flex items-center justify-center rounded-full w-10 h-10 transition-all duration-300 outline-none focus:ring-2 focus:ring-primary/80 cursor-pointer";
  
  const colors = {
    default: active ? "bg-primary text-white" : "bg-elevated text-slate-800 hover:bg-slate-200/80",
    primary: "bg-primary text-white hover:bg-primary/80 hover:scale-105",
    'white-outlined': "bg-transparent border border-black/15 text-slate-800 hover:bg-slate-100 hover:scale-105",
    purple: "bg-[#7000FF] text-white hover:bg-[#7000FF]/80 hover:scale-105",
    danger: "bg-[#FF003C] text-white hover:bg-[#FF003C]/80 hover:scale-105",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${colors[color]} ${className}`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};

export default IconButton;
