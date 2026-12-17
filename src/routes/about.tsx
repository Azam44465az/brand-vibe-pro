import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { BookingModal, openBookingModal } from "@/components/BookingModal";
import { ProjectModal, openProjectModal } from "@/components/ProjectModal";
import { ldScripts } from "../lib/structured-data";

const TITLE = "About Scoobie | Your personal video editor and content manager";
const DESC =
  "Scoobie is a video editing company where creators, brands, realtors and founders hire a personal video editor and content manager for Instagram and YouTube.";

export const Route = createFileRoute("/about")({
  head: () => ({
    scripts: ldScripts({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      url: "https://hirescoobie.com/about",
      name: "About Scoobie",
      mainEntity: { "@id": "https://hirescoobie.com/#organization" },
    }),
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://hirescoobie.com/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://hirescoobie.com/about" }],
  }),
  component: About,
});

const DIFFERENTIATORS = [
  {
    t: "A dedicated editor and content manager",
    d: "One person works exclusively on your account, backed by a strong standard process. They learn your style, so every piece feels consistent across every platform.",
  },
  {
    t: "Specialised, high-retention formats",
    d: "Episodic series, serialized content, day-in-the-life and behind-the-scenes, social mini documentaries and storytelling, talk, game and interview shows, AI-generated content and podcasting, edited by trained specialists.",
  },
  {
    t: "Repurposing and distribution",
    d: "Turn one video into content for every platform and get it in front of new audiences, depending on your plan.",
  },
  {
    t: "Express delivery",
    d: "Matched with an editor in 24 to 48 hours, with turnaround of 24 to 48 hours on edits.",
  },
  {
    t: "Built for performance",
    d: "Hooks, pacing, retention-driven editing and storytelling, so content earns views, shares and engagement.",
  },
];

const WAYS = [
  { t: "Quick Edit", d: "$85 per video for 1 to 2 videos, delivered in 24 or 48 hours, with 2 rounds of revisions." },
  { t: "Try Scoobie", d: "A monthly plan with a dedicated editor and content manager and a 48-hour standard turnaround." },
  { t: "Scoobie Plus", d: "Everything in Try Scoobie plus repurposing and distribution, advanced creative work, AI-powered editing and a priority queue." },
  { t: "Start a Project", d: "Project-based editing for shows, series, talk shows and game shows." },
  { t: "Form a Partnership", d: "For selected creators launching shows or series. Partnership basis, terms apply." },
];

const STEPS = [
  { t: "Tell us what you need", d: "Tap Hire now or Start a project and answer a few questions. We reply within 24 hours." },
  { t: "Get matched", d: "We match you with an editor, usually within 24 to 48 hours of your first message." },
  { t: "Align on your brand", d: "An intro conversation about your goals and content, then a short alignment period where your editor learns your style through a few rounds with you." },
  { t: "Create together", d: "Share footage and feedback through Loom walkthroughs, written notes, timestamped feedback, a shared Trello board, WhatsApp and Google Drive." },
];

function About() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <SiteNav
        logoTileClass="bg-primary-brand"
        links={[
          { label: "Instagram", to: "/instagram" },
          { label: "YouTube", to: "/youtube" },
          { label: "Pricing", href: "/#pricing" },
        ]}
        cta={{ label: "Hire now", onClick: () => openBookingModal() }}
      />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-14 sm:pt-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">About</p>
        <h1 className="font-display mt-3 text-balance text-4xl font-extrabold sm:text-5xl">
          Your personal video editor and content manager
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/80">
          Scoobie is a video editing company where creators, brands, realtors and founders hire a personal video editor and
          content manager for Instagram and YouTube. Your editor works exclusively on your brand, in your timezone, and
          delivers scroll-stopping content every time.
        </p>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">Who we work with</h2>
          <p className="mt-3 leading-relaxed text-ink/80">
            Anyone creating content on Instagram and YouTube: creators, personal brands, businesses, realtors and
            founders. Scoobie works directly with creators and brands and does not provide white-label editing for agencies.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">What makes Scoobie different</h2>
          <p className="mt-3 leading-relaxed text-ink/80">
            Cuts, transitions and captions are the basics. Scoobie goes further:
          </p>
          <ul className="mt-5 space-y-4">
            {DIFFERENTIATORS.map((x) => (
              <li key={x.t} className="rounded-2xl bg-cream p-5">
                <h3 className="font-display text-lg font-extrabold">{x.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{x.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">Our editors</h2>
          <p className="mt-3 leading-relaxed text-ink/80">
            Scoobie works with a team of 50+ editors, each vetted through screening and testing. The editor and content
            manager are one person, and a quality assurance manager double-checks the work against our standard processes.
            Complex projects are handled by a team working exclusively on them.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">Ways to work with us</h2>
          <ul className="mt-5 space-y-3">
            {WAYS.map((x) => (
              <li key={x.t} className="text-ink/80">
                <span className="font-semibold text-ink">{x.t}.</span> {x.d}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ink/70">
            Try Scoobie and Scoobie Plus are a 3-month commitment, billed monthly. See our{" "}
            <Link to="/terms" className="font-semibold text-primary underline underline-offset-4">
              Terms
            </Link>{" "}
            for details.
          </p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">How it works</h2>
          <ol className="mt-5 space-y-4">
            {STEPS.map((x, i) => (
              <li key={x.t} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-extrabold text-white">
                  {i + 1}
                </span>
                <span className="text-ink/80">
                  <span className="font-semibold text-ink">{x.t}.</span> {x.d}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-extrabold">You own your content</h2>
          <p className="mt-3 leading-relaxed text-ink/80">You fully own the content Scoobie makes for you.</p>
        </section>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => openBookingModal()}
            className="h-12 rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-primary-brand-dark"
          >
            Hire now
          </button>
          <button
            type="button"
            onClick={() => openProjectModal()}
            className="h-12 rounded-full border-2 border-ink/20 px-7 text-[15px] font-semibold text-ink transition-colors hover:bg-ink/5"
          >
            Start a project
          </button>
        </div>
        <p className="mt-8 text-sm text-ink/70">
          Questions? Email{" "}
          <a href="mailto:hello@hirescoobie.com" className="font-semibold text-primary underline underline-offset-4">
            hello@hirescoobie.com
          </a>
          .
        </p>
        <Link to="/" className="mt-8 inline-block text-sm font-semibold text-primary underline underline-offset-4">
          Back to home
        </Link>
      </main>
      <BookingModal />
      <ProjectModal />
    </div>
  );
}
