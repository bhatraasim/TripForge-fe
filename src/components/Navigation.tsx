'use client';

import React, { useState } from 'react';

interface NavigationProps {
  onNewTripClick: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export default function Navigation({ onNewTripClick, activeNav, setActiveNav }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'trips', label: 'My Trips', icon: 'flight_takeoff' },
    { id: 'explore', label: 'Explore', icon: 'explore' },
    { id: 'ai', label: 'AI Assistant', icon: 'smart_toy' },
  ];

  const logoUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKShXbCgRiu0Npuelx9RvUvhMtO3M50ZP117tOwd5L7onWkP5gVw2AnhO_8tSPWLE0Z2_5rFacVTRhiATWmNFQwoHYWV-sGfWFJxgZF-wwdWJLQJrbxzyOcgXqAFdVKdZiuVWhBgboGBMpoxAX4n0mBlPQMvv4z16tlSOIEZUyVPdQi44ETbPqd3ede6d2w5PnUYfvMj5YfBlyFfaBDeO7MPndzBNnLq1RyMgxO7FQr8I5ozBTRI';

  return (
    <>
      {/* TopNavBar (Mobile only) */}
      <header className="sticky top-0 z-50 flex justify-between items-center w-full px-4 h-16 bg-surface-container-lowest/80 backdrop-blur-md lg:hidden border-b border-outline-variant dark:border-outline shadow-sm">
        <div className="flex items-center gap-2">
          <img src={logoUrl} alt="tripForge Logo" className="w-8 h-8 object-contain" />
          <span className="text-2xl font-bold text-primary font-['Hanken_Grotesk']">tripForge</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-primary hover:bg-surface-container p-2 rounded-full transition-colors"
            title="Notifications"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button
            onClick={() => setActiveNav('settings')}
            className="text-primary hover:bg-surface-container p-2 rounded-full transition-colors"
            title="Settings"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* SideNavBar (Desktop) */}
      <nav className="bg-surface-container-low h-screen w-64 hidden lg:flex flex-col fixed left-0 top-0 z-40 p-4 border-r border-outline-variant">
        <div className="mb-8 px-4 flex flex-col items-center">
          <img className="w-12 h-12 mb-2 object-contain" alt="tripForge Travel Logo" src={logoUrl} />
          <h1 className="text-3xl font-bold text-primary font-['Hanken_Grotesk']">tripForge</h1>
          <p className="text-xs font-mono text-secondary mt-1">AI Travel Planner</p>
        </div>

        <button
          onClick={onNewTripClick}
          className="mb-6 w-full bg-secondary-container text-on-secondary-container py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined">add</span>
          New Trip
        </button>

        <ul className="flex flex-col gap-2 flex-grow">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left ${
                    isActive
                      ? 'bg-secondary-container text-on-secondary-container font-bold translate-x-1'
                      : 'text-on-surface-variant hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className="text-xs font-mono">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto">
          <button
            onClick={() => setActiveNav('support')}
            className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high transition-all rounded-lg text-left"
          >
            <span className="material-symbols-outlined">help</span>
            <span className="text-xs font-mono">Support</span>
          </button>
        </div>
      </nav>

      {/* BottomNavBar (Mobile only) */}
      <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 py-3 lg:hidden bg-surface-container-highest rounded-t-xl border-t border-outline-variant shadow-lg">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center justify-center transition-colors p-2 rounded-lg ${
                isActive
                  ? 'text-secondary font-bold bg-secondary-fixed/20 px-4 py-1 scale-95 duration-200'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="text-[10px] font-mono mt-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
