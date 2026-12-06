import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles, Film, CheckCircle2, ArrowRight, Play, Youtube,
  MessageCircle, Star, Clock, Users, TrendingUp, Heart, Rocket,
  Calendar, Building2, GraduationCap, Image as ImageIcon,
  Scissors, Mic, Eye,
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
import { YouTubePricing } from "../components/YouTubePricing";

const hire = () => openBookingModal({ platform: "YouTube" });

const YOUTUBE_QUIZ_EVENT = "open-quiz-youtube";
const openYouTubeQuiz = () => openPlatformQuiz(YOUTUBE_QUIZ_EVENT);
const YOUTUBE_QUIZ_CONFIG: PlatformQuizConfig = {
  platform: "YouTube",
  eventName: YOUTUBE_QUIZ_EVENT,
  formats: ["Long-form videos", "Shorts", "Thumbnails", "Podcast episodes", "Intros & outros", "Documentary & vlogs"],
  perPiece: {
    "Long-form videos": 330,
    Shorts: 50,
    Thumbnails: 30,
    "Podcast episodes": 95,
    "Intros & outros": 140,
    "Documentary & vlogs": 250,
  },
  lowVolumeFormats: ["Long-form videos", "Documentary & vlogs", "Podcast episodes"],
  fixedPackages: true,
};


