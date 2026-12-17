import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { openProjectModal } from "./ProjectModal";
import episodicSeries from "../assets/format-episodic-series.jpg";
import socialSeries from "../assets/format-social-series.jpg";
import dayInTheLife from "../assets/format-day-in-the-life.jpg";
import miniDocumentary from "../assets/format-mini-documentary.jpg";
import talkShows from "../assets/format-talk-shows.jpg";
import aiGenerated from "../assets/format-ai-generated.jpg";
import podcasting from "../assets/format-podcasting.jpg";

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
    alt: "Creator filming a social series on a phone and ring light",
  },
  {
    title: "Day-in-the-Life & Behind-the-Scenes",
    tag: "Lifestyle",
    blurb: "Everyday footage cut into stories people watch to the end.",
    image: dayInTheLife,
    alt: "Creator vlogging with a handheld camera and an iced coffee",
  },
  {
    title: "Social Mini Documentaries & Storytelling",
    tag: "Documentary",
    blurb: "Short, cinematic stories with real narrative pull.",
    image: miniDocumentary,
    alt: "Filmmaker with a cinema camera on their shoulder",
  },
  {
    title: "Talk Shows, Game Shows & Interview Shows",
    tag: "Shows",
    blurb: "Multi-camera conversations cut tight and made clippable.",
    image: talkShows,
    alt: "Two hosts laughing with microphones on pastel armchairs",
  },
  {
    title: "AI-Generated Content",
    tag: "AI",
    blurb: "AI visuals and scenes, finished by a human editor.",
    image: aiGenerated,
    alt: "Creator with a tablet looking at floating glowing shapes",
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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Formats</p>
            <h2 className="font-display mt-3 text-3xl font-extrabold sm:text-5xl">The formats we specialize in</h2>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" onClick={() => slide(-1)} disabled={!canPrev} aria-label="Previous formats" className={ARROW}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => slide(1)} disabled={!canNext} aria-label="Next formats" className={ARROW}>
              <ChevronRight className="h-5 w-5" />
            </button>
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
              className="group relative aspect-[2/3] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl bg-hero-muted text-primary-foreground sm:w-[46%] md:w-[36%] lg:w-[27%]"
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
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-brand">{f.tag}</p>
                <h3 className="platform-hero-title mt-2 text-3xl font-bold uppercase leading-[1.05] text-balance sm:text-4xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-snug text-primary-foreground/85">{f.blurb}</p>
                <button
                  type="button"
                  onClick={() => openProjectModal({ format: f.title })}
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-accent-brand"
                >
                  Start this project <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-3 px-6 sm:flex-row sm:items-center sm:gap-5">
          <button
            type="button"
            onClick={() => openProjectModal()}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-primary-brand-dark"
          >
            Start a project <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-sm text-ink/70">Launching a show or series? Tell us the format and we'll scope it.</p>
        </div>

        <div className="mt-6 flex gap-2 px-6 sm:hidden">
          <button type="button" onClick={() => slide(-1)} disabled={!canPrev} aria-label="Previous formats" className={ARROW}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => slide(1)} disabled={!canNext} aria-label="Next formats" className={ARROW}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
