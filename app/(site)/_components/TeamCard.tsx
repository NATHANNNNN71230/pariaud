"use client";

import TiltedCard from "@/components/ui/TiltedCard";
import { Sparkles } from "lucide-react";

/**
 * Profile card for team members.  This component draws inspiration
 * from ReactBits’ Profile Card by layering a glass‑like panel over
 * a subtle glow and animating it on hover.  The card contains the
 * member’s name and role; images are intentionally omitted per the
 * latest brief.  On hover, the card scales slightly and the
 * background glow intensifies.
 */
export default function TeamCard({ name, role, img }: { name: string; role: string; img?: string }) {
  // Create a handle by removing spaces and converting to lowercase. This is
  // displayed in the footer of the card similar to React Bits’ profile card.
  const handle = name.toLowerCase().replace(/\s+/g, "");
  return (
    <TiltedCard className="group relative rounded-3xl p-px bg-gradient-to-br from-brand-500 via-brand-400 to-brand-600 overflow-hidden">
      {/* Inner panel: a glass‑like container with a subtle backdrop blur */}
      <div className="relative rounded-[inherit] bg-black/40 backdrop-blur-lg">
        {/* Header section. If an image is provided, render it; otherwise fall back
            to a subtle gradient background. */}
        {img ? (
          <div className="relative h-40 w-full overflow-hidden rounded-t-[inherit]">
            <img
              src={img}
              alt={name}
              className="h-full w-full object-cover"
            />
            {/* Dark gradient overlay to ensure text remains legible */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        ) : (
          <div className="h-40 w-full overflow-hidden rounded-t-[inherit] bg-gradient-to-br from-brand-500/30 via-brand-400/15 to-brand-700/30 group-hover:from-brand-500/50" />
        )}
        {/* Textual content */}
        <div className="p-6 text-center space-y-1">
          <h3 className="text-xl md:text-2xl font-playfair font-semibold text-white">
            {name}
          </h3>
          <p className="text-sm md:text-base text-zinc-300 italic">{role}</p>
        </div>
        {/* Footer row replicating the ReactBits profile card action bar */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 bg-black/40 backdrop-blur-md">
          <span className="text-xs md:text-sm text-zinc-400">@{handle}</span>
          <a
            href="/contact"
            className="rounded-full bg-brand-500/40 px-3 py-1 text-xs md:text-sm text-white font-semibold transition-colors duration-300 hover:bg-brand-500/60"
          >
            Contactez‑nous
          </a>
        </div>
      </div>
    </TiltedCard>
  );
}