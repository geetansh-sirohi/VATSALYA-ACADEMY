import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'inverted' | 'outlined';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  to?: string;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
  to,
  href,
}) => {
  const baseStyle = "font-body font-medium transition-all duration-300 rounded-full px-6 py-2 text-base outline-none focus:ring-2 focus:ring-primary/70 focus:ring-offset-2 focus:ring-offset-base inline-flex items-center justify-center cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-white hover:scale-105 hover:shadow-glow",
    secondary: "bg-elevated text-slate-800 hover:bg-slate-200/50 hover:scale-105",
    inverted: "bg-slate-900 text-white hover:scale-105 hover:shadow-glow",
    outlined: "bg-transparent border border-primary text-primary hover:bg-primary hover:text-white hover:scale-105",
  };

  const classes = `${baseStyle} ${variants[variant]} ${className}`;
  const label = ariaLabel || (typeof children === 'string' ? children : 'Button');

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        aria-label={label}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={label}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={label}
    >
      {children}
    </button>
  );
};

export default Button;

