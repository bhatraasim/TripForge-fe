'use client';

import React from 'react';

interface HeroSectionProps {
  destination: string;
  origin: string;
  totalDays: number;
  flightDuration?: string;
  summaryText?: string;
}

export default function HeroSection({
  destination = 'Delhi',
  origin = 'Srinagar',
  totalDays = 3,
  flightDuration = '1h 35m',
  summaryText = 'A 3-day journey blending historic landmarks with vibrant city life. Optimal flight options and top-rated stays selected for you.'
}: HeroSectionProps) {
  const heroImage =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDky0NacBHWN-ofG0jwvv-NosDeKvo4805rPlnuYEVuvKpLei8xBb-GjMILzNkw-Mm2UVJsI_rEC0hrdtYD4ip3zIFRd4YUaThW9mn1EA-wvQdsHnWI0TR-VWMtKt9Qa7GoGAlHl55YgMWIJNalbLVuWfaKPH-q8-VWwT3znGs0tJ2Cq07u8xf0i4EkpS-qdy6ufLrPdqEe-vFWNnmypccywLgfw0jkbo2qroVKIfJsVAASal22ByM';

  return (
    <section className="relative rounded-xl overflow-hidden bg-primary-container text-on-primary shadow-md">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
        style={{ backgroundImage: `url('${heroImage}')` }}
      />
      <div className="relative z-10 p-8 md:p-12 flex flex-col justify-end min-h-[240px]">
        <span className="inline-block px-3 py-1 bg-secondary text-on-secondary text-xs font-mono rounded-full mb-4 w-max shadow-sm">
          AI Generated Trip
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-['Hanken_Grotesk'] mb-2 tracking-tight">
          Explore {destination} from {origin} in {flightDuration}
        </h2>
        <p className="text-base font-normal text-primary-fixed-dim max-w-2xl leading-relaxed">
          {summaryText}
        </p>
      </div>
    </section>
  );
}
