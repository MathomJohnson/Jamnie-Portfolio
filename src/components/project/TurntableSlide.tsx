import type { IreneSlide } from "@/lib/projects/irene";
import { ireneTurntable } from "@/lib/projects/irene";
import { Turntable } from "@/components/project/Turntable";
import { SlideCaption, SlideShell } from "@/components/project/slide-shared";

export function TurntableSlide({ slide }: { slide: IreneSlide }) {
  return (
    <SlideShell id={`slide-${slide.id}`}>
      <div className="relative flex w-full flex-col pt-11 md:h-full md:items-center md:justify-center md:pt-0">
        <div className="w-full max-w-[min(100vw,150vh)]">
          <Turntable
            frameDir={ireneTurntable.frameDir}
            frameCount={ireneTurntable.frameCount}
            framePad={ireneTurntable.framePad}
            frameExt={ireneTurntable.frameExt}
            poster={ireneTurntable.poster}
            alt={ireneTurntable.alt}
            sensitivity={ireneTurntable.sensitivity}
          />
        </div>
        <SlideCaption heading={slide.heading} caption={slide.caption} placement="below" />
      </div>
    </SlideShell>
  );
}
