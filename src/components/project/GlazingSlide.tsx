import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { ireneGlazingSpec, ireneNext } from "@/lib/projects/irene";
import { SlideShell } from "@/components/project/slide-shared";

export function GlazingSlide() {
  return (
    <SlideShell id="slide-glazing" className="irene-slide-brick">
      <div className="page-gutter flex h-full flex-col justify-between pt-16 pb-6 text-[var(--irene-paper)] md:pt-28">
        <div className="grid min-h-0 flex-1 grid-cols-1 content-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="bodoni-title text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.02em]">
              {ireneGlazingSpec.heading}
            </h2>
            <p className="mt-4 text-sm text-white/80">{ireneGlazingSpec.sheet}</p>
          </div>
          <div className="lg:col-span-8">
            <p className="max-w-[42rem] text-lg leading-relaxed text-pretty">
              {ireneGlazingSpec.rhythm}
            </p>
            <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
              {ireneGlazingSpec.items.map((item) => (
                <div key={item.label} className="border-t border-white/35 pt-4">
                  <dt className="text-sm text-white/80">{item.label}</dt>
                  <dd className="mt-1 leading-relaxed">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <footer className="mt-12 flex justify-end border-t border-white/35 pt-2">
          <Link href={ireneNext.href} className="group flex h-12 items-center gap-3 text-[0.9375rem] font-medium">
            {ireneNext.label}
            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </footer>
      </div>
    </SlideShell>
  );
}
