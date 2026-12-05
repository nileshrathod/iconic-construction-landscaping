import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  beforeAlt: string;
  afterUrl: string;
  afterAlt: string;
  title?: string;
}

export function BeforeAfterSlider({
  beforeUrl,
  beforeAlt,
  afterUrl,
  afterAlt,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2E4DD] dark:border-[#242C28] select-none bg-[#EAECE6] dark:bg-[#141917]">
        {/* After layer (base) */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={afterUrl}
            alt={afterAlt}
            title={title ? `${title} (After)` : 'After Transformation'}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Before layer (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ImageWithFallback
            src={beforeUrl}
            alt={beforeAlt}
            title={title ? `${title} (Before)` : 'Before Transformation'}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#141816]/90 text-white border border-white/70 flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Subtle corner captions */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#141816]/80 text-white text-xs font-medium pointer-events-none">
          Before
        </div>
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#1B4D3E]/90 text-white text-xs font-medium pointer-events-none">
          After
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label="Slide to compare before and after yard photos"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="flex items-center justify-between text-xs text-[#525A55] dark:text-[#9CA6A0]">
        <span>Drag slider or use arrow keys to compare site stages</span>
        <span className="font-mono tabular-nums">{position}% / {100 - position}%</span>
      </div>
    </div>
  );
}
