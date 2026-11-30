"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Section from "@/components/Section";
import { graphicCollections } from "@/lib/data";

const categories = ["Web", "App", "Graphic"] as const;
type ProjectCategory = (typeof categories)[number];

export default function ProjectShowcase() {
  const [category, setCategory] = useState<ProjectCategory>("Graphic");
  const [selectedImage, setSelectedImage] = useState<{ src: string; label: string } | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    if (selectedImage && !dialog.open) {
      dialog.showModal();
    } else if (!selectedImage && dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  return (
    <Section
      id="projects"
      index="01"
      title="projects"
      headerAction={
        <div className="project-tabs" role="group" aria-label="Project categories">
          {categories.map((item) => (
            <button
              className="project-tab"
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      }
    >
      {category === "Graphic" ? (
        <div className="graphic-collections">
          {graphicCollections.map((collection) => (
            <details className="graphic-collection" key={collection.name}>
              <summary className="graphic-collection-summary">
                <span className="graphic-cover-wrap" style={{ position: "relative" }}>
                  <Image
                    className="graphic-cover"
                    src={collection.cover ?? collection.images[0]}
                    alt=""
                    fill
                    sizes="76px"
                    unoptimized
                  />
                </span>
                <span className="graphic-collection-copy">
                  <span className="graphic-collection-category">Graphic design</span>
                  <span className="graphic-collection-title">{collection.name}</span>
                  <span className="graphic-collection-description">{collection.description}</span>
                  <span className="graphic-collection-count">{collection.images.length} designs · View gallery</span>
                </span>
              </summary>
              <div className="graphic-gallery">
                {collection.images.map((image, index) => (
                  <button
                    className="graphic-artwork-link"
                    type="button"
                    key={image}
                    onClick={() =>
                      setSelectedImage({
                        src: image,
                        label: `${collection.name} design ${index + 1}`,
                      })
                    }
                    aria-label={`View ${collection.name} design ${index + 1} full size`}
                  >
                    <Image
                      className="graphic-artwork-image"
                      src={image}
                      alt={`${collection.name} design ${index + 1}`}
                      fill
                      sizes="(max-width: 740px) 45vw, 22vw"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="project-empty">
          <span className="graphic-collection-category">{category} projects</span>
          <h3>{category} projects coming soon</h3>
          <p>These will be added when you share them.</p>
        </div>
      )}

      <dialog
        className="image-lightbox"
        ref={lightboxRef}
        aria-label={selectedImage ? `Preview: ${selectedImage.label}` : "Project image preview"}
        onCancel={(event) => {
          event.preventDefault();
          setSelectedImage(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setSelectedImage(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedImage(null);
        }}
      >
        {selectedImage && (
          <>
            <button
              className="image-lightbox-close"
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedImage(null)}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m3.5 3.5 9 9m0-9-9 9" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
              </svg>
            </button>
            <div className="image-lightbox-stage">
              <Image
                className="image-lightbox-image"
                src={selectedImage.src}
                alt={selectedImage.label}
                fill
                sizes="(max-width: 740px) 95vw, 90vw"
                unoptimized
              />
            </div>
            <p className="image-lightbox-caption">{selectedImage.label}</p>
          </>
        )}
      </dialog>
    </Section>
  );
}
