"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

interface Photo {
  src: string;
  caption: string;
}

const MARQUEE_QUERY =
  "(min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const MARQUEE_SPEED = 50;

export default function PhotoStrip({
  photos,
  variant,
  label,
  autoplay = false,
}: {
  readonly photos: readonly Photo[];
  readonly variant: "about" | "job";
  readonly label: string;
  readonly autoplay?: boolean;
}) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [marquee, setMarquee] = useState(false);

  useEffect(() => {
    if (!autoplay) return;
    const query = window.matchMedia(MARQUEE_QUERY);
    const sync = () => setMarquee(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [autoplay]);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 1,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
    });
  }, []);

  const measure = useCallback(() => {
    const rail = railRef.current;
    const list = listRef.current;
    if (!rail || !list) return;
    const loaded = [...list.querySelectorAll("img")].every(
      (image) => image.complete && image.naturalWidth > 0
    );
    if (!loaded) return;
    rail.style.setProperty(
      "--marquee-duration",
      `${list.offsetWidth / MARQUEE_SPEED}s`
    );
    rail.dataset.ready = "true";
  }, []);

  useEffect(() => {
    const target = marquee ? listRef.current : trackRef.current;
    if (!target) return;
    const run = marquee ? measure : update;
    run();
    const observer = new ResizeObserver(run);
    observer.observe(target);
    return () => observer.disconnect();
  }, [marquee, measure, update, photos]);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const figure = (photo: Photo, onLoad: () => void, eager = false) => (
    <figure key={photo.src} className="photo-strip__item">
      <Image
        src={photo.src}
        alt=""
        width={0}
        height={0}
        sizes="(max-width: 700px) 80vw, 480px"
        loading={eager ? "eager" : "lazy"}
        onLoad={onLoad}
      />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );

  if (marquee) {
    return (
      <div
        className={`photo-strip photo-strip--${variant} photo-strip--marquee`}
      >
        <div className="photo-strip__track" role="region" aria-label={label}>
          <div className="photo-strip__rail" ref={railRef}>
            <div className="photo-strip__list" ref={listRef}>
              {photos.map((photo) => figure(photo, measure, true))}
            </div>
            <div className="photo-strip__list" aria-hidden="true">
              {photos.map((photo) => figure(photo, measure, true))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`photo-strip photo-strip--${variant}`}>
      <div
        ref={trackRef}
        className="photo-strip__track"
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
      >
        {photos.map((photo) => figure(photo, update))}
      </div>

      {photos.length > 1 && (
        <div className="photo-strip__controls">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={edges.start}
            aria-label={t("strip.previous")}
          >
            <FaArrowLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={edges.end}
            aria-label={t("strip.next")}
          >
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
