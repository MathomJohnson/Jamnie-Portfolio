import Image from "next/image";
import { closeW } from "@/components/closeW";
import { ResumeLinks } from "@/components/ResumeLinks";
import { Section } from "@/components/Section";
import { hero, site } from "@/lib/content";

export function Hero() {
  const [first, last] = site.name.split(" ");

  return (
    <Section id="hero">
      <div className="grid flex-1 grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h1
              id="hero-title"
              aria-label={site.name}
              className="-mt-[0.075em] -ml-[0.008em] [--w-close:-0.05em] bodoni-poster text-[clamp(4rem,20.5vw,7rem)] leading-[0.94] tracking-[-0.035em] md:text-[clamp(5rem,11vw,12rem)]"
            >
              {[first, last].map((word, i) => (
                <span key={word} aria-hidden className="hero-line block overflow-clip">
                  <span className="block" style={{ animationDelay: `${i * 90}ms` }}>
                    {closeW(word)}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero-fade mt-6 max-w-[32rem] text-lg leading-normal text-pretty lg:text-balance lg:mt-9 lg:text-xl lg:leading-normal">
              {hero.intro}
            </p>
          </div>
          <div className="hero-fade flex flex-wrap items-center gap-x-8 gap-y-2">
            <ResumeLinks />
          </div>
        </div>

        {/* Always the whole photo at its own 2:3 shape: sized by height on desktop, by width on phones. */}
        <div className="hero-portrait aspect-[2/3] w-full overflow-hidden md:w-[36vw] lg:h-[calc(100dvh-var(--header-h)-5rem)] lg:min-h-[26rem] lg:w-auto">
          <Image
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            preload
            sizes="(min-width: 1024px) 62dvh, (min-width: 768px) 36vw, 90vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
