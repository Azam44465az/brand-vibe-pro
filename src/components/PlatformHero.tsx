import { ArrowRight, CheckCircle2, Instagram, Youtube } from "lucide-react";
import { Button } from "./ui/button";
import creatorPhone from "../assets/workspace-gradient-delivery.jpg";
import creatorCamera from "../assets/workspace-gradient-talent.jpg";
import creatorLaptop from "../assets/workspace-gradient-editor.jpg";
import creatorTogether from "../assets/workspace-gradient-brief.jpg";
import creatorSky from "../assets/scoobie-creators-gradient-hero.jpg";
import creatorTablet from "../assets/workspace-gradient-performance.jpg";

export function PlatformHero({ platform, onTalk }: { platform: "Instagram" | "YouTube"; onTalk: () => void }) {
  const isInstagram = platform === "Instagram";
  const Icon = isInstagram ? Instagram : Youtube;
  const photos = isInstagram ? [
    { src: creatorPhone, alt: "Creator filming a story on her phone", label: "Reels & stories" },
    { src: creatorLaptop, alt: "Creator reviewing content on her laptop", label: "Your brand, every frame" },
    { src: creatorCamera, alt: "Creator checking a take on his camera", label: "UGC & product" },
    { src: creatorTablet, alt: "Creator planning content on her tablet", label: "Ready to share" },
  ] : [
    { src: creatorCamera, alt: "Creator recording with a compact camera", label: "Long-form & Shorts" },
    { src: creatorTogether, alt: "Two creators reviewing their latest video together", label: "Made for your channel" },
    { src: creatorSky, alt: "Creator working on a laptop under a clear blue sky", label: "Your next upload" },
    { src: creatorLaptop, alt: "Creator reviewing her video on a laptop", label: "From footage to publish" },
  ];

  return (
    <section data-platform-hero className="overflow-hidden bg-hero-dark text-ink">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
        <div className="min-w-0">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-hero-muted"><Icon className="h-5 w-5" />For {platform} creators</div>
          <h1 className="platform-hero-title text-5xl font-bold uppercase leading-[1.04] tracking-normal sm:text-6xl xl:text-7xl">
            Hire your personal <span className="mt-2 block text-primary">{platform}</span> video editor
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-hero-muted sm:text-lg">
            {isInstagram
              ? "Reels that earn views, shares and saves — delivered on schedule by a top 1% editor who knows your brand. You record; we handle everything else."
              : "Videos built for watch time and clicks, delivered on schedule by a top 1% editor who knows your channel. You film; we handle the rest."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={onTalk} className="h-12 rounded-full px-7 text-base font-semibold">Talk to us <ArrowRight /></Button>
            <Button asChild variant="outline" className="h-12 rounded-full border-ink/20 bg-transparent px-7 text-base font-semibold text-ink"><a href="#how">How it works</a></Button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-hero-muted"><CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />Your editor. Your style. Every video.</div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label={`${platform} content creators`}>
          {photos.map((photo, index) => (
            <figure key={photo.src} className={`relative min-w-0 overflow-hidden rounded-2xl bg-hero-card ${index % 2 ? "translate-y-5" : ""}`}>
              <img src={photo.src} alt={photo.alt} width={768} height={1024} className="aspect-[4/3] w-full object-cover sm:aspect-[4/5] lg:aspect-[4/5]" />
              <figcaption className="absolute inset-x-2 bottom-2 rounded-md bg-surface/95 px-3 py-2 text-xs font-semibold text-ink sm:inset-x-3 sm:bottom-3 sm:text-sm">{photo.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}