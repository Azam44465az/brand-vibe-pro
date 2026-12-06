import { useEffect, useState } from "react";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Rocket,
  Building2,
  Home as HomeIcon,
  GraduationCap,
  ShoppingBag,
  Users,
  Instagram,
  Youtube,
  Music2,
  Linkedin,
  Mic,
  MoreHorizontal,
  Zap,
} from "lucide-react";
import { Button } from "./ui/button";
import { openBookingModal } from "./BookingModal";

export function openQuiz() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-quiz"));
}

type Role = "Creator" | "Founder" | "Brand" | "Agency" | "Coach" | "Realtor";
type Turnaround = "24h" | "48h" | "Flexible";

const ROLES: { id: Role; icon: React.ReactNode; desc: string }[] = [
  { id: "Creator", icon: <Sparkles className="h-5 w-5" />, desc: "Personal channel or audience" },
  { id: "Founder", icon: <Rocket className="h-5 w-5" />, desc: "Building a personal brand" },
  { id: "Brand", icon: <ShoppingBag className="h-5 w-5" />, desc: "DTC or product brand" },
  { id: "Agency", icon: <Building2 className="h-5 w-5" />, desc: "Serving clients" },
  { id: "Coach", icon: <GraduationCap className="h-5 w-5" />, desc: "Course, mentor, or creator" },
  { id: "Realtor", icon: <HomeIcon className="h-5 w-5" />, desc: "Real estate content" },
];

