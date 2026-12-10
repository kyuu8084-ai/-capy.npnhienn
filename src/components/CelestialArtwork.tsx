import React from 'react';
import type { TarotCard } from '../data/divinationData';

export const BrandNatalWheel: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => {
  const houses = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Biểu đồ sao 12 nhà minh họa của @_capy.npnhien_"
    >
      <defs>
        <radialGradient id="natalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7FA" />
          <stop offset="62%" stopColor="#FFEBF2" />
          <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="180" cy="180" r="168" fill="url(#natalGlow)" />
      <circle cx="180" cy="180" r="154" stroke="#E5B7C9" strokeWidth="1.5" />
      <circle cx="180" cy="180" r="126" stroke="#DF9BB5" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="180" cy="180" r="82" stroke="#9FC7D3" strokeWidth="1.2" />
      <circle cx="180" cy="180" r="32" fill="#FFF9E6" stroke="#E5C97B" strokeWidth="1.5" />

      {houses.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 180 + Math.cos(rad) * 32;
        const y1 = 180 + Math.sin(rad) * 32;
        const x2 = 180 + Math.cos(rad) * 154;
        const y2 = 180 + Math.sin(rad) * 154;
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#EAD1DA"
            strokeWidth="1"
          />
        );
      })}

      {/* Aspect triangle inside wheel */}
      <polygon
        points="180,98 252,222 108,222"
        stroke="#C94F83"
        strokeWidth="1.4"
        strokeOpacity="0.65"
        fill="#FCE7F0"
        fillOpacity="0.22"
      />
      <polygon
        points="180,262 252,138 108,138"
        stroke="#629FB0"
        strokeWidth="1.2"
        strokeOpacity="0.6"
        fill="none"
      />

      {/* Planetary nodes */}
      <circle cx="180" cy="98" r="7" fill="#FFF1B8" stroke="#C99A3B" strokeWidth="1.5" />
      <circle cx="252" cy="222" r="6" fill="#FCE7F0" stroke="#C94F83" strokeWidth="1.5" />
      <circle cx="108" cy="222" r="6" fill="#E8F5F8" stroke="#4D8A99" strokeWidth="1.5" />
      <circle cx="252" cy="138" r="5" fill="#FFF" stroke="#DF6F9C" strokeWidth="1.5" />
      <circle cx="108" cy="138" r="5" fill="#FFF" stroke="#629FB0" strokeWidth="1.5" />

      {/* Center crescent moon & star */}
      <path
        d="M185 168C176 168 170 174 170 181C170 188 176 194 185 194C181 191 179 186 179 181C179 176 181 171 185 168Z"
        fill="#C94F83"
      />
      <circle cx="188" cy="176" r="2.2" fill="#C94F83" />

      {/* Cardinal labels */}
      <text x="180" y="18" textAnchor="middle" fill="#8C7E83" fontSize="11" fontWeight="600">
        MC · Sự nghiệp
      </text>
      <text x="180" y="352" textAnchor="middle" fill="#8C7E83" fontSize="11" fontWeight="600">
        IC · Gia đình
      </text>
      <text x="20" y="184" textAnchor="start" fill="#C94F83" fontSize="11" fontWeight="600">
        ASC
      </text>
      <text x="340" y="184" textAnchor="end" fill="#4D8A99" fontSize="11" fontWeight="600">
        DSC
      </text>
    </svg>
  );
};

export const TarotMotifArtwork: React.FC<{ motif: TarotCard['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'sun':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="15" fill="#FFF1B8" stroke="#C98A2C" strokeWidth="1.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={a}
                x1={40 + Math.cos(rad) * 20}
                y1={40 + Math.sin(rad) * 20}
                x2={40 + Math.cos(rad) * 28}
                y2={40 + Math.sin(rad) * 28}
                stroke="#C98A2C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#F2F8FA" stroke="#80B9C8" strokeWidth="1.2" />
          <path
            d="M46 22C35 22 28 30 28 40C28 50 35 58 46 58C39 54 36 47 36 40C36 33 39 26 46 22Z"
            fill="#80B9C8"
          />
          <circle cx="52" cy="32" r="2.2" fill="#C94F83" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#FFF0F5" stroke="#E7A1BB" strokeWidth="1.2" />
          <path
            d="M40 54C40 54 24 44.5 24 34C24 29.5 27.6 26 32 26C35.2 26 38.2 27.8 40 30.6C41.8 27.8 44.8 26 48 26C52.4 26 56 29.5 56 34C56 44.5 40 54 40 54Z"
            fill="#F7C2D6"
            stroke="#C94F83"
            strokeWidth="1.6"
          />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#FFF9E6" stroke="#DFC070" strokeWidth="1.2" />
          <rect x="30" y="28" width="20" height="26" rx="4" fill="#FFF" stroke="#9B7A82" strokeWidth="1.5" />
          <path d="M40 35L42.2 40L47 41L42.2 42L40 47L37.8 42L33 41L37.8 40L40 35Z" fill="#DF6F9C" />
          <path d="M35 28C35 24 45 24 45 28" stroke="#9B7A82" strokeWidth="1.5" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#F4FAFC" stroke="#80B9C8" strokeWidth="1.4" />
          <polygon points="40,18 45,35 62,40 45,45 40,62 35,45 18,40 35,35" fill="#FFE4EE" stroke="#C94F83" strokeWidth="1.3" />
          <circle cx="40" cy="40" r="3.5" fill="#C94F83" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" className="w-14 h-14 mx-auto" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="24" fill="#FFF4F8" stroke="#DF8AAD" strokeWidth="1.3" />
          <path
            d="M40 20L44.5 35.5L60 40L44.5 44.5L40 60L35.5 44.5L20 40L35.5 35.5L40 20Z"
            fill="#FFF1B8"
            stroke="#C94F83"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
};
