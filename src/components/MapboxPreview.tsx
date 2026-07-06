'use client';

import React, { useState } from 'react';
import { MapPin, ArrowRightLeft, ShieldAlert } from 'lucide-react';

interface Hub {
  id: string;
  name: string;
  x: number; // SVG coordinates
  y: number;
  country: 'South Africa' | 'Zimbabwe' | 'Border';
  description: string;
  stats: string;
}

const hubs: Hub[] = [
  {
    id: 'jhb',
    name: 'Johannesburg Hub',
    x: 180,
    y: 280,
    country: 'South Africa',
    description: 'Primary registration and coordination office. Distributes transport vouchers and matches cases.',
    stats: '12 Cases Pending Transit'
  },
  {
    id: 'beit',
    name: 'Beitbridge Border Post',
    x: 280,
    y: 160,
    country: 'Border',
    description: 'Transit assistance center. Provides meals, medical checkups, and travel document clearance.',
    stats: '84 Meals Distributed Today'
  },
  {
    id: 'byo',
    name: 'Bulawayo Center',
    x: 200,
    y: 90,
    country: 'Zimbabwe',
    description: 'Primary Matabeleland reintegration center. Reconnects returnees with local community groups.',
    stats: '45 Returnees Reintegrated'
  },
  {
    id: 'hre',
    name: 'Harare Headquarters',
    x: 350,
    y: 60,
    country: 'Zimbabwe',
    description: 'National office and reintegration hub. Provides small business grants and vocational training.',
    stats: '96 Families Assisted'
  }
];

export default function MapboxPreview() {
  const [activeHub, setActiveHub] = useState<Hub | null>(null);

  return (
    <div className="relative w-full rounded-2xl border border-blue-900/40 bg-slate-950/80 p-6 backdrop-blur-md shadow-xl overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            Mapbox Corridor Intel
          </h3>
          <p className="text-xs text-slate-400">Live pilot corridor: South Africa to Zimbabwe</p>
        </div>
        <div className="flex gap-2 text-xs">
          <span className="flex items-center gap-1 bg-blue-950/60 border border-blue-800/40 px-2 py-1 rounded text-blue-300">
            <span className="w-2 h-2 rounded-full bg-blue-500" /> South Africa
          </span>
          <span className="flex items-center gap-1 bg-yellow-950/60 border border-yellow-800/40 px-2 py-1 rounded text-yellow-300">
            <span className="w-2 h-2 rounded-full bg-yellow-500" /> Zimbabwe
          </span>
          <span className="flex items-center gap-1 bg-red-950/60 border border-red-800/40 px-2 py-1 rounded text-red-300">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Transit Border
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Interactive Map */}
        <div className="lg:col-span-2 relative aspect-[4/3] w-full rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center justify-center p-4">
          <svg
            viewBox="0 0 500 380"
            className="w-full h-full max-h-[300px]"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background Map Contours (Mock borders) */}
            {/* Zimbabwe Map Boundary */}
            <path
              d="M 120,80 Q 200,30 350,40 Q 420,70 380,140 Q 280,160 250,150 Q 150,110 120,80 Z"
              fill="rgba(234, 179, 8, 0.05)"
              stroke="rgba(234, 179, 8, 0.25)"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            {/* South Africa Map Boundary (Upper Section) */}
            <path
              d="M 60,320 Q 120,220 280,160 Q 320,240 380,300 Q 240,360 60,320 Z"
              fill="rgba(59, 130, 246, 0.05)"
              stroke="rgba(59, 130, 246, 0.25)"
              strokeWidth="2"
              strokeDasharray="4 2"
            />

            {/* Beitbridge Border Line */}
            <line
              x1="240"
              y1="150"
              x2="310"
              y2="165"
              stroke="rgba(239, 68, 68, 0.5)"
              strokeWidth="3"
            />

            {/* Path lines */}
            {/* JHB to Beitbridge */}
            <path
              d="M 180,280 C 210,240 240,200 280,160"
              fill="none"
              stroke="rgba(239, 68, 68, 0.4)"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Beitbridge to Bulawayo */}
            <path
              d="M 280,160 C 250,130 220,110 200,90"
              fill="none"
              stroke="rgba(234, 179, 8, 0.4)"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="animate-[dash_20s_linear_infinite]"
            />
            {/* Beitbridge to Harare */}
            <path
              d="M 280,160 C 310,120 330,90 350,60"
              fill="none"
              stroke="rgba(234, 179, 8, 0.4)"
              strokeWidth="2"
              strokeDasharray="5 5"
              className="animate-[dash_20s_linear_infinite]"
            />

            {/* Route Arrows / Animations */}
            <circle r="4" fill="#ef4444">
              <animateMotion
                path="M 180,280 C 210,240 240,200 280,160"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#eab308">
              <animateMotion
                path="M 280,160 C 250,130 220,110 200,90"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#eab308">
              <animateMotion
                path="M 280,160 C 310,120 330,90 350,60"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Labels */}
            <text x="70" y="300" fill="#60a5fa" fontSize="12" fontWeight="bold" opacity="0.6">SOUTH AFRICA</text>
            <text x="280" y="30" fill="#facc15" fontSize="12" fontWeight="bold" opacity="0.6">ZIMBABWE</text>
            <text x="315" y="180" fill="#f87171" fontSize="10" fontWeight="bold" opacity="0.8">Beitbridge Border</text>

            {/* Hub Pins */}
            {hubs.map((hub) => {
              const isSelected = activeHub?.id === hub.id;
              let pinColor = 'fill-blue-500';
              if (hub.country === 'Zimbabwe') pinColor = 'fill-yellow-500';
              if (hub.country === 'Border') pinColor = 'fill-red-500';

              return (
                <g
                  key={hub.id}
                  className="cursor-pointer group"
                  onClick={() => setActiveHub(hub)}
                >
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 10 : 6}
                    className={`${pinColor} transition-all duration-300 group-hover:scale-125 opacity-80`}
                  />
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? 16 : 12}
                    fill="none"
                    stroke={hub.country === 'Zimbabwe' ? '#facc15' : hub.country === 'Border' ? '#ef4444' : '#3b82f6'}
                    strokeWidth="1.5"
                    className={`animate-ping opacity-30 ${isSelected ? '' : 'hidden group-hover:block'}`}
                  />
                  <text
                    x={hub.x}
                    y={hub.y - (isSelected ? 16 : 12)}
                    textAnchor="middle"
                    fill="white"
                    fontSize="9.5"
                    fontWeight="600"
                    className="opacity-90 drop-shadow-md select-none pointer-events-none"
                  >
                    {hub.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Hub Details Panel */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900/40 border border-slate-800/40 p-4">
          {activeHub ? (
            <div className="flex flex-col h-full justify-between">
              <div>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold mb-2 ${
                  activeHub.country === 'South Africa'
                    ? 'bg-blue-950 text-blue-300 border border-blue-900/50'
                    : activeHub.country === 'Zimbabwe'
                    ? 'bg-yellow-950 text-yellow-300 border border-yellow-900/50'
                    : 'bg-red-950 text-red-300 border border-red-900/50'
                }`}>
                  {activeHub.country}
                </span>
                <h4 className="text-md font-bold text-white flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-400" />
                  {activeHub.name}
                </h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {activeHub.description}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800/60">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Activity Hub Stats</div>
                <div className="text-sm font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {activeHub.stats}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <ArrowRightLeft className="w-8 h-8 text-blue-900/60 mb-2 animate-pulse" />
              <p className="text-xs text-slate-500">
                Click any interactive hub on the corridor map to view local transit intelligence, operations info, and live metrics.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
