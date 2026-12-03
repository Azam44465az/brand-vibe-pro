import { ArrowRight, Scissors, Sparkles, Send, Network, Users, Wallet, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import creatorImage from "../assets/repurposing-creators.jpg";
import { Button } from "./ui/button";

const process = [
  { icon: Scissors, title: "Create once.", description: "Start with a new video, a podcast episode or the content library you already own." },
  { icon: Sparkles, title: "Repurpose intelligently.", description: "AI-powered technology meets creative expertise to turn your best moments into short-form videos, carousels, graphics, quotes and articles." },
  { icon: Send, title: "Distribute everywhere.", description: "Platform-specific edits and distribution strategies help your content connect with the right audiences, wherever they watch, read and scroll." },
];

const benefits = [
  { icon: Network, title: "Diversification", description: "Expand your presence beyond your primary platform and reach new audiences." },
  { icon: Users, title: "Audience expansion", description: "Connect with new fans and grow communities across multiple platforms." },
  { icon: Wallet, title: "Additional revenue opportunities", description: "Create new opportunities to generate value from content you already own." },
  { icon: TrendingUp, title: "Cross-platform growth", description: "Grow your brand and establish a presence in new digital ecosystems." },
  { icon: ShieldCheck, title: "Platform diversification", description: "Reduce dependence on a single distribution channel or algorithm." },
  { icon: Zap, title: "Operational efficiency", description: "Make your existing content work harder without creating everything from scratch." },
];

export function ContentRepurposing({ onTalk }: { onTalk: () => void }) {
  return (
    <section id="repurposing" aria-labelledby="repurposing-title" className="bg-background text-foreground">
      <div className="relative overflow-hidden bg-accent">
        <img src={creatorImage} alt="Three creators with a vlogging camera, laptop and phone in a bright pastel studio" width={1672} height={941} loading="lazy" className="absolute inset-0 hidden h-full w-full object-cover lg:block" />
        <div className="relative mx-auto flex max-w-7xl items-center px-6 py-14 sm:py-20 lg:min-h-[680px] lg:py-16">
          <div className="max-w-lg lg:w-[44%]">
            <p className="text-sm font-bold text-primary">Content Repurposing &amp; Distribution</p>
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
        <div className="grid gap-9 border-b border-border pb-12 md:grid-cols-3 md:gap-10 sm:pb-16">
          {process.map(({ icon: Icon, title, description }, index) => (
            <div key={title}>
              <div className="flex items-center gap-3 text-primary"><Icon aria-hidden="true" className="h-6 w-6" /><span className="text-sm font-bold">0{index + 1}</span></div>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <div className="pt-12 sm:pt-16">
          <h3 className="platform-hero-title text-3xl font-bold uppercase sm:text-4xl">More reasons to say yes</h3>
          <div className="mt-9 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Icon aria-hidden="true" className="h-5 w-5" /></div>
                <div><h4 className="text-lg font-bold leading-snug">{title}</h4><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}