'use client';

import React, { useState } from 'react';
import { ItineraryOutput } from '@/types/travel';

interface ItineraryTimelineProps {
  itinerary: ItineraryOutput;
}

export default function ItineraryTimeline({ itinerary }: ItineraryTimelineProps) {
  const [showTips, setShowTips] = useState(false);

  return (
    <section className="card p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary">event_note</span>
          <h3 className="text-2xl font-bold font-['Hanken_Grotesk'] text-primary">Itinerary</h3>
        </div>
        <button
          onClick={() => setShowTips(!showTips)}
          className="text-xs font-mono text-secondary hover:underline flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-base">lightbulb</span>
          {showTips ? 'Hide Tips' : 'Travel Tips'}
        </button>
      </div>

      {showTips && itinerary.generalTips && (
        <div className="mb-6 p-4 bg-tertiary-fixed/30 border border-tertiary-fixed rounded-lg text-xs font-mono text-on-tertiary-fixed-variant space-y-2 animate-fadeIn">
          <p className="font-bold flex items-center gap-1 text-primary">
            <span className="material-symbols-outlined text-sm">info</span> Local Travel Tips:
          </p>
          <ul className="list-disc list-inside space-y-1">
            {itinerary.generalTips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="relative">
        <div className="timeline-line" />

        {itinerary.days.map((dayItem) => {
          const isFirstDay = dayItem.day === 1;

          return (
            <div key={dayItem.day} className={`relative pl-8 ${dayItem.day === itinerary.days.length ? '' : 'pb-6'}`}>
              <div
                className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-4 border-surface-container-lowest z-10 ${
                  isFirstDay
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-variant text-on-surface-variant'
                }`}
              >
                {dayItem.day}
              </div>

              <h4 className="text-base font-semibold text-primary">{dayItem.theme}</h4>

              <ul className="mt-2 space-y-2 text-xs font-mono text-on-surface-variant list-disc list-inside">
                {dayItem.activities.map((activity, actIdx) => (
                  <li key={actIdx} className="hover:text-primary transition-colors" title={activity.description}>
                    <span className="font-semibold">{activity.name}</span>
                    {activity.time ? ` (${activity.time})` : ''}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => alert('Interactive Itinerary Editor opened!')}
        className="w-full mt-6 py-2 border border-outline-variant text-primary rounded-lg text-xs font-mono font-semibold hover:bg-surface-container transition-colors"
      >
        Edit Itinerary
      </button>
    </section>
  );
}
