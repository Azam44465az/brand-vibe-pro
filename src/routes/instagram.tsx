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
import { BookingModal, openBookingModal } from "../components/BookingModal";
import { FinalCTA } from "../components/FinalCTA";
import { Button } from "../components/ui/button";
import { PlatformQuizModal, openPlatformQuiz, type PlatformQuizConfig } from "../components/PlatformQuizModal";
import quizConsultationImage from "../assets/creator-reviewing-edit.jpg";
import { InstagramPricing } from "../components/InstagramPricing";
import creatorCamera from "../assets/creator-reviewing-camera.jpg";
import creatorPhone from "../assets/creator-recording-phone.jpg";
import creatorLaptop from "../assets/creator-reviewing-edit.jpg";
import creatorTablet from "../assets/creator-planning-tablet.jpg";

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
    meta: [
      { title: "Scoobie — Hire your personal video editor for Instagram content" },
      { name: "description", content: "Your dedicated Instagram editor from the top 1% of talent, crafting on-brand Reels with care, consistent delivery, and collaboration in your timezone." },
      { property: "og:title", content: "Scoobie — Hire your personal video editor for Instagram content" },
      { property: "og:description", content: "Your dedicated Instagram editor from the top 1% of talent, crafting on-brand Reels with care, consistent delivery, and collaboration in your timezone." },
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
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <nav className="shadow-navigation flex w-full max-w-6xl items-center justify-between rounded-full border border-border bg-surface/90 px-6 py-3 text-ink shadow-soft backdrop-blur">
        <Link to="/" className="flex items-center gap-2 font-brand text-2xl font-bold tracking-normal text-primary-brand">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-blue text-primary-foreground">
            <ScoobieIcon className="h-5 w-5" />
          </span>
          <ScoobieWordmark dotColor="var(--ink)" />
        </Link>
        <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
          <a href="#platform" className="hover:text-brand-blue">Platform</a>
          <a href="#editors" className="hover:text-brand-blue">Editors</a>
          <a href="#how" className="hover:text-brand-blue">How it works</a>
          <a href="#pricing" className="hover:text-brand-blue">Plans</a>
          <a href="#faq" className="hover:text-brand-blue">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={hire} className="h-10 rounded-full px-5 font-semibold">Talk to us</Button>
        </div>
      </nav>

    </div>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20">

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <h1 className="font-display mt-6 leading-[1.12] text-balance text-4xl sm:text-6xl lg:text-7xl font-bold text-ink">
          Hire your personal <br />
          <span className="relative inline-block">
            <span className="relative z-10">Instagram video editor</span>
            <span aria-hidden className="absolute inset-x-0 bottom-2 z-0 h-4 bg-brand-yellow md:h-6" />
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg text-muted-foreground">
          Reels crafted to earn views, shares and saves by a top 1% editor who understands your brand. Delivered on schedule, with care in every detail. You record; we take care of the rest.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button onClick={hire} className="group h-14 rounded-full px-7 text-base font-semibold">
            Talk to us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="flex">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary text-primary" />)}
          </div>
          <span>4.9/5 from 2,000+ brands</span>
        </div>

        {/* preview cards */}
        <div data-instagram-previews className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { image: creatorCamera, alt: "Creator reviewing a take on his camera against a minimal pink background", t: "Reels", i: <Film className="h-6 w-6" /> },
            { image: creatorPhone, alt: "Creator recording a story on her phone against a minimal pink background", t: "Stories", i: <Instagram className="h-6 w-6" /> },
            { image: creatorLaptop, alt: "Creator reviewing short-form content on her laptop against a blue background", t: "Shorts", i: <Zap className="h-6 w-6" /> },
            { image: creatorTablet, alt: "Creator planning content on her tablet against a minimal blue background", t: "Carousels", i: <Sparkles className="h-6 w-6" /> },
          ].map((p, i) => (
            <div key={p.t} className={`relative aspect-[9/12] overflow-hidden rounded-lg bg-secondary text-primary-foreground shadow-soft transition-transform motion-safe:hover:rotate-0 ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
              <img src={p.image} alt={p.alt} width={768} height={1024} className="absolute inset-0 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-ink">{p.i}</div>
                <div>
                  <div className="text-xs font-semibold text-primary-foreground/80">Format</div>
                  <div className="font-display text-xl font-bold tracking-normal sm:text-2xl">{p.t}</div>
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
        <p className="text-center text-xs font-semibold uppercase tracking-normal text-hero-muted">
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
          <h2 className="font-display mt-5 text-balance text-4xl font-bold text-ink md:text-6xl">
            A thoughtful way to <span className="relative inline-block"><span aria-hidden className="absolute inset-x-[-0.15em] top-[0.15em] bottom-[-0.05em] bg-brand-yellow rounded-sm" /><span className="relative">create Reels</span></span> consistently
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Carefully crafted content, a dependable posting rhythm, and an effortless collaboration with your editor.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-6">
          {/* big card */}
          <div className="md:col-span-4 rounded-lg bg-brand-blue p-10 text-primary-foreground relative overflow-hidden">
            
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface/20">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-6 text-3xl font-bold md:text-4xl">Every detail, in one place.</h3>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Share footage and briefs, leave time-stamped feedback and approve edits in one place. Every conversation and file stays organized, so you can focus on creating.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Briefs", "Comments", "Versions", "Asset library", "Approvals"].map(t => (
                  <span key={t} className="rounded-full bg-surface/15 px-4 py-1.5 text-sm font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-yellow p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Reliable turnaround</h3>
            <p className="mt-2 text-ink/70">48-hour turnaround on every plan, with a priority queue on Scoobie Plus.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-pink p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Your dedicated editor</h3>
            <p className="mt-2 text-ink/70">One editor who learns your brand, so every Reel is unmistakably you.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-purple p-8 text-primary-foreground">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface/20">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Top 1% talent</h3>
            <p className="mt-2 text-primary-foreground/80">Hand-screened editors with a record of Reels that perform.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-green p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Crafted for engagement</h3>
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
    { i: <Rocket className="h-6 w-6" />, t: "Founders", d: "Build your personal brand with editing taken care of.", c: "bg-soft-blue" },
    { i: <Sparkles className="h-6 w-6" />, t: "Creators", d: "Create 3x more Reels with a consistent, signature style.", c: "bg-soft-pink" },
    { i: <Home className="h-6 w-6" />, t: "Realtors", d: "Thoughtful tour videos and listings designed to convert.", c: "bg-soft-yellow" },
    { i: <ShoppingBag className="h-6 w-6" />, t: "DTC brands", d: "Distinctive product Reels that keep pace with social.", c: "bg-soft-green" },
    { i: <GraduationCap className="h-6 w-6" />, t: "Coaches", d: "Tip-of-the-day clips and storytelling reels.", c: "bg-soft-purple" },
    { i: <Building2 className="h-6 w-6" />, t: "Agencies", d: "Dedicated white-label editing support for your clients.", c: "bg-cream" },
  ];
  return (
    <section id="editors" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-bold uppercase tracking-normal text-ink">
            Who it's for
          </span>
          <h2 className="font-display mt-5 text-4xl font-bold text-ink md:text-6xl">
            Built for everyone <br className="hidden md:block" /> creating on Instagram
          </h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.t} className={`${it.c} group rounded-lg border border-border p-7 transition-all hover:-translate-y-1`}>
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface text-ink shadow-sm">{it.i}</div>
              <h3 className="font-display mt-6 text-2xl font-bold text-ink">{it.t}</h3>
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
    { v: "1%", l: "Top editors only", c: "bg-brand-blue text-primary-foreground" },
    { v: "48h", l: "Package turnaround", c: "bg-brand-yellow text-ink" },
    { v: "12k+", l: "Reels shipped", c: "bg-brand-pink text-ink" },
    { v: "98%", l: "Client satisfaction", c: "bg-brand-purple text-primary-foreground" },
  ];
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 md:grid-cols-4">
          {items.map((s) => (
            <div key={s.l} className={`${s.c} rounded-lg p-8 text-center`}>
              <div className="font-display text-5xl font-bold md:text-6xl">{s.v}</div>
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
          <h2 className="font-display text-4xl font-bold text-ink md:text-6xl">
            Loved by 2,000+ brands
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {list.map((t, i) => (
            <div key={i} className={`${t.c} rounded-lg border border-border p-8`}>
              <div className="flex">
                {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-ink text-ink" />)}
              </div>
              <p className="font-display mt-5 text-xl font-bold leading-snug text-ink">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-surface font-display font-bold text-ink">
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
        <div className="flex flex-col gap-6 overflow-hidden rounded-lg bg-hero-card p-5 sm:p-7 md:flex-row md:items-center md:gap-8 md:p-8">
          <img src={quizConsultationImage} alt="Creator reviewing a video edit on her laptop in a bright studio" width={1280} height={1024} loading="lazy" className="h-44 w-full rounded-xl object-cover sm:h-56 md:h-48 md:w-[260px] md:shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-balance text-2xl font-bold text-ink sm:text-3xl md:text-4xl">Find your Instagram fit.</h2>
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
  ];
  return (
    <section id="faq" className="bg-cream py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold text-ink md:text-6xl">A little clarity before you begin.</h2>
          <p className="mt-3 text-muted-foreground">We’re here to help you find the right fit.</p>
        </div>
        <div className="mt-10 space-y-3">
          {qs.map((it) => (
            <details key={it.q} className="group rounded-lg border border-border bg-surface p-5 transition-all open:bg-surface">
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
    <footer className="border-t border-border bg-surface py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 font-brand text-2xl font-bold text-primary-brand">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-blue text-primary-foreground">
                <ScoobieIcon className="h-5 w-5" />
              </span>
              <ScoobieWordmark dotColor="var(--ink)" />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">Your personal Instagram video editor, dedicated to your content.</p>
          </div>
          {[
            { h: "Product", l: ["Platform", "Editors", "Plans", "Reviews"] },
            { h: "Company", l: ["About", "Careers", "Blog", "Contact"] },
            { h: "Legal", l: ["Terms", "Privacy", "Security", "Cookies"] },
          ].map(col => (
            <div key={col.h}>
              <div className="font-display text-sm font-bold uppercase tracking-normal text-ink">{col.h}</div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {col.l.map(x => <li key={x}><a href="#" className="hover:text-ink">{x}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Scoobie. All rights reserved.</span>
          <div className="flex gap-4"><a href="#" className="hover:text-ink">Twitter</a><a href="#" className="hover:text-ink">Instagram</a><a href="#" className="hover:text-ink">LinkedIn</a></div>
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
      <PlatformQuizModal config={INSTAGRAM_QUIZ_CONFIG} />
    </main>
  );
}
