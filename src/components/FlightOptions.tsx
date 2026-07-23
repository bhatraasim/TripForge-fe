'use client';

import React, { useState } from 'react';
import { FlightOutput } from '@/types/travel';

interface FlightOptionsProps {
  flight: FlightOutput;
  destinationCity: string;
}

export default function FlightOptions({ flight, destinationCity }: FlightOptionsProps) {
  const options = flight?.options || [];
  const [selectedFlightId, setSelectedFlightId] = useState<string>(options[0]?.id || '');

  const priceContext = flight?.priceContext;

  // Format "2026-07-28 09:45" → "09:45"
  const parseTime = (datetime: string) => {
    if (!datetime) return '';
    const parts = datetime.split(' ');
    return parts[1] || parts[0];
  };

  // Format "2026-07-28 09:45" → "28 Jul"
  const parseDate = (datetime: string) => {
    if (!datetime) return '';
    const datePart = datetime.split(' ')[0];
    const d = new Date(datePart);
    if (isNaN(d.getTime())) return datePart;
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  };

  return (
    <section>
      {/* Header */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-2xl font-bold font-['Hanken_Grotesk'] text-primary">
            Flights to {destinationCity}
          </h3>
          {priceContext && (
            <p className="text-xs font-mono text-on-surface-variant mt-0.5">
              Prices are{' '}
              <span className="font-semibold text-secondary capitalize">
                {priceContext.currentLevel}
              </span>{' '}
              — typical range: {priceContext.typicalRange}
            </p>
          )}
        </div>
        {options.length > 0 && (
          <span className="text-xs font-mono text-secondary">
            {options.length} option{options.length !== 1 ? 's' : ''} found
          </span>
        )}
      </div>

      {options.length === 0 ? (
        <div className="card p-6 bg-surface-container-lowest border border-outline-variant rounded-xl flex flex-col md:flex-row items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-error-container text-on-error-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">flight_off</span>
          </div>
          <div className="space-y-2 flex-grow">
            <h4 className="text-base font-bold text-primary">No Flights Found</h4>
            <p className="text-xs font-mono text-on-surface-variant leading-relaxed">
              {flight?.recommendation || `Flight search could not locate options for this route.`}
            </p>
            {flight?.errors && flight.errors.length > 0 && (
              <div className="p-3 bg-surface-container rounded-lg text-xs font-mono text-on-surface-variant border border-outline-variant/60">
                <span className="font-bold text-error">Note: </span>
                {flight.errors.join('. ')}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {options.map((flightItem) => {
            const isSelected = selectedFlightId === flightItem.id;
            const depTime = parseTime(flightItem.departureTime);
            const arrTime = parseTime(flightItem.arrivalTime);
            const depDate = parseDate(flightItem.departureTime);

            return (
              <div
                key={flightItem.id}
                onClick={() => setSelectedFlightId(flightItem.id)}
                className={`card p-4 cursor-pointer transition-all rounded-xl border ${
                  isSelected
                    ? 'ring-2 ring-secondary border-secondary bg-surface-container-lowest'
                    : 'border-outline-variant hover:border-secondary/50 hover:bg-surface-container-lowest'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Airline + Flight Number */}
                  <div className="flex items-center gap-3 min-w-[140px]">
                    <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-on-surface-variant text-xl">
                        flight
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary leading-tight">
                        {flightItem.airline}
                      </p>
                      <p className="text-xs font-mono text-on-surface-variant">
                        {flightItem.flightNumber}
                      </p>
                    </div>
                  </div>

                  {/* Route: DEP → ARR */}
                  <div className="flex-1 flex items-center justify-center gap-2">
                    {/* Departure */}
                    <div className="text-center">
                      <p className="text-lg font-bold font-['Hanken_Grotesk'] text-primary leading-none">
                        {depTime}
                      </p>
                      <p className="text-xs font-mono text-on-surface-variant">
                        {flightItem.departureCode}
                      </p>
                      <p className="text-[10px] font-mono text-on-surface-variant/70">{depDate}</p>
                    </div>

                    {/* Duration + stops */}
                    <div className="flex flex-col items-center gap-0.5 flex-1 max-w-[100px]">
                      <p className="text-[10px] font-mono text-on-surface-variant">
                        {flightItem.totalDurationDisplay}
                      </p>
                      <div className="w-full flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                        <div className="flex-1 h-px bg-outline-variant" />
                        <span className="material-symbols-outlined text-secondary text-base leading-none">
                          flight
                        </span>
                        <div className="flex-1 h-px bg-outline-variant" />
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                      </div>
                      <p className="text-[10px] font-mono text-secondary font-semibold">
                        {flightItem.stopsCount === 0 ? 'Nonstop' : `${flightItem.stopsCount} stop`}
                      </p>
                    </div>

                    {/* Arrival */}
                    <div className="text-center">
                      <p className="text-lg font-bold font-['Hanken_Grotesk'] text-primary leading-none">
                        {arrTime}
                      </p>
                      <p className="text-xs font-mono text-on-surface-variant">
                        {flightItem.arrivalCode}
                      </p>
                      <p className="text-[10px] font-mono text-on-surface-variant/70">{depDate}</p>
                    </div>
                  </div>

                  {/* Price + Tags + Select */}
                  <div className="flex flex-col items-end gap-2 min-w-[90px]">
                    <p className="text-xl font-bold font-['Hanken_Grotesk'] text-primary leading-none">
                      {flightItem.priceDisplay}
                    </p>
                    {flightItem.oftenDelayed && (
                      <span className="text-[10px] font-mono bg-error-container text-on-error-container px-1.5 py-0.5 rounded">
                        Often delayed
                      </span>
                    )}
                    <button
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                        isSelected
                          ? 'bg-secondary text-on-secondary'
                          : 'border border-outline-variant text-primary hover:bg-surface-container'
                      }`}
                    >
                      {isSelected ? '✓ Selected' : 'Select'}
                    </button>
                  </div>
                </div>

                {/* Tags row */}
                {flightItem.tags && flightItem.tags.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap mt-3 pt-3 border-t border-outline-variant/40">
                    {flightItem.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded-full font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {/* Recommendation note */}
          {flight?.recommendation && (
            <p className="text-xs font-mono text-on-surface-variant pt-1 px-1">
              💡 {flight.recommendation}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
