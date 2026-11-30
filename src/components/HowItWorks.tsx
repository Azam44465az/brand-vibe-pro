import editorImage from "../assets/process-editor.jpg";
import collaborationImage from "../assets/process-collaboration.jpg";
import creatorImage from "../assets/process-creator.jpg";

export function HowItWorks({ platform }: { platform?: "Instagram" | "YouTube" }) {
  const steps = [
    {
      title: "Submit your videos.",
      description: `Upload your raw footage to the shared workspace and tell us what you want to create${platform ? ` for ${platform}` : ""}. Your dedicated editor gets everything they need in one place.`,
      details: ["Add your footage and a short brief", "Share references, brand assets and your deadline"],
      image: editorImage,
      alt: "Video editor in a bright studio with a video editing timeline on his screens",
      color: "bg-secondary text-secondary-foreground",
      caption: "One upload. A clear starting point.",
    },
    {
      title: "Collaborate with your editor.",
      description: "Work with the same dedicated editor who learns your voice and style. They shape the hooks, pacing and captions; you review the cut and share feedback.",
      details: ["Keep questions in your dedicated communication channel", "Leave time-stamped feedback and review updated cuts"],
      image: collaborationImage,
      alt: "Content creator reviewing footage with her remote editor on a laptop",
      color: "bg-accent text-accent-foreground",
      caption: "One place to brief, review and approve.",
    },
    {
      title: "Receive your finished edits.",
      description: "Approve the final cut and receive organized, on-brand files ready to publish. Your editor keeps the style consistent, so you can focus on your next video.",
      details: ["Download the approved files in your chosen format", "Publish content built for attention and engagement"],
      image: creatorImage,
      alt: "Content creator recording a talking-head video with a camera and microphone",
      color: "bg-primary text-primary-foreground",
      caption: "Finished files. Ready for your audience.",
    },
  ];

  return (
    <section id="how" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl">How Scoobie works.</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">From raw footage to publish-ready content, in three simple steps.</p>
        <div className="mt-9 grid items-stretch gap-4 lg:mt-12 lg:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-foreground/25 bg-card text-card-foreground">
              <div className="flex flex-1 flex-col p-6 pb-5 sm:p-7">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-sm text-2xl font-extrabold ${step.color}`}>{index + 1}</span>
                <h3 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-normal">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">{step.description}</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground marker:text-primary">
                  {step.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </div>
              <div className="px-6 sm:px-7">
                <img src={step.image} alt={step.alt} loading="lazy" width={1024} height={768} className="aspect-[4/3] w-full rounded-sm object-cover" />
              </div>
              <p className="px-6 py-5 text-xs font-semibold leading-5 text-muted-foreground sm:px-7">{step.caption}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}