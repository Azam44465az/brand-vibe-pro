import editorImage from "../assets/workspace-gradient-editor.jpg";
import collaborationImage from "../assets/scoobie-creators-gradient-hero.jpg";
import creatorImage from "../assets/workspace-gradient-performance.jpg";

export function HowItWorks({ platform }: { platform?: "Instagram" | "YouTube" }) {
  const steps = [
    {
      title: "Meet your editor.",
      description: `Share your style and goals. We’ll match you with a dedicated ${platform ? `${platform} ` : ""}editor who understands your content.`,
      image: editorImage,
      alt: "Dedicated video editor with a laptop against a mint, blue and violet gradient",
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Create together.",
      description: "You bring the footage. Your editor brings the hooks, pacing and polish. Review every cut in one shared workspace.",
      image: collaborationImage,
      alt: "Five creators collaborating with a laptop, phone, camera and microphone against a bright gradient",
      color: "bg-accent text-accent-foreground",
    },
    {
      title: "Keep showing up.",
      description: "Stay focused on creating. Get on-brand content on schedule, built to earn attention and keep your audience coming back.",
      image: creatorImage,
      alt: "Content creator recording a video on her phone against a bright gradient",
      color: "bg-primary text-primary-foreground",
    },
  ];

  return (
    <section id="how" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">How Scoobie works.</h2>
        <div className="mt-9 grid items-stretch gap-4 lg:mt-12 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-foreground/25 bg-card text-card-foreground">
              <div className="flex flex-1 flex-col p-6 pb-5 sm:p-7">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-sm text-2xl font-extrabold ${step.color}`}>{index + 1}</span>
                <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-normal">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">{step.description}</p>
              </div>
              <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                <img src={step.image} alt={step.alt} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-sm object-cover object-[center_30%]" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}