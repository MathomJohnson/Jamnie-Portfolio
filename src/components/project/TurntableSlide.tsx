import type { IreneSlide } from "@/lib/projects/irene";
import { ireneTurntable } from "@/lib/projects/irene";
import { Turntable } from "@/components/project/Turntable";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";

export function TurntableSlide({ slide }: { slide: IreneSlide }) {
  return (
    <SlideShell id={`slide-${slide.id}`} className="irene-slide-render">
      <div className="relative flex w-full flex-col md:h-full md:items-center md:pt-[var(--header-h)] md:max-lg:justify-center md:max-lg:pb-48">
        {/* Sized so the lowest storey stops above the caption. */}
        <div
          className="w-full md:max-w-[calc((100dvh-16rem)*1.02*var(--aspect))]"
          style={{ "--aspect": ireneTurntable.aspect } as React.CSSProperties}
        >
          <Turntable
            frameDir={ireneTurntable.frameDir}
            frameCount={ireneTurntable.frameCount}
            framePad={ireneTurntable.framePad}
            frameExt={ireneTurntable.frameExt}
            poster={ireneTurntable.poster}
            alt={ireneTurntable.alt}
            sensitivity={ireneTurntable.sensitivity}
            aspect={ireneTurntable.aspect}
          />
        </div>
        <SlideCaption heading={slide.heading} caption={slide.caption} placement="below" />
      </div>
    </SlideShell>
  );
}
