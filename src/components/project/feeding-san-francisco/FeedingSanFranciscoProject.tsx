import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import type { Project } from "@/lib/projects";
import {
  fsfCopy as copy,
  fsfImages as img,
  fsfNext,
  type FsfImage,
} from "@/lib/projects/feeding-san-francisco";

const accent = "text-[var(--accent)]";
const body = "text-base leading-[1.7] text-pretty";
const lede = "text-[clamp(1.125rem,1.4vw,1.3125rem)] leading-[1.55] tracking-[-0.005em] text-pretty";

/** The home page's sections, headings and hairlines, with the FSF red as accent. */
export function FeedingSanFranciscoProject({ project }: { project: Project }) {
  return (
    <div style={{ "--accent": project.palette.accent } as React.CSSProperties}>
      <ProjectHeader />

      <main>
        <Section id="overview">
          <div className="grid flex-1 grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h1
                id="overview-title"
                className="-ml-[0.02em] bodoni-poster text-[clamp(3.25rem,7vw,7.5rem)] leading-[0.98] tracking-[-0.03em]"
              >
                Feeding{" "}
                <br />
                San Francisco
              </h1>
              <p className="mt-8 bodoni-title text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight italic">
                {copy.subtitle}
              </p>
              <p className="mt-4 text-soft">{copy.meta}</p>
            </div>
            <Image
              src={img.logo.src}
              alt={img.logo.alt}
              width={img.logo.width}
              height={img.logo.height}
              loading="eager"
              className="mx-auto h-auto max-h-64 w-auto max-w-full md:max-h-[min(60dvh,34rem)]"
            />
          </div>
        </Section>

        <Sheet id="system" title="A Designed System">
          <div className="md:col-span-7">
            <p className={lede}>{copy.system[0]}</p>
            <p className={`mt-6 max-w-[42rem] ${body}`}>{copy.system[1]}</p>
          </div>
          <Figure image={img.system} fig="1" label="The system" className="md:col-span-5" />
        </Sheet>

        <Sheet id="question" title="One Question">
          <div className="md:col-span-8">
            <p className={body}>{copy.questionIntro}</p>
            <p
              className={`mt-3 bodoni-title text-[clamp(2rem,4vw,3.75rem)] leading-[1.08] tracking-[-0.02em] text-balance italic ${accent}`}
            >
              {copy.question}
            </p>
            <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {copy.boxes.map((box) => (
                <div key={box.size} className="border-t border-ink pt-4">
                  <dt className="flex items-baseline justify-between font-medium">
                    {box.size}
                    <span className={`font-normal tabular-nums ${accent}`}>{box.dims}</span>
                  </dt>
                  <dd className="mt-3 text-[0.9375rem] leading-[1.6]">{box.body}</dd>
                </div>
              ))}
            </dl>
            <p className={`mt-8 max-w-[36rem] ${body}`}>{copy.questionClose}</p>
          </div>
          <Figure
            image={img.openBox}
            fig="2"
            label="Inside a box"
            className="md:col-span-4 md:justify-self-end"
            maxHeight="min(60dvh, 38rem)"
          />
        </Sheet>

        <Sheet id="identity" title="Identity">
          <div className="md:col-span-5">
            <p className={lede}>{copy.identity[0]}</p>
            <p className={`mt-6 ${body}`}>{copy.identity[1]}</p>
          </div>
          <figure className="md:col-span-7">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {img.cards.map((card) => (
                <Image
                  key={card.src}
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(min-width: 768px) 18vw, 30vw"
                  className="h-auto w-full"
                />
              ))}
              <div className="relative col-span-2 aspect-[2/1] overflow-hidden">
                <Image src={img.tissue.src} alt={img.tissue.alt} fill sizes="(min-width: 768px) 36vw, 60vw" className="object-cover" />
              </div>
              <div className="relative bg-[var(--accent)]">
                <Image src={img.thankYou.src} alt={img.thankYou.alt} fill sizes="(min-width: 768px) 18vw, 30vw" className="object-contain" />
              </div>
            </div>
            <Caption fig="3" label="Cards, sticker, tissue" />
          </figure>
        </Sheet>

        <Sheet id="hands" title="Many Hands">
          <div className="md:col-span-5">
            <Count value="30" label="boxes from a single event" />
            <p className={`mt-8 ${lede}`}>{copy.hands}</p>
          </div>
          <div className="grid w-full max-w-[min(100%,calc((100dvh-15rem)*1.5))] grid-cols-2 gap-4 md:col-span-7 md:justify-self-end">
            <Figure image={img.transport} fig="4" label="Packed for transport" />
            <Figure image={img.stickerBox} fig="5" label="Sealed" />
          </div>
        </Sheet>

        <Sheet id="ninety" title="Ninety Boxes">
          <div className="md:col-span-4">
            <Count value="90" label="curated resource boxes" />
            <p className={`mt-8 ${lede}`}>{copy.ninety}</p>
          </div>
          <Figure
            image={img.boxWall}
            fig="6"
            label="Year two, packed"
            className="md:col-span-8 md:justify-self-end"
            maxHeight="min(64dvh, 46rem)"
          />
        </Sheet>

        <Sheet id="kitchen" title="Mother Brown’s Kitchen">
          <p className={`md:col-span-4 ${lede}`}>{copy.kitchen}</p>
          {/* Column widths follow each photo's aspect ratio so both render at the same height. */}
          <div className="grid w-full max-w-[min(100%,calc((100dvh-15rem)*2.08))] grid-cols-[9fr_16fr] gap-4 md:col-span-8 md:justify-self-end">
            <Figure image={img.distribution} fig="7" label="On site" />
            <Figure image={img.recipient} fig="8" label="Received" />
          </div>
        </Sheet>

        <Section id="we" className="lg:pb-4">
          <SectionHeading section="we" title="We" size="small" />
          <div className="flex flex-1 flex-col justify-end py-10 lg:pb-14">
            <p className="max-w-[46rem] text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.5] tracking-[-0.01em] text-pretty lg:ml-[33.333%]">
              {copy.closing}
            </p>
            <p className="mt-8 bodoni-title text-3xl italic lg:ml-[33.333%]">{copy.signature}</p>
          </div>
          <footer className="flex justify-end border-t border-rule pt-2">
            <Link href={fsfNext.href} className="group flex h-12 items-center gap-3 text-[0.9375rem] font-medium">
              {fsfNext.label}
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </footer>
        </Section>
      </main>
    </div>
  );
}

