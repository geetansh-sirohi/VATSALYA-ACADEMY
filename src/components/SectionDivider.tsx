import React from 'react';

interface SectionDividerProps {
  className?: string;
  center?: boolean;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  className = '',
  center = false,
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${center ? 'items-center justify-center' : 'items-start'} ${className}`}>
      <div className="h-1.5 w-24 bg-primary rounded-full" />
      <div className="h-1 w-16 bg-[#6B8EFF] rounded-full" />
      <div className="h-0.5 w-8 bg-secondary rounded-full" />
    </div>
  );
};

export default SectionDivider;
