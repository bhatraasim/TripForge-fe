'use client';

import React, { useState } from 'react';

interface FloatingChatInputProps {
  onSearch: (prompt: string, selectedPill?: string) => void;
  isLoading: boolean;
}

export default function FloatingChatInput({ onSearch, isLoading }: FloatingChatInputProps) {
  const [inputQuery, setInputQuery] = useState('');
  const [selectedPill, setSelectedPill] = useState<string | null>(null);

  const pills = ['Category', 'Days', 'Start Date', 'End Date', 'Travelers', 'Round Trip'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim() && !selectedPill) return;
    onSearch(inputQuery || `Plan trip filtered by ${selectedPill}`, selectedPill || undefined);
    setInputQuery('');
  };

  const handlePillClick = (pillName: string) => {
    if (selectedPill === pillName) {
      setSelectedPill(null);
    } else {
      setSelectedPill(pillName);
    }
  };

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="max-w-[800px] mx-auto pointer-events-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant shadow-lg rounded-2xl overflow-hidden flex flex-col transition-all"
        >
          {/* Category Pills */}
          <div className="px-4 py-3 border-b border-outline-variant bg-surface-container-high/50 flex gap-2 overflow-x-auto no-scrollbar">
            {pills.map((pill) => {
              const isSelected = selectedPill === pill;
              return (
                <button
                  type="button"
                  key={pill}
                  onClick={() => handlePillClick(pill)}
                  className={`whitespace-nowrap px-4 py-1.5 rounded-full border border-outline-variant text-xs font-mono transition-colors ${
                    isSelected
                      ? 'bg-secondary text-on-secondary border-secondary font-bold'
                      : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>

          {/* Chat Input Area */}
          <div className="p-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => alert('Add attachment or trip preference')}
              className="p-2 text-on-surface-variant hover:bg-surface-variant rounded-full transition-colors"
              title="Add context"
            >
              <span className="material-symbols-outlined">add</span>
            </button>
            <div className="flex-grow relative">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask tripForge about your trip..."
                disabled={isLoading}
                className="w-full bg-surface-container border-none rounded-full py-3 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-all text-primary placeholder-on-surface-variant"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="p-3 bg-primary text-on-primary rounded-full hover:opacity-90 transition-opacity shadow-sm disabled:opacity-50 flex items-center justify-center"
              title="Send Request"
            >
              {isLoading ? (
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
              ) : (
                <span className="material-symbols-outlined">send</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
