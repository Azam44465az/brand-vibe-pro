import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles, Film, CheckCircle2, Zap, ArrowRight, Instagram,
  MessageCircle, Star, Clock, Users, TrendingUp, Heart, Rocket,
  Calendar, Building2, Home, GraduationCap, ShoppingBag,
} from "lucide-react";
import { HowItWorks } from "../components/HowItWorks";
import { FormatsShowcase } from "../components/FormatsShowcase";
import { ContentRepurposing } from "../components/ContentRepurposing";
import { ScoobieIcon, ScoobieWordmark } from "../components/Logo";
import { SiteNav } from "../components/SiteNav";
import { BookingModal, openBookingModal } from "../components/BookingModal";
import { organizationLd, serviceLd, faqLd, ldScripts } from "../lib/structured-data";
import { FAQ_EXTRA } from "../lib/faq-extra";
import { AskAIBar, AskAIFooter } from "../components/AskAI";
import { ProjectModal, openProjectModal } from "../components/ProjectModal";
import { FinalCTA } from "../components/FinalCTA";
import { Button } from "../components/ui/button";
import { PlatformQuizModal, openPlatformQuiz, type PlatformQuizConfig } from "../components/PlatformQuizModal";
import quizConsultationImage from "../assets/quiz-consultation.jpg";
import { InstagramPricing } from "../components/InstagramPricing";
import creatorCamera from "../assets/minimal-creator-camera.jpg";
import creatorPhone from "../assets/minimal-creator-phone.jpg";
import creatorLaptop from "../assets/minimal-creator-laptop.jpg";
import creatorTablet from "../assets/minimal-creator-tablet.jpg";

const hire = () => openBookingModal({ platform: "Instagram" });

const INSTAGRAM_QUIZ_EVENT = "open-quiz-instagram";
const openInstagramQuiz = () => openPlatformQuiz(INSTAGRAM_QUIZ_EVENT);
const INSTAGRAM_QUIZ_CONFIG: PlatformQuizConfig = {
  platform: "Instagram",
  eventName: INSTAGRAM_QUIZ_EVENT,
  formats: ["Reels", "Stories", "Carousels", "Talking-head", "UGC & product", "Ads & promos"],
  perPiece: {
    Reels: 110,
    Stories: 40,
    Carousels: 45,
    "Talking-head": 100,
    "UGC & product": 180,
    "Ads & promos": 180,
  },
  fixedPackages: true,
};




