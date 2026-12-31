"use client"

import { Map as MapIcon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { contactSection } from "@/content/home"
import { mapsEmbed } from "@/content/site"

/**
 * Google Haritalar yalnızca ziyaretçi isteyince yüklenir: sayfa hızını
 * korur ve Google çerezleri onaysız yüklenmez.
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
    return (
      <iframe
        src={mapsEmbed}
        title="Ogür Sigorta ofis konumu, Google Haritalar"
        className="absolute inset-0 size-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    )
  }

  return (
    <div className="absolute inset-0">
      {/* Sokak dokusu: dekoratif */}
      <svg
        aria-hidden
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 400 300"
      >
        <rect width="400" height="300" fill="#e9eef5" />
        <g fill="none" stroke="#ffffff" strokeLinecap="round">
          <path d="M-20 210 C 80 190, 150 240, 260 200 S 380 150, 430 170" strokeWidth="14" />
          <path d="M120 -20 L 160 320" strokeWidth="10" />
          <path d="M300 -20 C 280 80, 320 160, 290 320" strokeWidth="10" />
          <path d="M-20 80 L 430 110" strokeWidth="7" />
          <path d="M40 -20 L 60 320" strokeWidth="5" />
          <path d="M-20 150 L 430 130" strokeWidth="4" />
        </g>
        <path
          d="M0 260 C 90 240, 170 300, 260 270 S 360 230, 400 250 L 400 300 L 0 300 Z"
          fill="#d6e6f7"
        />
      </svg>
      {/* İğne */}
      <span
        aria-hidden
        className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-[38%]"
      >
        <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-brand/20 [animation-duration:2.4s] [animation-iteration-count:3]" />
        <span className="relative grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_12px_28px_-8px_rgb(20_102_214/0.7)] ring-4 ring-white">
          <span className="size-3 rounded-full bg-white" />
        </span>
      </span>
      <div className="absolute top-4 right-4 flex flex-col items-end gap-2 sm:top-5 sm:right-5">
        <Button onClick={() => setLoaded(true)} variant="secondary" className="shadow-lg">
          <MapIcon className="size-4" aria-hidden />
          {contactSection.mapLoad}
        </Button>
        <p className="max-w-[15rem] rounded-lg bg-white/80 px-2.5 py-1.5 text-right text-xs leading-snug text-muted backdrop-blur">
          {contactSection.mapNote}
        </p>
      </div>
    </div>
  )
}
