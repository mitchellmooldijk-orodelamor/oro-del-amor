import { Link } from "@tanstack/react-router";
import type { Dog } from "@/data/dogs";
import { cn } from "@/lib/utils";

export function DogFeature({ dog, reverse = false, showRvbLink = false }: { dog: Dog; reverse?: boolean; showRvbLink?: boolean }) {
  return (
    <article
      className={cn(
        "grid items-center gap-10 md:grid-cols-2 md:gap-16",
        reverse && "md:[&>*:first-child]:order-2",
      )}
    >
      <figure>
        <div className="relative">
          <div className="absolute -inset-3 border border-primary/30" aria-hidden="true" />
          <img
            src={dog.image}
            alt={`${dog.name}, ${dog.color} Pomeranian`}
            loading="lazy"
            width={1200}
            height={1300}
            className="relative w-full shadow-gold"
          />
        </div>
        <figcaption className="mt-7 text-center">
          <span className="block font-display text-[0.6rem] tracking-[0.3em] text-muted-foreground uppercase">
            Kennel van herkomst
          </span>
          <span className="mt-1 block font-script text-3xl text-gold">{dog.origin}</span>
        </figcaption>
      </figure>

      <div>
        <p className="eyebrow">{dog.role}</p>
        <h3 className="mt-2 font-script text-7xl leading-none text-gold sm:text-8xl">{dog.name}</h3>
        <p className="mt-3 font-display text-xs tracking-[0.35em] text-muted-foreground uppercase">
          {dog.color} Pomeranian
        </p>
        <p className="mt-6 font-serif text-xl leading-relaxed text-foreground/90">{dog.description}</p>
        <p className="mt-4 font-serif text-lg text-primary italic">“{dog.tagline}”</p>

        <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
          {dog.facts.map((f) => (
            <div key={f.label} className="bg-card px-4 py-3">
              <dt className="font-display text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
                {f.label}
              </dt>
              <dd className="mt-1 font-serif text-lg text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>

        {showRvbLink && (
          <a
            href={dog.rvbUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Bekijk gezondheidstesten & stamboom van ${dog.name} bij RvB (opent in nieuw tabblad)`}
            className="mt-6 inline-flex max-w-full items-center justify-center bg-gold animate-shimmer px-5 py-3 text-center font-display text-xs leading-relaxed tracking-[0.12em] text-primary-foreground uppercase shadow-glow transition-[filter] hover:brightness-110 motion-reduce:animate-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Gezondheidstesten & stamboom (RvB)
          </a>
        )}

        {dog.availableAsStud && (
          <div className="mt-6 border border-primary/40 bg-card px-5 py-5">
            <p className="eyebrow">Dekreu</p>
            <p className="mt-2 font-serif text-lg leading-relaxed text-foreground/90">
              {dog.name} staat op beperkte basis ter dekking voor geteste teven, conform het fokreglement van de
              NKC.
            </p>
            <Link
              to="/faq"
              hash="dekreu"
              className="mt-3 inline-block font-display text-xs tracking-[0.25em] text-primary uppercase underline decoration-primary/50 underline-offset-8 hover:decoration-primary"
            >
              Bekijk dekvoorwaarden & FAQ →
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
