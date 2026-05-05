"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage, Location } from "@/lib/site-content";

type GallerySectionProps = {
  locations: Location[];
  gallery: Record<Location["id"], GalleryImage[]>;
};

export function GallerySection({ locations, gallery }: GallerySectionProps) {
  const [activeId, setActiveId] = useState<Location["id"]>(locations[0].id);
  const activeImages = gallery[activeId] ?? [];

  return (
    <div className="gallery">
      <div className="gallery-tabs" role="tablist" aria-label="Gallery locations">
        {locations.map((location) => {
          const isActive = location.id === activeId;
          const tabId = `gallery-tab-${location.id}`;
          const panelId = `gallery-panel-${location.id}`;
          return (
            <button
              key={location.id}
              type="button"
              role="tab"
              id={tabId}
              aria-controls={panelId}
              aria-selected={isActive}
              className={`gallery-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveId(location.id)}
            >
              <strong>{location.name}</strong>
              <span>{location.city}</span>
            </button>
          );
        })}
      </div>

      <div
        className="gallery-grid"
        role="tabpanel"
        id={`gallery-panel-${activeId}`}
        aria-labelledby={`gallery-tab-${activeId}`}
      >
        {activeImages.map((image) => (
          <figure className="gallery-card" key={image.src}>
            <div className="gallery-image-wrap">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="gallery-image"
                sizes="(max-width: 720px) 100vw, (max-width: 1080px) 50vw, 33vw"
              />
            </div>
            <figcaption>
              <strong>{image.title}</strong>
              <span>{image.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
