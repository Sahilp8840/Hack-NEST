
import React from 'react';

export const JsIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="#F7DF1E"/>
    <path d="M30.33 44H36.45V31.68H42.57V26.22H30.33V44ZM44.73 44H50.85V26.22H44.73V31.68H44.73V44Z" fill="black"/>
  </svg>
);

export const PythonIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="#306998"/>
    <rect x="16" y="16" width="32" height="14" fill="#FFD43B"/>
    <path d="M24 21V16H40V21H32V30H40V35H24V30H32V21H24Z" fill="#306998"/>
    <path d="M24 48V43H40V48H32V39H40V34H24V39H32V48H24Z" fill="#FFD43B"/>
  </svg>
);

export const JavaIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="64" height="64" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#5382a1"/>
      <path d="M12 15.5C12 15.5 14 15 15.5 15C17 15 18 16 18 18C18 20 17 21 15.5 21C13.5 21 12 19.5 12 19.5M12 15.5C12 15.5 10 16 8.5 16C7 16 6 15 6 13C6 11 7 10 8.5 10C10.5 10 12 11.5 12 11.5M12 15.5V11.5M12 11.5C12 11.5 14 11 15.5 11C17 11 18 12 18 14C18 15.0833 17.6667 15.6667 17 16" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


export const SwallowIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.2,4.8A0.8,0.8,0,0,0,20.2,5l-8.1,8.1L8.5,9.5a0.8,0.8,0,0,0-1.1,0L2.8,14.1a0.8,0.8,0,0,0,0,1.1L5,17.4l4.6-4.6,3.6,3.6L19,10.5,12,3.4,6.7,8.6,5.6,7.5,12.7.4a0.8,0.8,0,0,1,1.1,0l7.4,7.4v-2A0.8,0.8,0,0,1,21.2,4.8Z"/>
  </svg>
);

export const CppIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="12" fill="#00599C"/>
    <text x="32" y="40" fontFamily="Arial, sans-serif" fontSize="32" fill="white" textAnchor="middle" alignmentBaseline="middle">C++</text>
  </svg>
);

export const HourglassIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.092 1.21-.138 2.43-.138 3.662s.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.092-1.21.138-2.43.138-3.662z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008z" />
  </svg>
);

export const LogoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5zM2 12l10 5 10-5-10-5-10 5z"/>
  </svg>
);
