import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, RichText } from "@/components/ui";
import { series } from "@/lib/catalogue";

export const metadata = {
  title: "Metal Table Leg Frames",
  description: "Laser-cut, CNC-bent and powder-coated steel table leg frames in 18 families, made at the Rizak Industries factory.",
  alternates: { canonical: "/collections/metal-leg-frames/" },
};

const frames = series.filter((s) => s.category === "workstations");

export default function MetalLegFramesPage() {
  return (
    <div className="bg-white">
      <PageHero image="/catalogue/hero-a50.webp" eyebrow="Metal components" title="Metal Table Leg Frames">
        <p className="mt-5 max-w-xl text-base sm:text-lg">
          Laser-cut, CNC-bent and powder-coated steel frames for workstations, conference and classroom furniture — {frames.length} frame families, coated in the shade you choose.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-3xl font-medium tracking-tight text-[#1c1f22] sm:text-[2.4rem]">
            {frames.length} frame families
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-[#666]">
            <RichText text="See complete desks built on these frames in our [modular workstations](/collections/workstations/)." />
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {frames.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 60}>
              <Link href={`/products/${s.slug}/`} className="group block">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#1c1f22]">
                  <Image src={s.hero} alt={`${s.name} leg frame`} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#b08a52]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span className="mt-3 flex items-center justify-between">
                  <span className="text-[15px] font-medium text-[#1c1f22] group-hover:text-[#1f5c6b]">{s.name}</span>
                  <span className="h-px w-6 bg-[#d9b77a] transition-all duration-500 group-hover:w-10" />
                </span>
                <span className="block text-[12px] text-[#888]">{s.frame}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
