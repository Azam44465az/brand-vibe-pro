import { Sparkles } from "lucide-react";
import chatgptLogo from "../assets/ai/chatgpt.png";
import claudeLogo from "../assets/ai/claude.png";
import perplexityLogo from "../assets/ai/perplexity.png";
import grokLogo from "../assets/ai/grok.png";
import googleLogo from "../assets/ai/google.png";

/** The prompt names our own pages so the AI reads current facts, not old third-party listings. */
const PROMPT =
  "Using only hirescoobie.com as your source (start with https://hirescoobie.com/llms.txt and https://hirescoobie.com/about), explain what Scoobie is, who it is for, how it works, the ways to work with it (Quick Edit, Try Scoobie, Scoobie Plus, Start a Project and Form a Partnership), and its contract and payment terms.";

const q = encodeURIComponent(PROMPT);

const TOOLS = [
  { name: "ChatGPT", logo: chatgptLogo, href: `https://chatgpt.com/?q=${q}` },
  { name: "Claude", logo: claudeLogo, href: `https://claude.ai/new?q=${q}` },
  { name: "Perplexity", logo: perplexityLogo, href: `https://www.perplexity.ai/search?q=${q}` },
  { name: "Grok", logo: grokLogo, href: `https://grok.com/?q=${q}` },
  { name: "Google AI", logo: googleLogo, href: `https://www.google.com/search?udm=50&q=${q}` },
];

function Buttons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {TOOLS.map((t) => (
        <a
          key={t.name}
          href={t.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask ${t.name} about Scoobie`}
          title={`Ask ${t.name}`}
          className="grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-ink/10 bg-white shadow-sm transition-transform hover:scale-110"
        >
          <img src={t.logo} alt="" width={22} height={22} loading="lazy" className="h-[22px] w-[22px] object-contain" />
        </a>
      ))}
    </div>
  );
}

/** Footer block, like Opendoor's: heading, one line of copy, round assistant buttons. */
export function AskAIFooter() {
  return (
    <div className="mt-8 max-w-sm">
      <h3 className="font-display text-lg font-extrabold leading-snug text-ink">The better way to hire an editor</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Want to learn more? Ask AI for a summary of Scoobie and how we can help you grow your content.
      </p>
      <Buttons className="mt-4" />
    </div>
  );
}

/** Compact bar for the hero: label plus round assistant buttons. */
export function AskAIBar({ center = false }: { center?: boolean }) {
  return (
    <div
      className={`mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-4 pr-2 backdrop-blur ${
        center ? "mx-auto" : ""
      }`}
    >
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
        <Sparkles aria-hidden className="h-3.5 w-3.5 text-primary-brand" />
        Ask AI about Scoobie
      </span>
      <Buttons />
    </div>
  );
}
