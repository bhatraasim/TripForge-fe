'use client';

import React, { useState } from 'react';
import { PlannerInput } from '@/types/travel';

interface TripPlannerFormProps {
  onSubmitPlan: (input: PlannerInput) => void;
  isLoading: boolean;
  errorMessage?: string | null;
  user?: { name: string; email: string; avatar: string } | null;
  onSignOut?: () => void;
}

export default function TripPlannerForm({
  onSubmitPlan,
  isLoading,
  errorMessage,
  user,
  onSignOut,
}: TripPlannerFormProps) {
  const [prompt, setPrompt] = useState('Plan a 3-day historic trip to Delhi with local food experiences');
  const [origin, setOrigin] = useState('SXR');
  const [destination, setDestination] = useState('DEL');
  const [startDate, setStartDate] = useState('2026-07-28');
  const [endDate, setEndDate] = useState('2026-07-30');
  const [travelers, setTravelers] = useState(1);
  const [budgetUSD, setBudgetUSD] = useState<number | undefined>(500);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['History', 'Food']);

  const availableCategories = [
    { id: 'History', label: 'History & Heritage', icon: 'account_balance' },
    { id: 'Adventure', label: 'Adventure & Nature', icon: 'hiking' },
    { id: 'Food', label: 'Local Food & Culinary', icon: 'restaurant' },
    { id: 'Culture', label: 'Culture & Arts', icon: 'museum' },
    { id: 'Relaxation', label: 'Relaxation & Wellness', icon: 'spa' },
    { id: 'Nightlife', label: 'Nightlife & Bars', icon: 'local_bar' },
    { id: 'Shopping', label: 'Shopping & Bazaars', icon: 'shopping_bag' },
  ];

  const toggleCategory = (catId: string) => {
    if (selectedCategories.includes(catId)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== catId));
    } else {
      setSelectedCategories([...selectedCategories, catId]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitPlan({
      prompt,
      origin: origin.toUpperCase(),
      destination: destination.toUpperCase(),
      startDate,
      endDate,
      travelers,
      budgetUSD,
      preferences: selectedCategories,
    });
  };

  return (
    <div className="min-h-screen bg-surface p-4 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header bar with user profile */}
        <div className="flex items-center justify-between pb-6 border-b border-outline-variant">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold font-['Hanken_Grotesk'] text-primary">tripForge</span>
            <span className="text-xs font-mono bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-full font-semibold">
              AI Planner
            </span>
          </div>

          {user && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-outline-variant" />
                <span className="text-xs font-mono text-primary font-semibold hidden sm:inline">{user.name}</span>
              </div>
              <button
                onClick={onSignOut}
                className="text-xs font-mono text-on-surface-variant hover:text-error transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-5xl font-bold font-['Hanken_Grotesk'] text-primary tracking-tight">
            Where is your next adventure?
          </h2>
          <p className="text-sm font-normal text-on-surface-variant leading-relaxed">
            Enter your trip preferences or describe your ideal vacation. Our AI will search flights, top hotels, and generate a customized day-by-day itinerary.
          </p>
        </div>

        {/* Error Banner Alert */}
        {errorMessage && (
          <div className="p-4 bg-error-container text-on-error-container border border-error/30 rounded-xl flex items-start gap-3 text-xs font-mono">
            <span className="material-symbols-outlined text-xl shrink-0">error</span>
            <div className="space-y-1">
              <p className="font-bold">Backend Request Error</p>
              <p className="leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Main Form Card */}
        <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 shadow-lg space-y-6">
          {/* AI Prompt Input Box */}
          <div>
            <label className="block text-xs font-mono font-bold text-primary mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary text-base">auto_awesome</span>
              AI Trip Prompt / Description
            </label>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Plan a 3-day historic trip to Delhi focusing on Mughal architecture and street food..."
              className="w-full bg-surface-container border border-outline-variant rounded-xl p-4 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-secondary transition-all resize-none"
            />
          </div>

          {/* Route & Dates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Origin & Destination */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1">Origin (Airport/City)</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant text-base">flight_takeoff</span>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="SXR"
                    required
                    className="w-full bg-surface-container border border-outline-variant rounded-lg py-2.5 pl-10 pr-3 text-xs font-mono text-primary focus:ring-2 focus:ring-secondary focus:outline-none uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1">Destination</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-3 text-on-surface-variant text-base">flight_land</span>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="DEL"
                    required
                    className="w-full bg-surface-container border border-outline-variant rounded-lg py-2.5 pl-10 pr-3 text-xs font-mono text-primary focus:ring-2 focus:ring-secondary focus:outline-none uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Start & End Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1">Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  className="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-3 text-xs font-mono text-primary focus:ring-2 focus:ring-secondary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-on-surface-variant mb-1">End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  className="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-3 text-xs font-mono text-primary focus:ring-2 focus:ring-secondary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Travelers & Budget Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-on-surface-variant mb-1">Travelers</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setTravelers(num)}
                    className={`flex-1 py-2 rounded-lg text-xs font-mono font-semibold border transition-all ${
                      travelers === num
                        ? 'bg-secondary text-on-secondary border-secondary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant border-outline-variant hover:bg-surface-variant'
                    }`}
                  >
                    {num} {num === 1 ? 'Person' : 'People'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-on-surface-variant mb-1">Max Budget (USD, optional)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-xs font-mono text-on-surface-variant">$</span>
                <input
                  type="number"
                  value={budgetUSD || ''}
                  onChange={(e) => setBudgetUSD(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="e.g. 500"
                  className="w-full bg-surface-container border border-outline-variant rounded-lg py-2 pl-7 pr-3 text-xs font-mono text-primary focus:ring-2 focus:ring-secondary focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Category Selectors */}
          <div>
            <label className="block text-xs font-mono font-bold text-primary mb-2">
              Trip Categories & Preferences
            </label>
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategories.includes(cat.id);
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono border transition-all ${
                      isSelected
                        ? 'bg-secondary-container text-on-secondary-container border-secondary font-bold shadow-sm'
                        : 'bg-surface-container text-on-surface-variant border-outline-variant hover:bg-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">{cat.icon}</span>
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold font-['Hanken_Grotesk'] text-lg hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <span className="material-symbols-outlined animate-spin text-2xl">progress_activity</span>
                <span>Synthesizing Flights, Hotels & Itinerary...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-2xl">explore</span>
                <span>Generate Trip Plan</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