const PLATFORMS: { id: string; icon: React.ReactNode }[] = [
  { id: "Instagram", icon: <Instagram className="h-4 w-4" /> },
  { id: "YouTube", icon: <Youtube className="h-4 w-4" /> },
  { id: "TikTok", icon: <Music2 className="h-4 w-4" /> },
  { id: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
  { id: "Podcast", icon: <Mic className="h-4 w-4" /> },
  { id: "Other", icon: <MoreHorizontal className="h-4 w-4" /> },
];

const FORMATS = [
  "Reels / Shorts",
  "Long-form YouTube",
  "Stories & Carousels",
  "Thumbnails",
  "UGC & Ads",
  "Podcast clips",
  "Talking-head",
  "Motion graphics",
];

// Long-form-style formats are low-frequency (nobody ships 40 long-form
// videos a month) so they get a lower, more realistic volume range.
const LOW_FREQ_FORMATS = ["Long-form YouTube", "Podcast clips"];
const HIGH_FREQ_VOLUMES = ["4 / mo", "8 / mo", "20 / mo", "40+ / mo"];
const LOW_FREQ_VOLUMES = ["1 / mo", "2 / mo", "4 / mo", "8 / mo"];
const VOLUME_COUNT: Record<string, number> = {
  "1 / mo": 1,
  "2 / mo": 2,
  "4 / mo": 4,
  "8 / mo": 8,
  "20 / mo": 20,
  "40+ / mo": 40,
};

const TURNAROUNDS: Turnaround[] = ["24h", "48h", "Flexible"];

const TOTAL_STEPS = 5;

export function QuizModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [role, setRole] = useState<Role | "">("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [formats, setFormats] = useState<string[]>([]);
  const [volumes, setVolumes] = useState<Record<string, string>>({});
  const [turnaround, setTurnaround] = useState<Turnaround | "">("");

  useEffect(() => {
    const onOpen = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener("open-quiz", onOpen);
    return () => window.removeEventListener("open-quiz", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  const toggle = (v: string, list: string[], setter: (s: string[]) => void) =>
    setter(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const toggleFormat = (v: string) => {
    setFormats((list) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]));
    setVolumes((v2) => {
      const next = { ...v2 };
      if (formats.includes(v)) delete next[v];
      return next;
    });
  };

  const volumeOptionsFor = (format: string) =>
    LOW_FREQ_FORMATS.includes(format) ? LOW_FREQ_VOLUMES : HIGH_FREQ_VOLUMES;

  const canAdvance = () => {
    if (step === 0) return !!role;
    if (step === 1) return platforms.length > 0;
    if (step === 2) return formats.length > 0;
    if (step === 3) return formats.every((f) => !!volumes[f]);
    if (step === 4) return !!turnaround;
    return true;
  };

  const isResult = step === TOTAL_STEPS;

  const recommendation = computeRecommendation({
    role: role as Role,
    platforms,
    formats,
    volumes,
    turnaround: turnaround as Turnaround,
  });

  const bookThis = () => {
    setOpen(false);
    openBookingModal({
      platform: platforms[0],
      formats,
      planName: recommendation.name,
      planPrice: recommendation.priceLabel,
    });
  };

  const progress = ((isResult ? TOTAL_STEPS : step) / TOTAL_STEPS) * 100;

  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-2xl max-h-[95vh] sm:max-h-[92vh] overflow-y-auto rounded-t-[1.75rem] sm:rounded-lg border border-ink/10 bg-surface shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-ink/5 bg-surface/95 px-4 py-3 backdrop-blur sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-normal text-ink/60 sm:text-[11px]">
              <Sparkles className="h-3 w-3 shrink-0 text-brand-blue" />
              <span className="truncate">
                {isResult ? "Your custom plan" : `Step ${step + 1} of ${TOTAL_STEPS}`}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-brand-blue transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <Button variant="ghost"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="px-4 py-6 sm:px-8 sm:py-8">
          {!isResult && (
            <>
              {step === 0 && (
                <Step
                  title="Who are you creating for?"
                  sub="Pick the closest fit. It helps us match the right editor."
                >
                  <div className="grid gap-3 sm:grid-cols-2">
                    {ROLES.map((r) => {
                      const active = role === r.id;
                      return (
                        <Button variant="ghost"
                          key={r.id}
                          onClick={() => setRole(r.id)}
                          className={`h-auto justify-start whitespace-normal flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-all ${
                            active
                              ? "border-ink bg-cream"
                              : "border-ink/10 bg-surface hover:border-ink/25"
                          }`}
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-yellow text-ink">
                            {r.icon}
                          </span>
                          <span>
                            <span className="font-display block text-lg font-bold text-ink">
                              {r.id}
                            </span>
                            <span className="text-sm text-ink/60">{r.desc}</span>
                          </span>
                        </Button>
                      );
                    })}
                  </div>
                </Step>
              )}

              {step === 1 && (
                <Step
                  title="Where do you post?"
                  sub="Pick every platform you create for — you can select multiple."
                >
                  <div className="flex flex-wrap gap-2">
                    {PLATFORMS.map((p) => {
                      const active = platforms.includes(p.id);
                      return (
                        <Button variant="ghost"
                          key={p.id}
                          onClick={() => toggle(p.id, platforms, setPlatforms)}
                          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? "bg-brand-blue text-primary-foreground"
                              : "bg-ink/5 text-ink hover:bg-ink/10"
                          }`}
                          aria-pressed={active}
                        >
                          {p.icon}
                          {p.id}
                        </Button>
                      );
                    })}
                  </div>
                </Step>
              )}

              {step === 2 && (
                <Step
                  title="What kind of content do you need?"
                  sub="Select every format your editor should ship. Multi-select."
                >
                  <div className="flex flex-wrap gap-2">
                    {FORMATS.map((f) => {
                      const active = formats.includes(f);
                      return (
                        <Button variant="ghost"
                          key={f}
                          onClick={() => toggleFormat(f)}
                          className={`h-auto rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                            active
                              ? "bg-brand-pink text-ink"
                              : "bg-ink/5 text-ink hover:bg-ink/10"
                          }`}
                          aria-pressed={active}
                        >
                          {f}
                        </Button>
                      );
                    })}
                  </div>
                </Step>
              )}

              {step === 3 && (
                <Step
                  title="How many of each per month?"
                  sub="A rough number per format is fine — we'll fine-tune together."
                >
                  <div className="space-y-5">
                    {formats.map((f) => (
                      <div key={f}>
                        <div className="font-display text-sm font-bold text-ink">{f}</div>
                        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {volumeOptionsFor(f).map((v) => {
                            const active = volumes[f] === v;
                            return (
                              <Button variant="ghost"
                                key={v}
                                onClick={() => setVolumes((s) => ({ ...s, [f]: v }))}
                                className={`h-auto rounded-lg border px-3 py-3 text-center font-display text-base font-bold transition-all ${
                                  active
                                    ? "border-ink bg-brand-yellow text-ink"
                                    : "border-ink/10 bg-surface text-ink hover:border-ink/25"
                                }`}
                              >
                                {v}
                              </Button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </Step>
              )}

              {step === 4 && (
                <Step title="How fast do you need edits back?">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {TURNAROUNDS.map((t) => {
                      const active = turnaround === t;
                      return (
                        <Button variant="ghost"
                          key={t}
                          onClick={() => setTurnaround(t)}
                          className={`h-auto rounded-lg border px-4 py-5 text-center font-display text-xl font-bold transition-all ${
                            active
                              ? "border-ink bg-brand-pink text-ink"
                              : "border-ink/10 bg-surface text-ink hover:border-ink/25"
                          }`}
                        >
                          {t}
                        </Button>
                      );
                    })}
                  </div>
                </Step>
              )}

              <div className="mt-8 flex items-center justify-between gap-2">
                <Button variant="ghost"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="h-auto inline-flex items-center gap-1.5 rounded-full border border-input bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/25 disabled:opacity-40 sm:px-5"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button variant="ghost"
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canAdvance()}
                  className="h-auto inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-primary-foreground shadow-button transition-all hover:bg-primary-brand-dark disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:px-6"
                >
                  {step === TOTAL_STEPS - 1 ? "See my plan" : "Continue"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}

          {isResult && (
            <div>
              <div className="text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-brand-yellow">
                  <Zap className="h-7 w-7 text-ink" />
                </div>
                <h2 className="font-display mt-5 text-balance text-3xl font-bold text-ink md:text-4xl">
                  Your recommended plan
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Based on your answers — you can still customize anything after booking.
                </p>
              </div>

              <div className="mt-6 overflow-hidden rounded-lg border border-input bg-cream">
                <div className="bg-ink px-5 py-5 text-primary-foreground sm:px-6">
                  <div className="text-[11px] font-bold uppercase tracking-normal text-primary-foreground/60">
                    {recommendation.tier}
                  </div>
                  <div className="font-display mt-1 text-xl font-bold sm:text-2xl">
                    {recommendation.name}
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-3xl font-bold text-brand-yellow sm:text-4xl">
                      {recommendation.priceLabel}
                    </span>
                    <span className="text-sm font-semibold text-primary-foreground/70">/month</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-ink/70">{recommendation.summary}</p>
                  <ul className="mt-5 space-y-2.5">
                    {recommendation.included.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button variant="ghost"
                  onClick={bookThis}
                  className="h-auto inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-button transition-all hover:bg-primary-brand-dark"
                >
                  Book this plan <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost"
                  onClick={() => setStep(0)}
                  className="h-auto inline-flex items-center justify-center gap-2 rounded-full border border-input bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink/25"
                >
                  <ArrowLeft className="h-4 w-4" /> Retake quiz
                </Button>
              </div>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                No credit card · Pause or cancel anytime · Checkout coming soon
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Step({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-balance text-2xl font-bold text-ink md:text-3xl">
        {title}
      </h2>
      {sub && <p className="mt-2 text-sm text-muted-foreground">{sub}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

// ---- pricing logic -------------------------------------------------------
// Total = sum of (per-piece price x monthly volume) for each selected
// format, individually — not a single flat volume applied to an averaged
// price. Tier is bucketed off the resulting total and total monthly piece
// count instead of a self-reported budget.
//
// Per-piece prices are cross-checked against the real pricing tables on
// the homepage/Instagram/YouTube pricing sections (see PlatformQuizModal.tsx
// for the YouTube long-form derivation — same $330/video figure used here
// for consistency site-wide).

function computeRecommendation({
  role,
  platforms,
  formats,
  volumes,
  turnaround,
}: {
  role: Role;
  platforms: string[];
  formats: string[];
  volumes: Record<string, string>;
  turnaround: Turnaround;
}) {
  const perPiece: Record<string, number> = {
    "Reels / Shorts": 110,
    "Long-form YouTube": 330,
    "Stories & Carousels": 45,
    Thumbnails: 30,
    "UGC & Ads": 180,
    "Podcast clips": 95,
    "Talking-head": 100,
    "Motion graphics": 140,
  };

  let subtotal = 0;
  let totalPieces = 0;
  for (const f of formats) {
    const count = VOLUME_COUNT[volumes[f]] ?? 0;
    subtotal += (perPiece[f] ?? 120) * count;
    totalPieces += count;
  }

  const tMult: Record<Turnaround, number> = { "24h": 1.15, "48h": 1, Flexible: 0.9 };
  subtotal *= tMult[turnaround] ?? 1;

  if (platforms.length >= 3) subtotal *= 1.1;

  const price = Math.max(490, Math.round(subtotal / 10) * 10);

  let tier: "Starter" | "Growth" | "Scale" = "Starter";
  if (price >= 1500 || totalPieces >= 20) tier = "Growth";
  if (price >= 3500 || totalPieces >= 40) tier = "Scale";

  const name = `${role || "Custom"} · ${tier}`;

  const priceLabel = tier === "Scale"
    ? `From $${price.toLocaleString()}`
    : `$${price.toLocaleString()}`;

  const summary =
    tier === "Scale"
      ? `A dedicated editor team for ${platforms.join(", ") || "your platforms"}, tuned for high output and ${turnaround.toLowerCase()} turnaround.`
      : `A dedicated editor for ${platforms.join(", ") || "your platforms"}, shipping ${totalPieces} pieces/month with ${turnaround.toLowerCase()} turnaround.`;

  const included = [
    tier === "Scale" ? "Dedicated editor team + PM" : "1 dedicated editor",
    ...formats.map((f) => `${f}: ${volumes[f]}`),
    `${turnaround} turnaround`,
    tier === "Starter" ? "2 revision rounds per video" : "Strategy calls & hook reviews",
    tier === "Scale" ? "Custom SLAs & priority queue" : "One workspace for briefs & approvals",
  ];

  return { tier, name, priceLabel, summary, included };
}
