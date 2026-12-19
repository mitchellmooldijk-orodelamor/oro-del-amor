import { createFileRoute } from "@tanstack/react-router";
import { Content } from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { gallery, type GalleryItem } from "@/data/gallery";

export const Route = createFileRoute("/galerij")({
  head: () => ({
    meta: [
      { title: "Galerij — Onze hondjes in beeld | Oro Del Amor" },
      { name: "description", content: "Bekijk de foto's en filmpjes van onze hondjes. Een kijkje in het dagelijkse leven bij Oro Del Amor Pomeranians." },
      { property: "og:title", content: "Galerij — Oro Del Amor Pomeranians" },
      { property: "og:description", content: "Bekijk onze hondjes in onze galerij met foto's en filmpjes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Galerij,
});

function Galerij() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  return (
    <>
      <PageHero eyebrow="Galerij" title="Onze hondjes in beeld" script="Kleine momenten, groot geluk" intro="Een kijkje in ons dagelijks leven. Geniet mee van de foto's en filmpjes van onze lieve hondjes." />
      <section aria-label="Foto’s en filmpjes" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <p className="mb-8 text-center font-serif text-xl text-muted-foreground">Klik op een foto om deze groter te bekijken, of op het filmpje om het af te spelen.</p>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <button key={item.title} type="button" onClick={() => setSelected(item)} aria-label={`${item.video ? "Speel filmpje af" : "Bekijk foto"}: ${item.title}`} className="group overflow-hidden border border-border bg-card text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <div className="relative aspect-[3/4] overflow-hidden bg-background">
                <img src={item.image} alt={item.title} width={600} height={800} loading={index < 2 ? "eager" : "lazy"} className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                {item.video && <span className="absolute inset-0 flex items-center justify-center"><span className="flex size-16 items-center justify-center rounded-full bg-gold text-primary-foreground shadow-glow"><Play className="size-7" aria-hidden="true" /></span></span>}
              </div>
              <div className="px-3 py-4 sm:px-5"><p className="font-display text-xs tracking-wider text-primary sm:text-sm">{item.title}</p><p className="mt-2 text-xs text-muted-foreground">{item.video ? "Filmpje" : "Foto"}</p></div>
            </button>
          ))}
        </div>
      </section>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && <DialogPortal>
          <DialogOverlay className="bg-background/95" />
          <Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 border border-primary/40 bg-background p-4 pt-14 shadow-glow sm:p-6 sm:pt-14">
            <DialogClose aria-label="Galerij sluiten" className="absolute right-3 top-3 flex size-9 items-center justify-center border border-border text-primary hover:bg-accent"><X className="size-5" aria-hidden="true" /></DialogClose>
            <DialogTitle className="mb-3 text-center font-display text-sm tracking-wider text-primary">{selected.title}</DialogTitle>
            <DialogDescription className="sr-only">{selected.video ? "Filmpje met afspeelbediening." : "Vergrote foto uit onze galerij."}</DialogDescription>
            {selected.video ? <video key={selected.video} aria-label={selected.title} src={selected.video} poster={selected.image} controls playsInline preload="none" className="mx-auto max-h-[65dvh] w-full object-contain" /> : <img src={selected.image} alt={selected.title} className="mx-auto max-h-[65dvh] w-full object-contain" />}
          </Content>
        </DialogPortal>}
      </Dialog>
    </>
  );
}