import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import episodicSeries from "../assets/creator-episodic-show.jpg";
import socialSeries from "../assets/creator-social-show.jpg";
import dayInTheLife from "../assets/creator-lifestyle-story.jpg";
import miniDocumentary from "../assets/creator-documentary-story.jpg";
import talkShows from "../assets/creators-interview-show.jpg";
import aiGenerated from "../assets/creator-ai-visuals.jpg";
import podcasting from "../assets/creator-podcast-show.jpg";

const FORMATS = [
  {
    title: "Episodic Content Series",
    tag: "Series",
    blurb: "Recurring episodes with a signature look viewers come back for.",
    image: episodicSeries,
    alt: "Creator holding a clapperboard against a pink backdrop",
  },
  {
    title: "Serialized Content",
    tag: "Social-first series",
    blurb: "Part-by-part stories built to earn the follow.",
    image: socialSeries,
    alt: "Creator recording a social series with a phone and microphone",
  },
  {
    title: "Day-in-the-Life & Behind-the-Scenes",
    tag: "Lifestyle",
    blurb: "Everyday footage cut into stories people watch to the end.",
    image: dayInTheLife,
    alt: "Lifestyle creator filming with a handheld camera in a sunlit studio",
  },
  {
    title: "Social Mini Documentaries & Storytelling",
    tag: "Documentary",
    blurb: "Short, cinematic stories with real narrative pull.",
    image: miniDocumentary,
    alt: "Documentary creator filming with a camera on a tripod",
  },
  {
    title: "Talk Shows, Game Shows & Interview Shows",
    tag: "Shows",
    blurb: "Multi-camera conversations cut tight and made clippable.",
    image: talkShows,
    alt: "Two interview hosts sharing a conversation with studio microphones",
  },
  {
    title: "AI-Generated Content",
    tag: "AI",
    blurb: "AI visuals and scenes, finished by a human editor.",
    image: aiGenerated,
    alt: "Creator developing AI-assisted visuals on a tablet in her studio",
  },
  {
    title: "Podcasting",
    tag: "Audio & video",
    blurb: "Full episodes plus the clips that grow the show.",
    image: podcasting,
    alt: "Podcaster in headphones laughing into a studio microphone",
  },
];

const ARROW =
  "grid h-11 w-11 place-items-center rounded-full border-2 border-ink/15 bg-surface text-ink transition-colors hover:border-ink/50 disabled:cursor-not-allowed disabled:opacity-30";

export function FormatsShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const slide = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="formats" className="bg-background py-20 text-ink sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6 px-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-normal text-primary">Formats</p>
            <h2 className="font-display mt-3 text-3xl font-bold sm:text-5xl">The formats we specialize in</h2>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <Button variant="outline" size="icon" type="button" onClick={() => slide(-1)} disabled={!canPrev} aria-label="Previous formats" className={ARROW}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" type="button" onClick={() => slide(1)} disabled={!canNext} aria-label="Next formats" className={ARROW}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div
          ref={ref}
          role="region"
          aria-label="Formats we specialize in"
          tabIndex={0}
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FORMATS.map((f) => (
            <article
              key={f.title}
              data-format-card
              className="group relative aspect-[2/3] w-[78%] shrink-0 snap-start overflow-hidden rounded-lg bg-hero-muted text-primary-foreground sm:w-[46%] md:w-[36%] lg:w-[27%]"
            >
              <img
                src={f.image}
                alt={f.alt}
                loading="lazy"
                width={800}
                height={1200}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink from-10% via-ink/75 via-40% to-transparent to-70%" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-normal text-accent-brand">{f.tag}</p>
                <h3 className="font-display mt-2 text-2xl font-bold leading-tight text-balance sm:text-3xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-snug text-primary-foreground/85">{f.blurb}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex gap-2 px-6 sm:hidden">
          <Button variant="outline" size="icon" type="button" onClick={() => slide(-1)} disabled={!canPrev} aria-label="Previous formats" className={ARROW}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" type="button" onClick={() => slide(1)} disabled={!canNext} aria-label="Next formats" className={ARROW}>
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
