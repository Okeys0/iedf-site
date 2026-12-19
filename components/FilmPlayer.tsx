"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { stopJingle } from "@/lib/jingle-control";

export function FilmPlayer({
  id,
  title,
  caption,
  playLabel,
  featured = false,
}: {
  id: string;
  title: string;
  caption: string;
  playLabel: string;
  featured?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="flex h-full flex-col">
      <div
        className={`relative aspect-[9/16] overflow-hidden rounded-[1.4rem] bg-forest/40 ${
          featured ? "ring-1 ring-gold/45" : "ring-1 ring-white/10"
        }`}
      >
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onTouchStart={(event) => event.stopPropagation()}
            onClick={() => {
              stopJingle();
              setPlaying(true);
            }}
            className="group absolute inset-0 cursor-pointer"
            aria-label={`${playLabel}: ${title}`}
          >
            <Image
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              fill
              sizes="280px"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-night/20" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-night/55 text-gold-bright shadow-[0_12px_40px_-12px_rgba(201,152,47,0.8)] transition group-hover:scale-105 group-hover:bg-gold/20">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-1 pt-3">
        <p className="font-display text-xl leading-snug text-ink">{title}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{caption}</p>
      </figcaption>
    </figure>
  );
}
