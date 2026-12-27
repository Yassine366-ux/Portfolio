"use client";
import Image from "next/image";
import { useRef } from "react";
import { Download, ArrowUpRight, X } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { certifications } from "@/lib/certifications";
import { profile } from "@/lib/portfolio-data";

function CertificateCard({ item }: { item: (typeof certifications)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = "/certificates/" + item.id;
  const original = path + "." + item.format;
  const view = () => dialog.current?.showModal();
  const alt = item.title + " course completion certificate for " + profile.name;
  return (
    <article className="cert-card">
      <button
        className="cert-preview"
        type="button"
        aria-label={"Preview " + item.title}
        aria-haspopup="dialog"
        onClick={view}
      >
        <Image
          src={path + ".webp"}
          width={1650}
          height={1275}
          sizes="(max-width: 720px) 85vw, 450px"
          alt={alt}
        />
      </button>
      <div className="cert-info">
        <p className="cert-category">{item.category}</p>
        <h3>{item.title}</h3>
        <p>{item.issuer}</p>
        <p>
          Coursera · {item.date}
          {item.duration && " · " + item.duration}
        </p>
        <p className="cert-id">Credential ID · {item.id}</p>
      </div>
      <div className="cert-actions">
        <button type="button" aria-haspopup="dialog" onClick={view}>
          View certificate
        </button>
        <a
          href={"https://coursera.org/verify/" + item.id}
          target="_blank"
          rel="noopener noreferrer"
        >
          Verify credential <ArrowUpRight size={15} />
        </a>
        <a
          download
          href={original}
          aria-label={"Download " + item.title}
          title="Download original"
        >
          <Download size={17} />
        </a>
      </div>
      <dialog
        ref={dialog}
        aria-label={alt}
        className="cert-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header className="project-dialog-header">
            <a href={original} target="_blank" rel="noopener noreferrer">
              Open original {item.format.toUpperCase()} ↗
            </a>
            <button
              className="dialog-close"
              type="button"
              aria-label="Close certificate"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </header>
          <Image
            src={path + ".webp"}
            width={1650}
            height={1275}
            alt={alt}
            unoptimized
          />
        </div>
      </dialog>
    </article>
  );
}
export function Certifications() {
  return (
    <section className="section-shell content-section" id="certifications">
      <SectionHeader
        eyebrow="Certifications"
        title="Course certificates."
        description={"Completed by " + profile.name + " on Coursera."}
      />
      <div className="cert-grid">
        {certifications.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.07}>
            <CertificateCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
