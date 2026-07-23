'use client';

import React, { useState } from 'react';
import { HotelOutput } from '@/types/travel';

interface HotelOptionsProps {
  hotel: HotelOutput;
  destinationCity: string;
}

// Google user content URLs support size params — replace =s10000 with =s600 for faster loading
const optimizeGoogleImg = (url: string) => {
  if (!url) return url;
  return url.replace(/=s\d+$/, '=s600');
};

// Backend sometimes returns "$$17" instead of "$17" — strip extras
const cleanPrice = (display: string) => display?.replace(/^\$+/, '$') ?? display;


const formatDate = (dateStr: string) => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
};

// Night count from check-in / check-out
const nightCount = (checkIn: string, checkOut: string) => {
  const a = new Date(checkIn);
  const b = new Date(checkOut);
  const diff = Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
  return isNaN(diff) || diff <= 0 ? null : diff;
};

export default function HotelOptions({ hotel, destinationCity }: HotelOptionsProps) {
  const options = hotel?.options || [];
  const [chosenHotelId, setChosenHotelId] = useState<string>(options[0]?.id || '');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section>
      {/* Header */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-2xl font-bold font-['Hanken_Grotesk'] text-primary">
            Hotels in {destinationCity}
          </h3>
          {hotel?.location && (
            <p className="text-xs font-mono text-on-surface-variant mt-0.5">
              {formatDate(hotel.location.checkInDate)} → {formatDate(hotel.location.checkOutDate)}
              {' · '}
              {hotel.location.travelers} traveler{hotel.location.travelers !== 1 ? 's' : ''}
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
            <span className="material-symbols-outlined text-2xl">domain_disabled</span>
          </div>
          <div className="space-y-2 flex-grow">
            <h4 className="text-base font-bold text-primary">No Hotels Found</h4>
            <p className="text-xs font-mono text-on-surface-variant leading-relaxed">
              {hotel?.recommendation || `Could not resolve hotel listings for "${destinationCity}".`}
            </p>
            {hotel?.errors && hotel.errors.length > 0 && (
              <div className="p-3 bg-surface-container rounded-lg text-xs font-mono text-on-surface-variant border border-outline-variant/60">
                <span className="font-bold text-error">Note: </span>
                {hotel.errors.join('. ')}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {options.map((hotelItem) => {
            const isChosen = chosenHotelId === hotelItem.id;
            const nights = nightCount(hotelItem.checkInDate, hotelItem.checkOutDate);
            const hasImgError = imgErrors[hotelItem.id];

            return (
              <div
                key={hotelItem.id}
                className={`card rounded-xl overflow-hidden border transition-all ${
                  isChosen
                    ? 'ring-2 ring-secondary border-secondary'
                    : 'border-outline-variant hover:border-secondary/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="sm:w-44 sm:shrink-0 h-40 sm:h-auto relative bg-surface-container overflow-hidden">
                    {hotelItem.imageUrl && !hasImgError ? (
                      <img
                        src={optimizeGoogleImg(hotelItem.imageUrl)}
                        alt={hotelItem.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [hotelItem.id]: true }))
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-on-surface-variant/40">
                          hotel
                        </span>
                      </div>
                    )}
                    {/* Hotel class badge */}
                    {hotelItem.hotelClass && (
                      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] font-mono px-2 py-0.5 rounded-full">
                        {hotelItem.hotelClass}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4 flex flex-col gap-2">
                    {/* Name + Rating */}
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-base font-semibold text-primary leading-tight flex-1">
                        {hotelItem.name}
                      </h4>
                      <div className="flex items-center gap-1 shrink-0 bg-surface-container px-2 py-0.5 rounded-lg">
                        <span
                          className="material-symbols-outlined text-[14px] text-secondary"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                        <span className="text-sm font-bold text-primary">{hotelItem.rating}</span>
                        <span className="text-[10px] font-mono text-on-surface-variant">
                          ({hotelItem.reviewCount >= 1000
                            ? `${(hotelItem.reviewCount / 1000).toFixed(1)}k`
                            : hotelItem.reviewCount})
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    {hotelItem.description && (
                      <p className="text-xs font-mono text-on-surface-variant leading-relaxed line-clamp-2">
                        {hotelItem.description}
                      </p>
                    )}

                    {/* Amenities */}
                    {hotelItem.amenities && hotelItem.amenities.length > 0 && (
                      <div className="flex gap-1.5 flex-wrap">
                        {hotelItem.amenities.slice(0, 4).map((amenity, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono bg-surface-container text-on-surface-variant px-2 py-0.5 rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                        {hotelItem.amenities.length > 4 && (
                          <span className="text-[10px] font-mono text-secondary">
                            +{hotelItem.amenities.length - 4} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Price + CTA row */}
                    <div className="flex items-end justify-between mt-auto pt-2 border-t border-outline-variant/40">
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-bold font-['Hanken_Grotesk'] text-primary">
                            {hotelItem.pricePerNightDisplay}
                          </span>
                          <span className="text-xs font-mono text-on-surface-variant">/night</span>
                        </div>
                        {nights && (
                          <p className="text-xs font-mono text-on-surface-variant">
                            Total:{' '}
                            <span className="font-semibold text-primary">
                              {cleanPrice(hotelItem.totalPriceDisplay)}
                            </span>{' '}
                            for {nights} night{nights !== 1 ? 's' : ''}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setChosenHotelId(hotelItem.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                            isChosen
                              ? 'bg-secondary text-on-secondary'
                              : 'border border-outline-variant text-primary hover:bg-surface-container'
                          }`}
                        >
                          {isChosen ? '✓ Chosen' : 'Choose'}
                        </button>

                        {hotelItem.bookingLink && (
                          <a
                            href={hotelItem.bookingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-primary text-on-primary hover:opacity-90 transition-opacity"
                          >
                            Book →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Recommendation note */}
          {hotel?.recommendation && (
            <p className="text-xs font-mono text-on-surface-variant pt-1 px-1">
              💡 {hotel.recommendation}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
