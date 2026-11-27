"use client";

import { useState } from "react";
import Image from "next/image";
import Section from "@/components/Section";
import { graphicCollections } from "@/lib/data";

const categories = ["Web", "App", "Graphic"] as const;
type ProjectCategory = (typeof categories)[number];

export default function ProjectShowcase() {
  const [category, setCategory] = useState<ProjectCategory>("Graphic");

  return (
    <Section
      id="projects"
      index="02"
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
                    src={collection.images[0]}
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
                  <a
                    className="graphic-artwork-link"
                    style={{ position: "relative" }}
                    href={image}
                    key={image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${collection.name} design ${index + 1}`}
                  >
                    <Image
                      className="graphic-artwork-image"
                      src={image}
                      alt={`${collection.name} design ${index + 1}`}
                      fill
                      sizes="(max-width: 740px) 45vw, 22vw"
                      unoptimized
                    />
                  </a>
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
    </Section>
  );
}
