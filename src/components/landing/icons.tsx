import React from 'react';

export const FermorLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const Level1Badge = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="100" cy="100" r="95" fill="none" stroke="#10B981" strokeWidth="4" />
    <path d="M100 40 L125 60 L125 100 L100 120 L75 100 L75 60 Z" fill="none" stroke="#10B981" strokeWidth="3" />
    <text x="100" y="150" textAnchor="middle" fontSize="14" fill="#1A1A1A" fontWeight="bold">LEVEL 1 VERIFIED</text>
    <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#64748B">FERMOR TRUST AUTHORITY</text>
  </svg>
);

export const Level2Score = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="200" height="120" fill="none" />
        <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#64748B">Security Score</text>
        <text x="100" y="75" textAnchor="middle" fontSize="36" fill="#3B82F6" fontWeight="bold">652</text>
        <text x="100" y="100" textAnchor="middle" fontSize="14" fill="#64748B">/ 800</text>
    </svg>
);

export const Level3Badge = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="100" cy="100" r="95" fill="none" stroke="#F59E0B" strokeWidth="4" />
    <path d="M100 40 L125 60 L125 100 L100 120 L75 100 L75 60 Z" fill="none" stroke="#F59E0B" strokeWidth="3" />
    <text x="100" y="150" textAnchor="middle" fontSize="14" fill="#1A1A1A" fontWeight="bold">LEVEL 3 REGISTERED</text>
     <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#64748B">FERMOR TRUST AUTHORITY</text>
  </svg>
);

export const Level4Badge = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="100" cy="100" r="95" fill="none" stroke="#9333EA" strokeWidth="4" />
    <path d="M100 40 L125 60 L125 100 L100 120 L75 100 L75 60 Z" fill="none" stroke="#9333EA" strokeWidth="3" />
    <text x="100" y="150" textAnchor="middle" fontSize="14" fill="#1A1A1A" fontWeight="bold">TRUST PASS ID</text>
    <text x="100" y="30" textAnchor="middle" fontSize="12" fill="#64748B">FERMOR TRUST AUTHORITY</text>
  </svg>
);

export const QrCodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path fill="currentColor" d="M10 10h30v30h-30z M15 15h20v20h-20z M60 10h30v30h-30z M65 15h20v20h-20z M10 60h30v30h-30z M15 65h20v20h-20z M50 50h10v10h-10z M65 45h5v5h-5z M45 65h5v5h-5z M70 60h10v10h-10z M60 70h10v10h-10z M80 80h10v10h-10z M50 80h10v10h-10z M80 50h10v10h-10z M50 10h5v10h-5z M20 45h10v10h-10z M45 20h10v10h-10z"/>
    </svg>
);

export const IsoLogo = (props: React.SVGProps<SVGSVGElement>) => <text {...props} fontSize="24" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" x="50" y="50" dominantBaseline="central">ISO</text>
export const NistLogo = (props: React.SVGProps<SVGSVGElement>) => <text {...props} fontSize="24" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" x="50" y="50" dominantBaseline="central">NIST</text>
export const CertInLogo = (props: React.SVGProps<SVGSVGElement>) => <text {...props} fontSize="18" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" x="50" y="50" dominantBaseline="central">CERT-In</text>
export const McaLogo = (props: React.SVGProps<SVGSVGElement>) => <text {...props} fontSize="24" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle" x="50" y="50" dominantBaseline="central">MCA</text>
