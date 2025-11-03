import React from 'react';

export const FolderPlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 10.5v6m3-3h-6m3.75-9.75H10.5a1.875 1.875 0 0 0-1.875 1.875v11.25c0 1.036.84 1.875 1.875 1.875h7.5c1.036 0 1.875-.84 1.875-1.875V10.5a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3.75c0-1.036.84-1.875 1.875-1.875h2.25c1.036 0 1.875.84 1.875 1.875v3.75m-3 0h-2.25A1.875 1.875 0 0 0 6 8.25v11.25c0 1.036.84 1.875 1.875 1.875h1.5" 
    />
  </svg>
);