export const Route = createFileRoute("/youtube")({
  head: () => ({
    meta: [
      { title: "Scoobie — Hire your personal video editor for YouTube content" },
      { name: "description", content: "Your dedicated YouTube editor from the top 1% of talent, crafting thoughtful long-form videos for watch time, consistent uploads, and easy collaboration." },
      { property: "og:title", content: "Scoobie — Hire your personal video editor for YouTube content" },
      { property: "og:description", content: "Your dedicated YouTube editor from the top 1% of talent, crafting thoughtful long-form videos for watch time, consistent uploads, and easy collaboration." },
      { property: "og:url", content: "https://hirescoobie.com/youtube" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://hirescoobie.com/youtube" }],
  }),
  component: YouTubePage,
});

/* ---------- NAV ---------- */
function Nav() {
  return (
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <nav className="shadow-navigation flex w-full max-w-6xl items-center justify-between rounded-full border border-border bg-surface/90 px-6 py-3 text-ink shadow-soft backdrop-blur">
        <Link to="/" className="flex items-center gap-2 font-brand text-2xl font-bold tracking-normal text-primary-brand">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-brand text-primary-foreground">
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
            <span className="relative z-10">YouTube editor</span>
            <span aria-hidden className="absolute inset-x-0 bottom-2 z-0 h-4 bg-brand-yellow md:h-6" />
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg text-muted-foreground">
          Videos thoughtfully crafted for watch time and clicks by a top 1% editor who understands your channel. Consistent weekly uploads, with care in every detail. You film; we take care of the rest.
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
          <span>4.9/5 from 800+ YouTube creators</span>
        </div>

        {/* preview cards */}
        <div data-youtube-previews className="relative mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { c: "bg-primary text-primary-foreground", t: "Long-form", i: <Film className="h-6 w-6" /> },
            { c: "bg-brand-yellow text-ink", t: "Shorts", i: <Youtube className="h-6 w-6" /> },
            { c: "bg-ink text-primary-foreground", t: "Thumbnails", i: <ImageIcon className="h-6 w-6" /> },
            { c: "bg-brand-green text-ink", t: "Intros", i: <Sparkles className="h-6 w-6" /> },
          ].map((p, i) => (
            <div key={i} className={`${p.c} aspect-[16/12] rounded-lg p-5 shadow-soft ${i % 2 ? "rotate-3" : "-rotate-3"}`}>
              <div className="flex h-full flex-col justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-surface text-ink">{p.i}</div>
                <div>
                  <div className="text-xs font-semibold opacity-70">Format</div>
                  <div className="font-display text-xl font-bold sm:text-2xl">{p.t}</div>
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
  const names = ["MrBeast style", "Ali Abdaal", "Colin & Samir", "Nas Daily", "MKBHD", "Casey"];
  return (
    <section className="border-y border-ink/10 bg-hero-dark py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-normal text-hero-muted">
          Editors trained on the world's biggest channels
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

/* ---------- FEATURE SECTION ---------- */
function FeatureBlocks() {
  return (
    <section id="platform" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display mt-5 text-balance text-4xl font-bold text-ink md:text-6xl">
            A thoughtful way to <span className="relative inline-block"><span aria-hidden className="absolute inset-x-[-0.15em] top-[0.15em] bottom-[-0.05em] bg-brand-yellow rounded-sm" /><span className="relative">create videos</span></span> every week
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Carefully crafted videos, a dependable upload schedule, and an effortless collaboration with your editor.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-6">
          <div className="md:col-span-4 rounded-lg bg-primary-brand p-10 text-primary-foreground relative overflow-hidden">
            
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface/20">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-6 text-3xl font-bold md:text-4xl">Every detail, in one place.</h3>
              <p className="mt-3 max-w-xl text-primary-foreground/80">
                Share raw footage and Notion briefs, leave time-stamped feedback, and approve edits and thumbnails in one place. Every file and conversation stays organized.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Briefs", "Frame.io-style comments", "Versions", "Thumbnails", "Approvals"].map(t => (
                  <span key={t} className="rounded-full bg-surface/15 px-4 py-1.5 text-sm font-semibold">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-yellow p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">48h turnaround</h3>
            <p className="mt-2 text-ink/70">Weekly uploads that never slip. Standard long-form edits land in 48 hours.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-pink p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <Heart className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Your dedicated editor</h3>
            <p className="mt-2 text-ink/70">One editor who learns your channel voice, so every upload feels consistent.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-purple p-8 text-primary-foreground">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface/20">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Retention-first cuts</h3>
            <p className="mt-2 text-primary-foreground/80">Editors who study your retention graphs so each video performs better than the last.</p>
          </div>

          <div className="md:col-span-2 rounded-lg bg-brand-green p-8 text-ink">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-surface">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold">Built for CTR</h3>
            <p className="mt-2 text-ink/70">Thumbnails and titles tested for more clicks and views.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHO IT'S FOR ---------- */
function WhoFor() {
  const items = [
    { i: <Rocket className="h-6 w-6" />, t: "Founders & CEOs", d: "Turn keynotes and interviews into weekly uploads.", c: "bg-soft-blue" },
    { i: <Sparkles className="h-6 w-6" />, t: "Creators", d: "Create long-form videos and Shorts with room to breathe.", c: "bg-soft-pink" },
    { i: <GraduationCap className="h-6 w-6" />, t: "Educators", d: "Course clips, explainers, and tutorials.", c: "bg-soft-yellow" },
    { i: <Mic className="h-6 w-6" />, t: "Podcasters", d: "Full-episode edits + viral clip Shorts.", c: "bg-soft-green" },
    { i: <Scissors className="h-6 w-6" />, t: "Faceless channels", d: "Voiceover + b-roll edits at scale.", c: "bg-soft-purple" },
    { i: <Building2 className="h-6 w-6" />, t: "Agencies", d: "White-label YouTube editing capacity.", c: "bg-cream" },
  ];
  return (
    <section id="editors" className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-1.5 text-xs font-bold uppercase tracking-normal text-ink">
            Who it's for
          </span>
          <h2 className="font-display mt-5 text-4xl font-bold text-ink md:text-6xl">
            Built for everyone <br className="hidden md:block" /> growing a YouTube channel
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
    { v: "1%", l: "Top editors only", c: "bg-primary-brand text-primary-foreground" },
    { v: "48h", l: "Long-form turnaround", c: "bg-brand-yellow text-ink" },
    { v: "5k+", l: "Videos shipped", c: "bg-brand-pink text-ink" },
    { v: "98%", l: "Creator satisfaction", c: "bg-brand-purple text-primary-foreground" },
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
    { q: "Went from 1 video a month to 1 a week. My retention graph has never looked better.", a: "Jordan L.", r: "500k YouTube channel", c: "bg-soft-yellow" },
    { q: "Their thumbnails alone doubled our CTR. It's like having a full production team on payroll.", a: "Amelia T.", r: "Founder-led channel", c: "bg-soft-pink" },
    { q: "We tried three agencies. Scoobie's editor learned our style in a week and shipped every Friday.", a: "Rohan V.", r: "Podcast + YouTube", c: "bg-soft-green" },
  ];
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold text-ink md:text-6xl">
            Loved by 800+ YouTube creators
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
            <h2 className="font-display text-balance text-2xl font-bold text-ink sm:text-3xl md:text-4xl">Find your YouTube fit.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
              Answer a few quick questions about your role, formats and volume. We’ll suggest the right YouTube plan for your content.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-2 md:items-center">
            <Button variant="outline" onClick={openYouTubeQuiz} className="h-12 w-full rounded-md border-ink/40 bg-surface px-6 font-bold text-ink hover:bg-surface/80 md:w-auto">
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
    { q: "Who is Scoobie's YouTube service for?", a: "Creators who want to publish long-form videos consistently without spending hours editing or coordinating freelancers. You get a dedicated professional editor and manager who learns your content and style, so every upload feels connected to your brand." },
    { q: "What does a content manager do?", a: "Your content manager takes responsibility for keeping your content production moving, from coordinating edits and your production flow to staying on top of relevant trends, formats and posting schedules. They help keep your content consistent across platforms, so you can focus on creating instead of managing every moving part. With Scoobie Plus, that also includes AI-powered editing and content creation, keeping up with AI content trends, and coordinating repurposing and distribution." },
    { q: "What's in the Editor’s toolkit?", a: "Our editors work with tools including CapCut, Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, Final Cut Pro, Instagram Edits and Claude. They choose the right tools for your content, from editing, captions and sound to motion graphics and AI-assisted creative work, while keeping your style consistent. Advanced creative work and AI-powered content creation are part of Scoobie Plus." },
    { q: "What does my YouTube editor handle?", a: "Professional long-form editing, brand-specific captions and subtitles, sound design, visual enhancements, hook and pacing improvements, and consistent brand formatting. You also get a dedicated communication channel and organized file delivery and project management." },
    { q: "Can you match my channel's style?", a: "Yes. Try Scoobie includes a custom editing style based on your existing content. Share your channel, reference videos and brand preferences so your editor can build on your established look and pacing. Scoobie Plus also includes custom editing templates." },
    { q: "Which specialized formats do you edit?", a: "Both packages cover all Scoobie specialized formats, including episodic and social-first series, day-in-the-life and behind-the-scenes content, documentaries and storytelling, talk shows, game shows, interviews, AI-generated content and podcasts. AI-powered content creation is an additional Scoobie Plus feature." },
    { q: "How quickly will I receive my long-form edits?", a: "Try Scoobie includes a 48-hour turnaround for standard long-form edits. Scoobie Plus adds a priority production queue. For more complex projects involving advanced animation, visual effects or content creation, we'll confirm the scope and delivery schedule with you before work begins." },
    { q: "How many revisions are included?", a: "Try Scoobie includes 2 revision rounds per video. Scoobie Plus includes everything in Try Scoobie and adds priority editing support. Share feedback through your dedicated communication channel so your editor can refine the next version around your channel's style." },
    { q: "Can you turn my videos into Shorts and content for other platforms?", a: "Yes. Scoobie Plus includes long-form to short-form repurposing and Content Repurposing & Distribution intelligence. We transform your videos and existing content library into Shorts, carousels, graphics, quotes and articles, tailored to each platform and strategically distributed to reach new audiences. These features are not included in Try Scoobie." },
    { q: "What are the benefits of Content Repurposing & Distribution?", a: "Included in Scoobie Plus, Content Repurposing & Distribution helps you get more value from content you already own. Expand beyond your primary platform, connect with new audiences and communities, create additional revenue opportunities, and grow your brand across platforms. It also reduces your reliance on a single channel or algorithm and saves time by making existing content work harder instead of starting from scratch." },
    { q: "Are thumbnails included, and which package should I choose?", a: "Thumbnail and cover design are included in Scoobie Plus, alongside advanced captions and animations, VFX and motion graphics, AI-powered content creation, and priority production support. Try Scoobie is for dedicated, consistent long-form editing. Select Talk to us on either package to discuss your channel and find the right fit." },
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
                <span className="grid h-8 w-8 place-items-center rounded-full bg-soft-pink text-primary-brand-dark transition-transform group-open:rotate-45">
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
            <Link to="/" className="flex items-center gap-2 font-brand text-2xl font-bold text-primary-brand">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-brand text-primary-foreground">
                <ScoobieIcon className="h-5 w-5" />
              </span>
              <ScoobieWordmark dotColor="var(--ink)" />
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">Your personal YouTube video editor, dedicated to your channel.</p>
          </div>
          <div>
            <div className="font-display text-sm font-bold uppercase tracking-normal text-ink">Platforms</div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/instagram" className="hover:text-ink">Instagram</Link></li>
              <li><Link to="/youtube" className="hover:text-ink">YouTube</Link></li>
              <li><Link to="/other" className="hover:text-ink">Other platforms</Link></li>
            </ul>
          </div>
          {[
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
          <div className="flex gap-4"><a href="#" className="hover:text-ink">Twitter</a><a href="#" className="hover:text-ink">YouTube</a><a href="#" className="hover:text-ink">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
}

function YouTubePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <FeatureBlocks />
      <WhoFor />
      <FormatsShowcase />
      <ContentRepurposing onTalk={hire} />
      <HowItWorks platform="YouTube" />
      <YouTubePricing />
      <QuizPrompt />
      <FAQ />
      <FinalCTA onHire={hire} />
      <Footer />
      <BookingModal defaultPlatform="YouTube" />
      <PlatformQuizModal config={YOUTUBE_QUIZ_CONFIG} />
    </main>
  );
}
