import { useEffect, useRef, useState, type FormEvent } from "react";
import { X, CheckCircle2, Clapperboard, ArrowRight, ArrowLeft, Calendar, Loader2 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { leadEmailSchema, suggestEmailCorrection } from "../lib/email-validation";
import { leadContactSchema, leadIdentitySchema } from "../lib/lead-contact";
import { PROJECT_FORMATS } from "../lib/project-formats";
import { ChipRow, Field, Highlight, NextStep, TIMEZONES, detectTimezone, shortTimezone } from "./BookingModal";

export type ProjectDetail = { format?: string };

export function openProjectModal(detail: ProjectDetail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-project", { detail }));
}

const PLATFORMS = ["Instagram", "YouTube", "TikTok", "LinkedIn", "Podcast platforms", "Other"];
const STAGES = ["Just an idea", "Concept and script ready", "Footage shot", "Already running, need an editor"];
const EPISODES = ["Pilot / 1 to 3", "Mini season (4 to 12)", "Full season (13 to 24)", "Ongoing (25+)"];
const LENGTHS = ["Under 1 min", "1 to 3 min", "3 to 10 min", "10 to 30 min", "30+ min"];
const TIMELINES = ["As soon as possible", "Within 2 to 4 weeks", "In 1 to 2 months", "Flexible"];
const BUDGETS = ["Under $1,000", "$1,000 to $3,000", "$3,000 to $10,000", "$10,000+", "Not sure yet"];

const WEB3FORMS_ACCESS_KEY = "21a70676-252c-48f2-b214-b482fa7a4b62";
const TOTAL_STEPS = 3;
type Step = 1 | 2 | 3 | "done";

type ProjectPayload = {
  name: string;
  email: string;
  creatorProfileLink: string;
  preferredContactMethod: "Email" | "WhatsApp";
  whatsappNumber: string;
  platforms: string[];
  format: string;
  stage: string;
  episodes: string;
  length: string;
  timeline: string;
  budget: string;
  timezone: string;
  brief: string;
  page: string;
};

async function sendProjectLead(stage: "contact" | "complete", p: ProjectPayload): Promise<void> {
  const identity = leadIdentitySchema.parse(p);
  const contact = stage === "complete" ? leadContactSchema.parse(p) : null;
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: stage === "contact" ? "New Project Lead - Contact Details" : "New Project Lead - Completed Brief",
      from_name: "Brand Vibe Pro Website",
      name: identity.name,
      email: identity.email,
      creator_profile_link: identity.creatorProfileLink || "Not provided",
      ...(contact ? { preferred_contact_method: contact.preferredContactMethod } : {}),
      ...(contact?.preferredContactMethod === "WhatsApp" ? { whatsapp_number: contact.whatsappNumber } : {}),
      submission_stage: stage,
      lead_type: "Start a Project",
      platforms: p.platforms.join(", "),
      project_format: p.format || "Not selected",
      project_stage: p.stage || "Not selected",
      number_of_episodes: p.episodes || "Not selected",
      episode_length: p.length || "Not selected",
      launch_timeline: p.timeline || "Not selected",
      budget_range: p.budget || "Not selected",
      timezone: p.timezone,
      project_brief: p.brief || "None",
      website_page: p.page,
    }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || "Failed to send lead.");
}

