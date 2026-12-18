import CertificateViewer from "@/components/CertificateViewer";
import Reveal from "@/components/Reveal";
import { Eyebrow, PageHero } from "@/components/ui";
import { certificateFiles, certificateScope, certifications } from "@/lib/catalogue";

export const metadata = {
  title: "Certifications",
  description: "ISO 9001, ISO 14001, ISO 45001 and GMP certificates of Rizak Industries, with certificate numbers and issuing bodies.",
  alternates: { canonical: "/certifications/" },
};

// Accreditations listed in the company profile that have no certificate file on the site
const listedOnly = certifications.filter((name) => !certificateFiles.some((c) => c.code === name));

export default function CertificationsPage() {
  return (
    <div className="bg-white">
      <PageHero image="/catalogue/banner-office.webp" eyebrow="Certifications" title="Audited. Certified. Accountable.">
        <p className="mt-5 max-w-xl text-base sm:text-lg">
          Independently audited for quality, environment, workplace safety and manufacturing practice.
        </p>
      </PageHero>

      <section className="relative overflow-hidden bg-[#1c1f22] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1f5c6b]/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.12em] text-[#d9b77a] uppercase">
              <span className="h-0.5 w-10 bg-[#d9b77a]" />
              Our certificates
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-[2.4rem]">Read each certificate</h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70">Scope: {certificateScope.toLowerCase()}</p>
          </Reveal>
          <Reveal className="mt-12">
            <CertificateViewer items={certificateFiles} />
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-white/60">
            <span>Verify online:</span>
            {[...new Map(certificateFiles.map((c) => [c.verify, c.issuer])).entries()].map(([url, issuer]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="text-white/85 underline-offset-4 transition hover:text-[#d9b77a] hover:underline">
                {url.replace("https://www.", "")} <span className="text-white/50">({issuer})</span>
              </a>
            ))}
          </Reveal>
        </div>
      </section>

      {listedOnly.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Also certified</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-3">
              {listedOnly.map((name) => (
                <li key={name} className="rounded-full border border-[#e3ded4] bg-[#f7f5f1] px-5 py-2.5 text-[14px] font-medium text-[#1c1f22]">
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}
    </div>
  );
}
