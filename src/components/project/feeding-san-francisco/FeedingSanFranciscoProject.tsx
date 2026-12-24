import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";
import { ProjectHeader } from "@/components/project/ProjectHeader";
import { Section } from "@/components/Section";
import { SectionHeading, SectionRule } from "@/components/SectionHeading";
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
      <ProjectHeader>
        <div aria-hidden className="read-progress absolute inset-x-0 -bottom-px h-px bg-ink" />
      </ProjectHeader>

      <main id="main">
        <Section id="overview">
          <div className="grid flex-1 grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h1
                id="overview-title"
                className="-ml-[0.02em] bodoni-poster text-[clamp(2.75rem,13vw,3.25rem)] md:text-[clamp(3rem,6.6vw,7.5rem)] leading-[0.98] tracking-[-0.03em]"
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

        <Sheet id="system">
          <SheetText id="system" title="A Designed System" className="lg:col-span-7">
            <p className={lede}>{copy.system[0]}</p>
            <p className={`mt-6 max-w-[42rem] ${body}`}>{copy.system[1]}</p>
          </SheetText>
          <Figure image={img.system} fig="1" label="The system" className="lg:col-span-5" />
        </Sheet>

        <Sheet id="question">
          <SheetText id="question" title="One Question" className="lg:col-span-8">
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
          </SheetText>
          <Figure
            image={img.openBox}
            fig="2"
            label="Inside a box"
            className="lg:col-span-4 lg:justify-self-end"
            maxHeight="min(60dvh, 38rem)"
          />
        </Sheet>

        <Sheet id="identity">
          <SheetText id="identity" title="Identity" className="lg:col-span-5">
            <p className={lede}>{copy.identity[0]}</p>
            <p className={`mt-6 ${body}`}>{copy.identity[1]}</p>
          </SheetText>
          <figure className="lg:col-span-7">
            {/* Two across on phones, where the sticker moves up beside the third card. */}
            <div className="grid grid-flow-dense grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {img.cards.map((card) => (
                <Image
                  key={card.src}
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(min-width: 768px) 18vw, 45vw"
                  className="h-auto w-full"
                />
              ))}
              <div className="relative col-span-2 aspect-[2/1] overflow-hidden">
                <Image src={img.tissue.src} alt={img.tissue.alt} fill sizes="(min-width: 768px) 36vw, 90vw" className="object-cover" />
              </div>
              <div className="relative bg-[var(--accent)]">
                <Image src={img.thankYou.src} alt={img.thankYou.alt} fill sizes="(min-width: 768px) 18vw, 45vw" className="object-contain" />
              </div>
            </div>
            <Caption fig="3" label="Cards, sticker, tissue" />
          </figure>
        </Sheet>

        <Sheet id="hands">
          <SheetText id="hands" title="Many Hands" className="lg:col-span-5">
            <Count value="30" label="boxes from a single event" />
            <p className={`mt-8 ${lede}`}>{copy.hands}</p>
          </SheetText>
          <div className="grid w-full sm:max-w-[min(100%,calc((100dvh-15rem)*1.5))] grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:justify-self-end">
            <Figure image={img.transport} fig="4" label="Packed for transport" />
            <Figure image={img.stickerBox} fig="5" label="Sealed" />
          </div>
        </Sheet>

        <Sheet id="ninety">
          <SheetText id="ninety" title="Ninety Boxes" className="lg:col-span-4">
            <Count value="90" label="curated resource boxes" />
            <p className={`mt-8 ${lede}`}>{copy.ninety}</p>
          </SheetText>
          <Figure
            image={img.boxWall}
            fig="6"
            label="Year two, packed"
            className="lg:col-span-8 lg:justify-self-end"
            maxHeight="min(64dvh, 46rem)"
          />
        </Sheet>

        <Sheet id="kitchen">
          <SheetText id="kitchen" title="Mother Brown’s Kitchen" className="lg:col-span-4">
            <p className={lede}>{copy.kitchen}</p>
          </SheetText>
          {/* Column widths follow each photo's aspect ratio so both render at the same height. */}
          <div className="grid w-full sm:max-w-[min(100%,calc((100dvh-15rem)*2.08))] grid-cols-1 gap-8 sm:grid-cols-[9fr_16fr] sm:gap-4 lg:col-span-8 lg:justify-self-end">
            <Figure image={img.distribution} fig="7" label="On site" />
            <Figure image={img.recipient} fig="8" label="Received" />
          </div>
        </Sheet>

        <Section id="we" className="lg:pb-4">
          <SectionRule />
          <div className="grid flex-1 grid-cols-1 content-center gap-8 pb-12 lg:grid-cols-12 lg:items-baseline lg:gap-x-10">
            <div className="lg:col-span-4">
              <SectionHeading section="we" title="We" />
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-[48rem] text-[clamp(1.25rem,2.1vw,2rem)] leading-[1.45] tracking-[-0.01em] text-pretty">
                {copy.closing}
              </p>
              <p className="mt-8 bodoni-title text-3xl italic">{copy.signature}</p>
            </div>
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

/** A standard sheet: a 12-column row, text and picture level at the top, centred on the screen. */
function Sheet({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Section id={id}>
      <SectionRule />
      <div className="grid flex-1 grid-cols-1 content-center items-start gap-10 lg:grid-cols-12 lg:gap-x-16">
        {children}
      </div>
    </Section>
  );
}

function SheetText({
  id,
  title,
  className,
  children,
}: {
  id: string;
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`max-w-[46rem] lg:max-w-none ${className}`}>
      <SectionHeading section={id} title={title} size="small" />
      <div className="mt-7 lg:mt-9">{children}</div>
    </div>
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
    <figcaption className="mt-3 flex gap-3 text-[0.8125rem] text-soft">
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
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="block h-auto w-full"
      />
      <Caption fig={fig} label={label} />
    </figure>
  );
}
