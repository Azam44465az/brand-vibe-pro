import { ArrowRight, Layers, UserPlus, CircleDollarSign, Rocket, Split, Gauge } from "lucide-react";
import creatorImage from "../assets/repurposing-creators.jpg";
import { Button } from "./ui/button";

const benefits = [
  { icon: Layers, title: "Diversification", description: "Expand your presence beyond your primary platform and reach new audiences." },
  { icon: UserPlus, title: "Audience expansion", description: "Connect with new fans and grow communities across multiple platforms." },
  { icon: CircleDollarSign, title: "Additional revenue opportunities", description: "Create new opportunities to generate value from content you already own." },
  { icon: Rocket, title: "Cross-platform growth", description: "Grow your brand and establish a presence in new digital ecosystems." },
  { icon: Split, title: "Platform diversification", description: "Reduce dependence on a single distribution channel or algorithm." },
  { icon: Gauge, title: "Operational efficiency", description: "Make your existing content work harder without creating everything from scratch." },
];

export function ContentRepurposing({ onTalk }: { onTalk: () => void }) {
  return (
    <section id="repurposing" aria-labelledby="repurposing-title" className="bg-background text-foreground">
      <div className="relative overflow-hidden bg-[#b3ddf5] lg:bg-accent">
        <img src={creatorImage} alt="Three creators with a vlogging camera, laptop and phone in a bright pastel studio" width={1672} height={941} loading="lazy" className="absolute inset-0 hidden h-full w-full object-cover object-top lg:block" />
        <div className="relative mx-auto flex max-w-7xl items-center px-6 py-14 sm:py-20 lg:min-h-[680px] lg:py-16">
          <div className="max-w-lg lg:w-[44%]">
            <p className="text-sm font-bold text-primary-brand-dark lg:text-primary">Content Repurposing &amp; Distribution</p>
            <h2 id="repurposing-title" className="platform-hero-title mt-5 text-5xl font-bold uppercase leading-[1.05] sm:text-6xl">
              Get more from<br /><span className="text-primary">every video.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80 sm:text-lg">
              Scoobie repurposes and distributes your videos across platforms to help you save time, reach new audiences, unlock more revenue opportunities and build lasting growth.
            </p>
            <Button onClick={onTalk} className="mt-8 h-12 rounded-md px-7 text-base font-bold">Talk to us <ArrowRight aria-hidden="true" /></Button>
          </div>
        </div>
        <img src={creatorImage} alt="" aria-hidden="true" width={1672} height={941} loading="lazy" className="aspect-[5/4] w-full object-cover object-right lg:hidden" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <div>
          <h3 className="platform-hero-title text-3xl font-bold uppercase sm:text-4xl">Why repurpose with Scoobie?</h3>
          <div className="mt-9 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div key={title} data-benefit-cell className="bg-surface p-7 sm:p-10 lg:min-h-[210px]">
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 shrink-0 text-primary" />
                  <h4 className="min-w-0 text-xl font-bold leading-snug">{title}</h4>
                </div>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}