/** A standard sheet: heading at the top, then a 12-column row standing on the bottom margin. */
function Sheet({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Section id={id}>
      <SectionHeading section={id} title={title} size="small" />
      <div className="mt-8 grid flex-1 grid-cols-1 content-end items-end gap-10 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
        {children}
      </div>
    </Section>
  );
}

function Count({ value, label }: { value: string; label: string }) {
  return (
    <p>
      <span className={`block bodoni-poster text-[clamp(6rem,12vw,11rem)] leading-[0.85] tracking-[-0.04em] ${accent}`}>
        {value}
      </span>
      <span className="mt-4 block font-medium">{label}</span>
    </p>
  );
}

function Caption({ fig, label }: { fig: string; label: string }) {
  return (
    // Desktop only: phones get the images alone, for a compact layout.
    <figcaption className="mt-3 hidden gap-3 text-[0.8125rem] text-soft sm:flex">
      <span className="whitespace-nowrap">Fig. {fig}</span>
      <span className="text-ink">{label}</span>
    </figcaption>
  );
}

type FigureProps = {
  image: FsfImage;
  fig: string;
  label: string;
  className?: string;
  /** Desktop height cap; the figure narrows to keep the whole image. Unset, it fills its column. */
  maxHeight?: string;
};

function Figure({ image, fig, label, className = "", maxHeight }: FigureProps) {
  const width = maxHeight ? `calc(${maxHeight} * ${image.width / image.height})` : "none";

  return (
    <figure
      className={`w-full md:max-w-[var(--figure-w)] ${className}`}
      style={{ "--figure-w": width } as React.CSSProperties}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="block h-auto w-full"
      />
      <Caption fig={fig} label={label} />
    </figure>
  );
}
