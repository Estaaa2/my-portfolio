"use client";

import { useState } from "react";
import Image from "next/image";
import Section from "@/components/Section";
import { certifications } from "@/lib/data";

export default function CertificationsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleCertifications = showAll ? certifications : certifications.slice(0, 3);

  return (
    <Section
      id="certifications"
      index="03"
      title="certifications"
      headerAction={
        <button
          className="section-action"
          type="button"
          aria-controls="credential-list"
          aria-expanded={showAll}
          onClick={() => setShowAll((visible) => !visible)}
        >
          {showAll ? "Show less ↑" : "See all →"}
        </button>
      }
    >
      <div className="credential-list" id="credential-list">
        {visibleCertifications.map((certification) => (
          <article className="credential-card" key={certification.name}>
            <a
              className="credential-preview"
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${certification.name}`}
            >
              <Image
                className="credential-image"
                src={certification.image}
                alt={`${certification.name} certificate`}
                width={144}
                height={96}
                unoptimized
              />
            </a>
            <div>
              <h3>{certification.name}</h3>
              <p>{certification.issuer} · {certification.type}</p>
            </div>
            <a
              className="credential-verify"
              href={certification.href}
              target="_blank"
              rel="noreferrer"
            >
              {certification.action} ↗
            </a>
          </article>
        ))}
      </div>
      <p className="content-note">
        SoloLearn certificates link to their live verification pages; the NCST attendance certificate is shown as provided.
      </p>
    </Section>
  );
}
