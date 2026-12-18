import Image from "next/image";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { ButtonLink, Eyebrow, RichText } from "@/components/ui";
import { company } from "@/lib/catalogue";
import { cities, getCity } from "@/lib/cities";

// Only the city pages listed in lib/cities.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: { canonical: `/${c.slug}/` },
    openGraph: { images: [c.banner] },
  };
}

const lightLink = "font-medium text-[#d9b77a] underline decoration-[#d9b77a]/50 decoration-1 underline-offset-4 transition hover:text-white";

export default async function CityPage({ params }) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#2e2a26] pt-16 text-white sm:pt-[108px]">
        <Image src={c.banner} alt="" fill priority quality={90} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e1b18]/90 via-[#2e2a26]/65 to-[#2e2a26]/15" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <Eyebrow light>Factory-direct supply</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.1] font-medium tracking-tight sm:text-5xl lg:text-[3.4rem]">{c.h1}</h1>
          {c.intro.map((p) => (
            <p key={p} className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-[17px]">
              {p}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact/" variant="light">Request a Quote</ButtonLink>
            <a href={`tel:${company.phones[0].replace(/\s/g, "")}`} className="text-[14px] text-white/80 transition hover:text-white">
              or call {company.phones[0]}
            </a>
          </div>
        </div>
      </section>

      {/* WHAT WE MAKE — four product lines, image and copy alternating */}
      <section className="mx-auto max-w-7xl space-y-16 px-5 py-20 sm:space-y-24 sm:px-8 sm:py-24">
        {c.sections.map((s, i) => (
          <Reveal key={s.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#eee] ${i % 2 ? "lg:order-2" : ""}`}>
              <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#b08a52]">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-2xl leading-snug font-medium tracking-tight text-[#1c1f22] sm:text-[2rem]">{s.title}</h2>
              <span className="mt-4 block h-px w-10 bg-[#d9b77a]" />
              <p className="mt-5 text-[15px] leading-relaxed text-[#555] sm:text-[16px]">
                <RichText text={s.text} />
              </p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* CLOSING */}
      <section className="bg-[#1c1f22] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] text-[#d9b77a] uppercase">
              <span className="h-px w-10 bg-[#d9b77a]" />
              Next step
            </p>
            <h2 className="mt-4 text-3xl leading-tight font-medium tracking-tight sm:text-[2.4rem]">{c.closing.title}</h2>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-white/75 sm:text-[16px] lg:pt-9">
            {c.closing.text.map((p) => (
              <p key={p}>
                <RichText text={p} linkClassName={lightLink} />
              </p>
            ))}
            {c.also && (
              <p className="border-t border-white/10 pt-4 text-white">
                <RichText text={c.also} linkClassName={lightLink} />
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
