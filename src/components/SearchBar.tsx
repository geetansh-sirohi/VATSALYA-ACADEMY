import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = "Search...",
  className = '',
}) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-elevated text-slate-800 placeholder-slate-400 rounded-full px-5 py-2.5 pl-12 text-sm md:text-base border border-transparent outline-none transition-all duration-300 focus:ring-2 focus:ring-primary focus:border-transparent"
        aria-label={placeholder}
      />
      <div className="absolute left-4 pointer-events-none text-slate-400">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 stroke-current fill-none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      </div>
    </div>
  );
};

export default SearchBar;
