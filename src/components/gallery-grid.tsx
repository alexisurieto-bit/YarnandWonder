import { Expand } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <button
            key={`${image.title}-${index}`}
            type="button"
            onClick={() => setSelected(image)}
            className="group relative mb-5 block w-full cursor-zoom-in break-inside-avoid overflow-hidden bg-card text-left"
            aria-label={`Enlarge ${image.title}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-brown/85 px-5 py-4 text-primary-foreground">
              <span className="font-display text-xl">{image.title}</span>
              <Expand className="size-4" />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-h-[94vh] max-w-5xl overflow-y-auto rounded-[1.75rem] bg-cream p-3 sm:p-5">
          {selected ? (
            <div>
              <DialogTitle className="sr-only">{selected.title}</DialogTitle>
              <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
              <img src={selected.src} alt={selected.alt} className="max-h-[78vh] w-full rounded-[1.25rem] object-contain" />
              <p className="px-2 pb-1 pt-4 text-center font-display text-2xl">{selected.title}</p>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