export function ProjectModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [creatorProfileLink, setCreatorProfileLink] = useState("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [format, setFormat] = useState("");
  const [projectStage, setProjectStage] = useState("");
  const [episodes, setEpisodes] = useState("");
  const [length, setLength] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [tz, setTz] = useState("");
  const [detectedTz, setDetectedTz] = useState("");
  const [brief, setBrief] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] = useState<"Email" | "WhatsApp">("Email");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const contactSent = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<ProjectDetail>).detail ?? {};
      if (detail.format) setFormat(detail.format);
      const detected = detectTimezone();
      setDetectedTz(detected);
      setTz((prev) => prev || detected);
      contactSent.current = false;
      setStep(1);
      setError("");
      setEmailTouched(false);
      setOpen(true);
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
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

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [step]);

  if (!open) return null;

  const toggle = (value: string) =>
    setPlatforms(platforms.includes(value) ? platforms.filter((x) => x !== value) : [...platforms, value]);

  const buildPayload = (): ProjectPayload => ({
    name: name.trim(),
    email: email.trim(),
    creatorProfileLink: creatorProfileLink.trim(),
    preferredContactMethod,
    whatsappNumber: preferredContactMethod === "WhatsApp" ? whatsappNumber.trim() : "",
    platforms,
    format,
    stage: projectStage,
    episodes,
    length,
    timeline,
    budget,
    timezone: tz,
    brief: brief.trim(),
    page: typeof window === "undefined" ? "" : window.location.pathname,
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || verifyingEmail || step === "done") return;

    if (step === 1) {
      setEmailTouched(true);
      if (!name.trim() || !email.trim()) {
        setError("Please fill in every required field.");
        return;
      }
      const validated = leadIdentitySchema.safeParse(buildPayload());
      if (!validated.success) {
        setError(validated.error.issues[0]?.message ?? "Please check your contact details.");
        return;
      }
      setError("");
      setVerifyingEmail(true);
      try {
        const response = await fetch("/api/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim() }),
        });
        // Only block when the checker answers and says the email is bad.
        // If the checker is down (5xx or network error), let the person through.
        if (response.status < 500) {
          const result = await response.json();
          if (!response.ok || !result.valid) {
            setError(result.message || "Please enter a valid email address.");
            return;
          }
        }
      } catch (err) {
        console.error("Email verification unavailable:", err);
      } finally {
        setVerifyingEmail(false);
      }
      if (!contactSent.current) {
        contactSent.current = true;
        sendProjectLead("contact", buildPayload()).catch(() => {});
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!format || !projectStage) {
        setError("Please pick your project type and where it stands today.");
        return;
      }
      setError("");
      setStep(3);
      return;
    }

    if (!timeline || !tz) {
      setError("Please choose your launch timeline and timezone.");
      return;
    }
    const validated = leadContactSchema.safeParse(buildPayload());
    if (!validated.success) {
      setError(validated.error.issues[0]?.message ?? "Please check your contact details.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await sendProjectLead("complete", buildPayload());
      setStep("done");
    } catch {
      setError("Something went wrong sending your project. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const tzOptions = detectedTz && !TIMEZONES.includes(detectedTz) ? [detectedTz, ...TIMEZONES] : TIMEZONES;
  const tzOptionsWithCurrent = tz && !tzOptions.includes(tz) ? [tz, ...tzOptions] : tzOptions;
  const inputClass =
    "w-full rounded-xl border-2 border-ink/10 bg-white px-4 py-3 text-base text-ink outline-none focus:border-ink/40 sm:text-sm";
  const emailResult = leadEmailSchema.safeParse(email);
  const emailIssue = emailTouched && !emailResult.success ? emailResult.error.issues[0]?.message : null;
  const emailSuggestion = emailTouched ? suggestEmailCorrection(email) : null;

  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div
        ref={panelRef}
        className="relative max-h-[95vh] w-full max-w-xl overflow-y-auto rounded-t-[1.75rem] border border-ink/10 bg-white shadow-2xl sm:max-h-[92vh] sm:rounded-[2rem]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-white/95 px-4 pt-4 backdrop-blur sm:px-6">
          {typeof step === "number" && step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError("");
                setStep((step - 1) as Step);
              }}
              aria-label="Back"
              className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <span aria-hidden className="h-9 w-9" />
          )}
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {step !== "done" ? (
          <form onSubmit={handleSubmit} className="px-5 pb-8 pt-2 sm:px-8" noValidate>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-pink px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                <Clapperboard className="h-3 w-3" /> Start a project
              </span>
              <span className="text-xs font-semibold text-ink/60">
                Step {step} of {TOTAL_STEPS}
              </span>
            </div>
            <div className="mt-3 flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL_STEPS} aria-valuenow={step}>
              {[1, 2, 3].map((n) => (
                <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${n <= step ? "bg-ink" : "bg-ink/10"}`} />
              ))}
            </div>

            {step === 1 && (
              <>
                <h2 className="font-display mt-5 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  Let's <Highlight>start</Highlight> your project.
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">60 seconds. We reply within 24 hours.</p>
                <div className="mt-6 space-y-5">
                  <Field label="Your name *">
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" maxLength={80} autoComplete="name" className={inputClass} />
                  </Field>
                  <div>
                    <Field label="Email *">
                      <input
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="off"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailTouched(false);
                          setError("");
                        }}
                        onBlur={() => setEmailTouched(true)}
                        aria-invalid={!!emailIssue}
                        placeholder="you@brand.com"
                        maxLength={200}
                        className={inputClass}
                      />
                    </Field>
                    {emailIssue && (
                      <div className="mt-2 text-sm text-destructive" role="status">
                        <p>{emailIssue}</p>
                        {emailSuggestion && (
                          <button
                            type="button"
                            className="mt-1 py-1 text-left font-semibold text-primary underline"
                            onClick={() => {
                              setEmail(emailSuggestion);
                              setError("");
                            }}
                          >
                            Use {emailSuggestion}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <Field label="Channel or brand link (optional)">
                    <input
                      type="url"
                      inputMode="url"
                      autoCapitalize="off"
                      autoCorrect="off"
                      value={creatorProfileLink}
                      onChange={(e) => setCreatorProfileLink(e.target.value)}
                      placeholder="https://www.youtube.com/@yourchannel"
                      maxLength={500}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Where will it be released? (select all that apply)">
                    <ChipRow options={PLATFORMS} selected={platforms} onToggle={toggle} activeClass="bg-ink text-white" />
                  </Field>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-display mt-5 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  What are you <Highlight>launching</Highlight>?
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">This is how we scope your project and build the right team.</p>
                <div className="mt-6 space-y-5">
                  <Field label="Project type *">
                    <select value={format} onChange={(e) => setFormat(e.target.value)} className={inputClass}>
                      <option value="">Select a format…</option>
                      {PROJECT_FORMATS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Where does it stand today? *">
                    <ChipRow options={STAGES} selected={projectStage ? [projectStage] : []} onToggle={setProjectStage} activeClass="bg-brand-blue text-white" />
                  </Field>
                  <Field label="How many episodes or parts?">
                    <ChipRow options={EPISODES} selected={episodes ? [episodes] : []} onToggle={setEpisodes} activeClass="bg-brand-pink text-ink" />
                  </Field>
                  <Field label="Typical length of each">
                    <ChipRow options={LENGTHS} selected={length ? [length] : []} onToggle={setLength} activeClass="bg-brand-pink text-ink" />
                  </Field>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="font-display mt-5 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
                  Last <Highlight>details</Highlight>.
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">So we can plan the launch around your timeline.</p>
                <div className="mt-6 space-y-5">
                  <Field label="When do you want to launch? *">
                    <ChipRow options={TIMELINES} selected={timeline ? [timeline] : []} onToggle={setTimeline} activeClass="bg-ink text-white" />
                  </Field>
                  <Field label="Budget range (optional)">
                    <ChipRow options={BUDGETS} selected={budget ? [budget] : []} onToggle={setBudget} activeClass="bg-ink text-white" />
                  </Field>
                  <Field label="Your timezone *">
                    <select value={tz} onChange={(e) => setTz(e.target.value)} className={inputClass}>
                      <option value="">Select timezone…</option>
                      {tzOptionsWithCurrent.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Tell us about the project (optional)">
                    <textarea
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      rows={3}
                      maxLength={800}
                      placeholder="The idea, who it's for, reference shows or links…"
                      className={`${inputClass} resize-none`}
                    />
                  </Field>
                  <fieldset className="border-t border-border pt-5">
                    <legend className="sr-only">Preferred contact method</legend>
                    <p id="project-contact-method-label" className="text-sm font-semibold text-foreground">Preferred contact method</p>
                    <RadioGroup
                      aria-labelledby="project-contact-method-label"
                      value={preferredContactMethod}
                      onValueChange={(method) => {
                        if (method !== "Email" && method !== "WhatsApp") return;
                        setPreferredContactMethod(method);
                        setError("");
                      }}
                      className="mt-2 gap-0"
                    >
                      <label htmlFor="project-contact-email" className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm text-foreground">
                        <RadioGroupItem id="project-contact-email" value="Email" />
                        <span>Email</span>
                        <span className="ml-auto text-xs text-muted-foreground">Recommended</span>
                      </label>
                      <label htmlFor="project-contact-whatsapp" className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm text-foreground">
                        <RadioGroupItem id="project-contact-whatsapp" value="WhatsApp" />
                        <span>WhatsApp</span>
                      </label>
                    </RadioGroup>
                    {preferredContactMethod === "WhatsApp" && (
                      <div className="mt-3">
                        <Field label="WhatsApp number *">
                          <input
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={whatsappNumber}
                            onChange={(e) => {
                              setWhatsappNumber(e.target.value);
                              setError("");
                            }}
                            placeholder="+1 202 555 0123"
                            maxLength={30}
                            className={inputClass}
                          />
                        </Field>
                        <span className="mt-1.5 block text-xs text-muted-foreground">Include your country code.</span>
                      </div>
                    )}
                  </fieldset>
                </div>
              </>
            )}

            {error && (
              <p role="alert" className="mt-4 text-sm font-semibold text-destructive">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || verifyingEmail}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark disabled:opacity-60"
            >
              {verifyingEmail ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Verifying email…
                </>
              ) : submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : step === TOTAL_STEPS ? (
                <>
                  Start my project <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  Continue <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
            {step === 1 && <p className="mt-3 text-center text-xs text-muted-foreground">No credit card · No spam · Reply in 24h</p>}
          </form>
        ) : (
          <div className="px-5 pb-8 pt-2 text-center sm:p-10">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-pink text-ink">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="font-display mt-6 text-2xl font-extrabold text-ink sm:text-3xl">
              Project received{name ? `, ${name.trim().split(" ")[0]}` : ""}.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We'll reach out {preferredContactMethod === "WhatsApp" ? "on WhatsApp at" : "by email at"}{" "}
              <span className="font-semibold text-ink">{preferredContactMethod === "WhatsApp" ? whatsappNumber : email}</span> within 24 hours to scope your project.
            </p>
            <ul className="mt-6 space-y-3 rounded-2xl bg-cream p-5 text-left text-sm">
              <NextStep n={1} title="Scoping call" body={`A short call to shape your ${format || "project"} and agree the plan.`} />
              <NextStep n={2} title="Team and proposal" body="We build the team for your project and send scope, timeline and pricing." />
              <NextStep n={3} title="Kick-off" body={`First milestone planned around your timezone (${shortTimezone(tz)}).`} />
            </ul>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
            >
              <Calendar className="h-4 w-4" /> Got it
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
