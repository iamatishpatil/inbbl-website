import React from 'react';

interface InbblLogoProps {
  variant?: 'mark';
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export const InbblLogo: React.FC<InbblLogoProps> = ({ 
  className = '',
  size = 'md' 
}) => {
  const markSizes = {
    xs: 'w-6 h-8',
    sm: 'w-8 h-10',
    md: 'w-12 h-16',
    lg: 'w-20 h-28',
    xl: 'w-32 h-44'
  };

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${markSizes[size]} ${className}`}>
      <img 
        src="/assets/inbble-logo.png" 
        alt="Inbble Logo" 
        className="w-full h-full object-contain filter drop-shadow-sm select-none"
      />
    </div>
  );
};
