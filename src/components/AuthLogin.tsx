'use client';

import React from 'react';

interface AuthLoginProps {
  onLoginSuccess: (user: { name: string; email: string; avatar: string }) => void;
}

export default function AuthLogin({ onLoginSuccess }: AuthLoginProps) {
  const logoUrl =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAMKShXbCgRiu0Npuelx9RvUvhMtO3M50ZP117tOwd5L7onWkP5gVw2AnhO_8tSPWLE0Z2_5rFacVTRhiATWmNFQwoHYWV-sGfWFJxgZF-wwdWJLQJrbxzyOcgXqAFdVKdZiuVWhBgboGBMpoxAX4n0mBlPQMvv4z16tlSOIEZUyVPdQi44ETbPqd3ede6d2w5PnUYfvMj5YfBlyFfaBDeO7MPndzBNnLq1RyMgxO7FQr8I5ozBTRI';

  const handleGoogleLogin = () => {
    // Simulated Google OAuth login
    onLoginSuccess({
      name: 'Rasim',
      email: 'rasim@example.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    });
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest flex items-center justify-center p-4 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-secondary-container/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl p-8 relative z-10 text-center">
        {/* Logo Branding */}
        <div className="flex flex-col items-center mb-6">
          <img src={logoUrl} alt="tripForge Logo" className="w-16 h-16 object-contain mb-3" />
          <h1 className="text-4xl font-bold font-['Hanken_Grotesk'] text-primary tracking-tight">tripForge</h1>
          <p className="text-xs font-mono text-secondary mt-1">AI-Powered Travel Intelligence</p>
        </div>

        <p className="text-sm font-normal text-on-surface-variant mb-8 leading-relaxed">
          Sign in to generate personalized travel itineraries, compare live flights, and find top-rated hotels in seconds.
        </p>

        {/* Google Sign-In Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest border border-outline-variant hover:bg-surface-container py-3.5 px-4 rounded-xl text-sm font-semibold text-primary shadow-sm hover:shadow transition-all group"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span className="group-hover:text-secondary transition-colors">Continue with Google</span>
        </button>

        {/* Feature Badges */}
        <div className="mt-8 pt-6 border-t border-outline-variant/60 grid grid-cols-3 gap-2 text-center">
          <div className="p-2">
            <span className="material-symbols-outlined text-secondary text-2xl mb-1">smart_toy</span>
            <p className="text-[10px] font-mono text-on-surface-variant">AI Planner</p>
          </div>
          <div className="p-2">
            <span className="material-symbols-outlined text-secondary text-2xl mb-1">flight_takeoff</span>
            <p className="text-[10px] font-mono text-on-surface-variant">Live Flights</p>
          </div>
          <div className="p-2">
            <span className="material-symbols-outlined text-secondary text-2xl mb-1">hotel</span>
            <p className="text-[10px] font-mono text-on-surface-variant">Best Hotels</p>
          </div>
        </div>
      </div>
    </div>
  );
}