export const Route = createFileRoute("/instagram")({
  head: () => ({
    scripts: ldScripts(serviceLd("Instagram", "/instagram"), faqLd),
    meta: [
      { title: "Instagram Video Editor for Hire | Scoobie" },
      { name: "description", content: "A dedicated Instagram video editor for Reels, carousels and series. Matched in 24-48 hours, 2 revision rounds per video, Quick Edit from $85." },
      { property: "og:title", content: "Instagram Video Editor for Hire | Scoobie" },
      { property: "og:description", content: "A dedicated Instagram video editor for Reels, carousels and series. Matched in 24-48 hours, 2 revision rounds per video, Quick Edit from $85." },
      { property: "og:url", content: "https://hirescoobie.com/instagram" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://hirescoobie.com/instagram" }],
  }),
  component: Index,
});

/* ---------- NAV ---------- */
function Nav() {
  return (
    <SiteNav
      logoTileClass="bg-primary-brand"
      links={[
        { label: "Platform", href: "#platform" },
        { label: "Editors", href: "#editors" },
        { label: "How it works", href: "#how" },
        { label: "Plans", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ]}
      cta={{ label: "Hire now", onClick: hire }}
    />
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-berry-glow pt-16 pb-20">

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <h1 className="font-display mt-6 text-balance text-4xl sm:text-6xl lg:text-8xl font-extrabold text-ink">
          Hire your personal <br />
          <span className="relative inline-block">
            <span className="relative z-10">Instagram video editor</span>
            <span aria-hidden className="absolute inset-x-0 bottom-2 z-0 h-4 bg-brand-yellow md:h-6" />
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg text-muted-foreground">
          Reels that earn views, shares and saves — delivered on schedule by a top 1% editor
          who knows your brand. You record; we handle everything else.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={hire} className="group h-14 rounded-full px-7 text-base font-semibold">
            Hire now
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button onClick={() => openProjectModal()} variant="outline" className="h-14 rounded-full border-ink/20 bg-transparent px-7 text-base font-semibold text-ink">
            Start a project
          </Button>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Users aria-hidden className="h-4 w-4 text-primary-brand" />
          <span>50+ editors, screened and tested</span>
        </div>
        <AskAIBar center />

        {/* preview cards */}
        <div data-instagram-previews className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { image: creatorCamera, alt: "Creator reviewing a take on his camera against a minimal pink background", t: "Reels", i: <Film className="h-6 w-6" /> },
            { image: creatorPhone, alt: "Creator recording a story on her phone against a minimal pink background", t: "Stories", i: <Instagram className="h-6 w-6" /> },
            { image: creatorLaptop, alt: "Creator reviewing short-form content on her laptop against a blue background", t: "Shorts", i: <Zap className="h-6 w-6" /> },
            { image: creatorTablet, alt: "Creator planning content on her tablet against a minimal blue background", t: "Carousels", i: <Sparkles className="h-6 w-6" /> },
          ].map((p, i) => (
            <div key={p.t} className={`relative aspect-[9/12] overflow-hidden rounded-3xl bg-secondary text-primary-foreground shadow-[0_8px_0_0_var(--border)] transition-transform motion-safe:hover:rotate-0 ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
              <img src={p.image} alt={p.alt} width={768} height={1024} {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-ink">{p.i}</div>
                <div>
                  <div className="text-xs font-semibold text-primary-foreground/80">Format</div>
                  <div className="font-display text-xl font-extrabold tracking-normal sm:text-2xl">{p.t}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- LOGO STRIP ---------- */
function Logos() {
  const names = ["Alex Hormozi style", "Gary Vee", "Steven Bartlett", "Chris Williamson", "Iman Gadzhi", "Ali Abdaal"];
  return (
    <section className="border-y border-ink/10 bg-hero-dark py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-hero-muted">
          Editors trained on the world's biggest Instagram accounts
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {names.map(n => (
            <span key={n} className="font-display text-xl font-bold text-ink">{n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURE SECTION (manychat style) ---------- */
function FeatureBlocks() {
  return (
    <section id="platform" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display mt-5 text-balance text-4xl font-extrabold text-ink md:text-6xl">
            Everything you need to <span className="relative inline-block"><span aria-hidden className="absolute inset-x-[-0.15em] top-[0.15em] bottom-[-0.05em] bg-brand-yellow rounded-sm" /><span className="relative">ship reels</span></span> faster
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Content that performs, a posting rhythm that never breaks, and a workflow that takes zero effort.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-6">
          {/* big card */}
          <div className="md:col-span-4 rounded-[2rem] bg-berry-glow p-10 text-ink relative overflow-hidden">
            
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/50">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-6 text-3xl font-extrabold md:text-4xl">One clear workflow. Zero chaos.</h3>
              <p className="mt-3 max-w-xl text-ink/75">
                Send briefs and footage, review cuts with Loom walkthroughs and timestamped feedback, and approve on a shared Trello board.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Briefs", "Timestamped feedback", "Versions", "Shared files", "Approvals"].map(t => (
                  <span key={t} className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 rounded-[2rem] bg-brand-yellow p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-extrabold">Reliable turnaround</h3>
            <p className="mt-2 text-ink/70">48-hour turnaround on every plan, with a priority queue on Scoobie Plus.</p>
          </div>

          <div className="md:col-span-2 rounded-[2rem] bg-brand-pink p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-extrabold">Your dedicated editor</h3>
            <p className="mt-2 text-ink/70">One editor who learns your brand, so every Reel is unmistakably you.</p>
          </div>

          <div className="md:col-span-2 rounded-[2rem] bg-brand-purple p-8 text-white">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-extrabold">Top 1% talent</h3>
            <p className="mt-2 text-white/80">Hand-screened editors with a record of Reels that perform.</p>
          </div>

          <div className="md:col-span-2 rounded-[2rem] bg-brand-green p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-extrabold">Built to go viral</h3>
            <p className="mt-2 text-ink/70">Hooks, captions and pacing built for reach, shares and saves.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHO IT'S FOR ---------- */
function WhoFor() {
  const items = [
    { i: <Rocket className="h-6 w-6" />, t: "Founders", d: "Build your personal brand without lifting a finger.", c: "bg-soft-blue" },
    { i: <Sparkles className="h-6 w-6" />, t: "Creators", d: "Ship 3x more reels and stay consistent.", c: "bg-soft-pink" },
    { i: <Home className="h-6 w-6" />, t: "Realtors", d: "Tour videos and listings that actually convert.", c: "bg-soft-yellow" },
    { i: <ShoppingBag className="h-6 w-6" />, t: "DTC brands", d: "Product reels at the speed of social.", c: "bg-soft-green" },
    { i: <GraduationCap className="h-6 w-6" />, t: "Coaches", d: "Tip-of-the-day clips and storytelling reels.", c: "bg-soft-purple" },
    { i: <Building2 className="h-6 w-6" />, t: "Agencies", d: "White-label editing capacity on tap.", c: "bg-cream" },
  ];
  return (
    <section id="editors" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
            Who it's for
          </span>
          <h2 className="font-display mt-5 text-4xl font-extrabold text-ink md:text-6xl">
            Built for everyone <br className="hidden md:block" /> creating on Instagram
          </h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.t} className={`${it.c} group rounded-3xl border border-border p-7 transition-all hover:-translate-y-1`}>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink shadow-sm">{it.i}</div>
              <h3 className="font-display mt-6 text-2xl font-extrabold text-ink">{it.t}</h3>
              <p className="mt-2 text-ink/70">{it.d}</p>
              <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FORMATS ---------- */


/* ---------- HOW IT WORKS ---------- */
/* ---------- STATS ---------- */
function Stats() {
  const items = [
    { v: "1%", l: "Top editors only", c: "bg-brand-blue text-white" },
    { v: "48h", l: "Package turnaround", c: "bg-brand-yellow text-ink" },
    { v: "12k+", l: "Reels shipped", c: "bg-brand-pink text-ink" },
    { v: "98%", l: "Client satisfaction", c: "bg-brand-purple text-white" },
  ];
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 md:grid-cols-4">
          {items.map((s) => (
            <div key={s.l} className={`${s.c} rounded-3xl p-8 text-center`}>
              <div className="font-display text-5xl font-extrabold md:text-6xl">{s.v}</div>
              <div className="mt-2 text-sm font-semibold opacity-80">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const list = [
    { q: "Hands down the best decision I made this year. My reels finally look as good as the big creators.", a: "Maya R.", r: "Founder, Glow Studio", c: "bg-soft-yellow" },
    { q: "Like having a full-time editor on payroll, minus the chaos. Posts went from 2/week to 5/week.", a: "Daniel K.", r: "Personal brand", c: "bg-soft-pink" },
    { q: "We trialed 4 agencies. Scoobie shipped on day one and matched our brand voice perfectly.", a: "Priya S.", r: "Head of marketing", c: "bg-soft-green" },
  ];
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-extrabold text-ink md:text-6xl">
            Loved by 2,000+ brands
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {list.map((t, i) => (
            <div key={i} className={`${t.c} rounded-3xl border border-border p-8`}>
              <div className="flex">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-ink text-ink" />)}
              </div>
              <p className="font-display mt-5 text-xl font-bold leading-snug text-ink">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white font-display font-extrabold text-ink">
                  {t.a[0]}
                </div>
                <div>
                  <div className="font-semibold text-ink">{t.a}</div>
                  <div className="text-sm text-ink/60">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- QUIZ PROMPT ---------- */
function QuizPrompt() {
  return (
    <section className="pt-16 pb-4 sm:pt-20 sm:pb-6">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 overflow-hidden rounded-[1.75rem] bg-berry-glow p-5 sm:p-7 md:flex-row md:items-center md:gap-8 md:p-8">
          <img src={quizConsultationImage} alt="Creator reviewing video content on her phone and laptop" width={1280} height={1024} loading="lazy" className="h-44 w-full rounded-xl object-cover sm:h-56 md:h-48 md:w-[260px] md:shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-balance text-2xl font-extrabold text-ink sm:text-3xl md:text-4xl">Not sure which Instagram plan?</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
              Answer a few quick questions about your role, formats and volume. We’ll suggest the right Instagram plan for your content.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2 md:items-center">
            <Button variant="outline" onClick={openInstagramQuiz} className="h-12 w-full rounded-md border-ink/40 bg-surface px-6 font-bold text-ink hover:bg-surface/80 md:w-auto">
              Take the quiz <ArrowRight className="h-4 w-4" />
            </Button>
            <span className="text-xs font-medium text-ink/60">About 45 seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const qs = [
    { q: "Who is Scoobie's Instagram service for?", a: "Creators who want a consistent Instagram presence without editing every video themselves or chasing freelancers. You get a dedicated professional editor and manager who learns your content and style, so your videos feel like you." },
    { q: "What does a content manager do?", a: "Your content manager takes responsibility for keeping your content production moving, from coordinating edits and your production flow to staying on top of relevant trends, formats and posting schedules. They help keep your content consistent across platforms, so you can focus on creating instead of managing every moving part. With Scoobie Plus, that also includes AI-powered editing and content creation, keeping up with AI content trends, and coordinating repurposing and distribution." },
    { q: "What's in the Editor’s toolkit?", a: "Our editors work with tools including CapCut, Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, Final Cut Pro, Instagram Edits and Claude. They choose the right tools for your content, from editing, captions and sound to motion graphics and AI-assisted creative work, while keeping your style consistent. Advanced creative work and AI-powered content creation are part of Scoobie Plus." },
    { q: "What does my Instagram editor handle?", a: "Professional editing, brand-specific captions and subtitles, sound design, visual enhancements, stronger hooks and pacing, and consistent brand formatting. Try Scoobie also includes a dedicated communication channel and organized file delivery and project management." },
    { q: "Can you match my existing editing style?", a: "Yes. Try Scoobie includes a custom editing style based on your existing content. Share your profile, reference videos and brand preferences so your editor can keep your captions, pacing and overall look consistent. Scoobie Plus also includes custom editing templates." },
    { q: "Which specialized formats can I create?", a: "Both packages cover all Scoobie specialized formats: episodic and social-first series, day-in-the-life and behind-the-scenes content, mini documentaries and storytelling, talk shows, game shows, interviews, AI-generated content and podcasts. AI-powered content creation is an additional Scoobie Plus feature." },
    { q: "How quickly will I receive my edits?", a: "Try Scoobie includes a 48-hour turnaround for standard short-form edits. Scoobie Plus adds a priority production queue. For more complex animation, visual effects or content creation, we'll confirm the scope and delivery schedule with you before work begins." },
    { q: "How many revisions are included?", a: "Try Scoobie includes 2 revision rounds per video. Scoobie Plus includes everything in Try Scoobie and adds priority editing support. Send feedback through your dedicated communication channel so your editor can refine the cut around your preferences." },
    { q: "Can you turn my existing videos into more content?", a: "Yes. Scoobie Plus includes Content Repurposing & Distribution intelligence. We turn long-form videos and your existing content library into short-form clips, carousels, graphics, quotes and articles, tailored to different platforms and audiences. Repurposing and distribution are not included in Try Scoobie." },
    { q: "What are the benefits of Content Repurposing & Distribution?", a: "Included in Scoobie Plus, Content Repurposing & Distribution helps you get more value from content you already own. Expand beyond your primary platform, connect with new audiences and communities, create additional revenue opportunities, and grow your brand across platforms. It also reduces your reliance on a single channel or algorithm and saves time by making existing content work harder instead of starting from scratch." },
    { q: "Which package should I choose, and how do I get started?", a: "Choose Try Scoobie for dedicated, consistent video editing. Choose Scoobie Plus when you also need repurposing and distribution, advanced captions and animations, VFX and motion graphics, AI-powered content creation, or thumbnail and cover design. Both Talk to us buttons open the same form so we can discuss your goals and recommend the right fit." },
    ...FAQ_EXTRA,
  ];
  return (
    <section id="faq" className="bg-cream py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="font-display text-4xl font-extrabold text-ink md:text-6xl">Questions?</h2>
          <p className="mt-3 text-muted-foreground">We've got answers.</p>
        </div>
        <div className="mt-10 space-y-3">
          {qs.map((it) => (
            <details key={it.q} className="group rounded-2xl border border-border bg-white p-5 transition-all open:bg-white">
              <summary className="flex cursor-pointer items-center justify-between font-display text-lg font-bold text-ink">
                {it.q}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-soft-blue text-brand-blue transition-transform group-open:rotate-45">
                  <span className="text-xl leading-none">+</span>
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 font-brand text-2xl font-extrabold text-primary-brand">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-blue text-white">
                <ScoobieIcon className="h-5 w-5" />
              </span>
              <ScoobieWordmark dotColor="var(--ink)" />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Your personal Instagram video editor, on demand.</p>
            <AskAIFooter />
          </div>
          {[
            { h: "Product", l: ["Platform", "Editors", "Plans", "Reviews"] },
            { h: "Company", l: ["About", "Careers", "Blog", "Contact"] },
            { h: "Legal", l: ["Terms", "Privacy", "Security", "Cookies"] },
          ].map(col => (
            <div key={col.h}>
              <div className="font-display text-sm font-bold uppercase tracking-wider text-ink">{col.h}</div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {col.l.map(x => <li key={x}>{x === "Terms" ? <Link to="/terms" className="hover:text-ink">{x}</Link> : x === "About" ? <Link to="/about" className="hover:text-ink">{x}</Link> : <a href="#" className="hover:text-ink">{x}</a>}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Scoobie. All rights reserved.</span>
          <div className="flex gap-4"><a href="https://www.instagram.com/scoobieofficial_/" target="_blank" rel="noreferrer" className="hover:text-ink">Instagram</a><a href="https://www.linkedin.com/company/scoobieofficial/" target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <FeatureBlocks />
      <WhoFor />
      <FormatsShowcase />
      <ContentRepurposing onTalk={hire} />
      <HowItWorks platform="Instagram" />
      <InstagramPricing />
      <QuizPrompt />
      <FAQ />
      <FinalCTA onHire={hire} />
      <Footer />
      <BookingModal defaultPlatform="Instagram" />
      <ProjectModal />
      <PlatformQuizModal config={INSTAGRAM_QUIZ_CONFIG} />
    </main>
  );
}
