'use client';

import React, { useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import TripPlannerForm from '@/components/TripPlannerForm';
import Navigation from '@/components/Navigation';
import TopHeader from '@/components/TopHeader';
import HeroSection from '@/components/HeroSection';
import FlightOptions from '@/components/FlightOptions';
import HotelOptions from '@/components/HotelOptions';
import ItineraryTimeline from '@/components/ItineraryTimeline';
import FloatingChatInput from '@/components/FloatingChatInput';
import { planTrip } from '@/lib/api';
import { PlannerInput, TripPlanResponse } from '@/types/travel';

type ViewState = 'planner' | 'results';

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [viewState, setViewState] = useState<ViewState>('planner');
  const [tripData, setTripData] = useState<TripPlanResponse | null>(null);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const showToast = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 5000);
  };

  // Redirect to login if not authenticated
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <span className="material-symbols-outlined text-4xl text-secondary animate-spin">
          progress_activity
        </span>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const user = session?.user;

  const handleFormSubmit = async (input: PlannerInput) => {
    setIsLoading(true);
    setFormError(null);
    showToast('Sending live request to Express backend...');

    try {
      const response = await planTrip(input);
      const raw = response as any;
      // Normalize backend key names
      const normalized: TripPlanResponse = {
        planner:   raw.planner   ?? raw.plannerOutput   ?? raw['Planner output'],
        flight:    raw.flight    ?? raw.flightOutput    ?? raw['Flight output']  ?? raw.flights,
        hotel:     raw.hotel     ?? raw.hotelOutput     ?? raw['Hotel output']   ?? raw.hotels,
        itinerary: raw.itinerary ?? raw.itineraryOutput ?? raw['Itinerary output'],
      };
      setTripData(normalized);
      setViewState('results');
      showToast('Trip itinerary & options loaded successfully!');
    } catch (err: any) {
      console.error('Express API request error:', err);
      const msg = err?.message || 'Pipeline failed to process request.';
      setFormError(msg);
      showToast(`Error: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFloatingChatSearch = async (promptQuery: string, selectedPill?: string) => {
    if (!tripData) return;
    setIsLoading(true);
    showToast(`Sending refinement to Express backend: "${promptQuery}"...`);

    try {
      const currentInput: PlannerInput = {
        prompt: promptQuery,
        origin: tripData.planner.origin,
        destination: tripData.planner.destination,
        startDate: tripData.planner.startDate,
        endDate: tripData.planner.endDate,
        travelers: tripData.planner.travelers,
        preferences: selectedPill ? [selectedPill] : tripData.planner.preferences,
      };

      const response = await planTrip(currentInput);
      const raw = response as any;
      const normalized: TripPlanResponse = {
        planner:   raw.planner   ?? raw.plannerOutput   ?? raw['Planner output'],
        flight:    raw.flight    ?? raw.flightOutput    ?? raw['Flight output']  ?? raw.flights,
        hotel:     raw.hotel     ?? raw.hotelOutput     ?? raw['Hotel output']   ?? raw.hotels,
        itinerary: raw.itinerary ?? raw.itineraryOutput ?? raw['Itinerary output'],
      };
      setTripData(normalized);
      showToast('Updated trip options from backend!');
    } catch (err: any) {
      console.error('Refinement error:', err);
      showToast(`Backend error: ${err?.message || 'Failed to refine trip'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Trip link copied to clipboard!');
    } else {
      showToast('Sharing trip...');
    }
  };

  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' });
  };

  // Planner Form View
  if (viewState === 'planner') {
    return (
      <TripPlannerForm
        onSubmitPlan={handleFormSubmit}
        isLoading={isLoading}
        errorMessage={formError}
        user={user ? { name: user.name ?? '', email: user.email ?? '', avatar: user.image ?? '' } : null}
        onSignOut={handleSignOut}
      />
    );
  }

  // Results View
  if (!tripData) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4">
        <span className="material-symbols-outlined text-4xl text-secondary animate-spin mb-3">
          progress_activity
        </span>
        <p className="text-sm font-mono text-on-surface-variant">Waiting for backend response...</p>
        <button
          onClick={() => setViewState('planner')}
          className="mt-4 px-4 py-2 bg-surface-container border border-outline-variant text-xs font-mono rounded-lg"
        >
          Back to Planner Form
        </button>
      </div>
    );
  }

  const { planner, flight, hotel, itinerary } = tripData;

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface">
      <Navigation
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onNewTripClick={() => setViewState('planner')}
      />

      <div className="lg:ml-64 flex flex-col min-h-screen pb-48">
        <TopHeader
          origin={planner?.origin || 'DEL'}
          destination={planner?.destination || 'SXR'}
          startDate={planner?.startDate || ''}
          endDate={planner?.endDate || ''}
          onShare={handleShare}
        />

        {/* Context Bar */}
        <div className="bg-surface-container-high px-4 md:px-16 py-3 border-b border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user?.image && (
              <img
                src={user.image}
                alt={user.name ?? ''}
                className="w-6 h-6 rounded-full"
                referrerPolicy="no-referrer"
              />
            )}
            <span className="text-xs font-mono text-on-surface-variant">
              {user?.name ?? 'Traveler'} · {planner?.travelers || 1} traveler · {planner?.preferences?.join(', ') || 'Custom'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewState('planner')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-lowest border border-outline-variant hover:bg-surface-container rounded-lg text-xs font-mono font-semibold text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">edit</span>
              Modify
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant hover:bg-surface-container rounded-lg text-xs font-mono text-on-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-sm">logout</span>
              Sign out
            </button>
          </div>
        </div>

        {notification && (
          <div className="fixed top-4 right-4 z-50 bg-secondary text-on-secondary px-4 py-2 rounded-lg shadow-lg text-xs font-mono animate-bounce max-w-md">
            {notification}
          </div>
        )}

        <main className="flex-grow p-4 md:p-16 max-w-[1280px] w-full mx-auto space-y-8">
          <HeroSection
            destination={hotel?.location?.resolvedCity || itinerary?.destination || planner?.destination || 'Srinagar'}
            origin={planner?.origin || 'DEL'}
            totalDays={itinerary?.totalDays || 3}
            flightDuration={flight?.options?.[0]?.totalDurationDisplay || '1h 35m'}
            summaryText={`A ${itinerary?.totalDays || 3}-day journey with optimal flight options and top-rated stays selected for you.`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-8">
              <FlightOptions
                flight={flight}
                destinationCity={hotel?.location?.resolvedCity || planner?.destination || 'Srinagar'}
              />
              <HotelOptions
                hotel={hotel}
                destinationCity={hotel?.location?.resolvedCity || planner?.destination || 'Srinagar'}
              />
            </div>
            <div className="lg:col-span-4">
              <ItineraryTimeline
                itinerary={itinerary || { destination: 'Srinagar', totalDays: 3, days: [], generalTips: [] }}
              />
            </div>
          </div>
        </main>
      </div>

      <FloatingChatInput onSearch={handleFloatingChatSearch} isLoading={isLoading} />
    </div>
  );
}
