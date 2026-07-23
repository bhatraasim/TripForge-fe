'use client';

import React from 'react';

interface TopHeaderProps {
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  onShare: () => void;
}

export default function TopHeader({ origin, destination, startDate, endDate, onShare }: TopHeaderProps) {
  const logoUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKShXbCgRiu0Npuelx9RvUvhMtO3M50ZP117tOwd5L7onWkP5gVw2AnhO_8tSPWLE0Z2_5rFacVTRhiATWmNFQwoHYWV-sGfWFJxgZF-wwdWJLQJrbxzyOcgXqAFdVKdZiuVWhBgboGBMpoxAX4n0mBlPQMvv4z16tlSOIEZUyVPdQi44ETbPqd3ede6d2w5PnUYfvMj5YfBlyFfaBDeO7MPndzBNnLq1RyMgxO7FQr8I5ozBTRI';

  const formatDateRange = (start: string, end: string) => {
    try {
      const s = new Date(start);
      const e = new Date(end);
      const monthStr = s.toLocaleString('en-US', { month: 'long' });
      return `${monthStr} ${s.getDate()} - ${e.getDate()}`;
    } catch {
      return `${start} - ${end}`;
    }
  };

  return (
    <div className="hidden lg:flex items-center justify-between px-16 py-6 border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <img className="h-8 w-auto object-contain" alt="tripForge Travel Logo" src={logoUrl} />
        <div>
          <h2 className="text-2xl font-bold font-['Hanken_Grotesk'] text-primary m-0">
            {origin} to {destination}
          </h2>
          <p className="text-xs font-mono text-on-surface-variant m-0">
            {formatDateRange(startDate, endDate)}
          </p>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={onShare}
          className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
          title="Share Trip"
        >
          <span className="material-symbols-outlined">share</span>
        </button>
        <button
          className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors"
          title="More Options"
        >
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </div>
    </div>
  );
}
