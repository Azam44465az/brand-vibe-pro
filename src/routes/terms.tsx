import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { BookingModal, openBookingModal } from "@/components/BookingModal";
import { ProjectModal } from "@/components/ProjectModal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Scoobie" },
      { name: "description", content: "Scoobie terms: plans, the 3-month commitment, billing, delivery, revisions, refunds and content ownership." },
      { property: "og:title", content: "Terms of Service | Scoobie" },
      { property: "og:description", content: "Scoobie terms: plans, the 3-month commitment, billing, delivery, revisions, refunds and content ownership." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://hirescoobie.com/terms" },
    ],
    links: [{ rel: "canonical", href: "https://hirescoobie.com/terms" }],
  }),
  component: Terms,
});

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Who we are and what we do",
    body: [
      "Scoobie is a video editing company. Creators, brands, realtors and founders hire a personal video editor and content manager for Instagram and YouTube. Your editor works exclusively on your brand. We do not provide white-label editing for agencies.",
    ],
  },
  {
    title: "2. Ways to work with us",
    body: [
      "Quick Edit: a one-off package at $85 per video, delivered in 24 or 48 hours depending on complexity. It includes 2 rounds of revisions and is paid at checkout.",
      "Try Scoobie and Scoobie Plus: monthly plans with a dedicated editor and content manager. They run on a 3-month commitment (section 3).",
      "Start a Project: a project-based engagement for specialised formats such as shows and series, scoped and quoted for each project.",
      "Form a Partnership: available to selected creators on a partnership basis. Terms apply and are agreed in writing before work starts.",
    ],
  },
  {
    title: "3. The 3-month commitment",
    body: [
      "Try Scoobie and Scoobie Plus are a firm 3-month commitment. You pay month by month, but the 3 months are committed from the start.",
      "After the first 3 months, your plan renews for another 3-month term unless you cancel before the current term ends.",
    ],
  },
  {
    title: "4. Payment",
    body: [
      "We accept Visa, Mastercard and credit cards. Payments are processed by Stripe.",
      "Monthly plans are charged upfront at the start of each monthly billing period. Quick Edit is paid at checkout.",
      "If a payment fails or is late, editing pauses until the payment goes through. A pause does not cancel or shorten your 3-month commitment.",
    ],
  },
  {
    title: "5. Refunds",
    body: [
      "Once work has started, we do not offer refunds. Monthly plan payments are non-refundable during the 3-month term.",
      "A Quick Edit order is refunded only if work on it has not started.",
    ],
  },
  {
    title: "6. Matching and delivery",
    body: [
      "We usually match you with an editor within 24 to 48 hours of your first message. We then have an intro conversation about your goals, content needs and volume, followed by an alignment period in which your editor learns your brand and content theme through a few rounds with you.",
      "Turnaround: Quick Edit is 24 or 48 hours depending on complexity. Try Scoobie is 48 hours as standard. Scoobie Plus is in the priority queue. Monthly video volume depends on your plan.",
      "A quality assurance manager reviews the work against our standard processes.",
    ],
  },
  {
    title: "7. Revisions",
    body: [
      "Every plan includes 2 rounds of revisions. If you need more, we accommodate additional revisions when the request is reasonable.",
    ],
  },
  {
    title: "8. How we work together",
    body: [
      "We collaborate through Loom walkthroughs, written notes, timestamped feedback, a shared Trello board and WhatsApp, and share files through Google Drive.",
    ],
  },
  {
    title: "9. Ownership of your content",
    body: ["You fully own the content Scoobie makes for you."],
  },
  {
    title: "10. Contact",
    body: ["Questions about these terms? Email hello@hirescoobie.com."],
  },
];

function Terms() {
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
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Legal</p>
        <h1 className="font-display mt-3 text-4xl font-extrabold sm:text-5xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: December 2026</p>
        <div className="mt-10 space-y-9">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-extrabold">{s.title}</h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-ink/80">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <Link to="/" className="mt-14 inline-block text-sm font-semibold text-primary underline underline-offset-4">
          Back to home
        </Link>
      </main>
      <BookingModal />
      <ProjectModal />
    </div>
  );
}
