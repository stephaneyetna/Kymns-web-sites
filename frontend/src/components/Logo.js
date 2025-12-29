import React from 'react';

const Logo = ({ className = "h-10 w-10" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cubeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#00FFD1', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#6FD2C0', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* 3D Cube - Tech/AI representation */}
      {/* Front face */}
      <path
        d="M50 20 L80 35 L80 65 L50 80 L20 65 L20 35 Z"
        fill="url(#cubeGradient)"
        opacity="0.9"
      />
      
      {/* Top face - lighter */}
      <path
        d="M50 20 L80 35 L50 50 L20 35 Z"
        fill="#00FFD1"
        opacity="0.95"
      />
      
      {/* Side face - darker */}
      <path
        d="M50 50 L80 35 L80 65 L50 80 Z"
        fill="#00FFD1"
        opacity="0.5"
      />
      
      {/* Neural network nodes - AI representation */}
      <circle cx="50" cy="40" r="3" fill="#000000" />
      <circle cx="40" cy="50" r="3" fill="#000000" />
      <circle cx="60" cy="50" r="3" fill="#000000" />
      <circle cx="50" cy="60" r="3" fill="#000000" />
      
      {/* Connection lines - ML/data flow */}
      <line x1="50" y1="40" x2="40" y2="50" stroke="#000000" strokeWidth="1" opacity="0.6" />
      <line x1="50" y1="40" x2="60" y2="50" stroke="#000000" strokeWidth="1" opacity="0.6" />
      <line x1="40" y1="50" x2="50" y2="60" stroke="#000000" strokeWidth="1" opacity="0.6" />
      <line x1="60" y1="50" x2="50" y2="60" stroke="#000000" strokeWidth="1" opacity="0.6" />
      
      {/* Health cross - subtle integration */}
      <rect x="47" y="35" width="6" height="2" fill="#000000" opacity="0.4" />
      <rect x="49" y="33" width="2" height="6" fill="#000000" opacity="0.4" />
    </svg>
  );
};

export default Logo;
