import capcut from "@/assets/software/capcut-original.jpg.asset.json";
import premierePro from "@/assets/software/premiere-pro-original.svg.asset.json";
import afterEffects from "@/assets/software/after-effects-original.svg.asset.json";
import claude from "@/assets/software/claude-original.svg.asset.json";
import instagramEdits from "@/assets/software/instagram-edits-original.jpg.asset.json";
import davinciResolve from "@/assets/software/davinci-resolve-original.jpg.asset.json";
import finalCutPro from "@/assets/software/final-cut-pro-original.jpg.asset.json";
import { logoFallbacks } from "@/assets/software/logo-fallbacks";
import { useEffect, useRef } from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

const software = [
  { name: "CapCut", asset: capcut, fallback: logoFallbacks["capcut-original"] },
  { name: "Adobe Premiere Pro", asset: premierePro, fallback: logoFallbacks["premiere-pro-original"] },
  { name: "Adobe After Effects", asset: afterEffects, fallback: logoFallbacks["after-effects-original"] },
  { name: "DaVinci Resolve", asset: davinciResolve, fallback: logoFallbacks["davinci-resolve-original"] },
  { name: "Final Cut Pro", asset: finalCutPro, fallback: logoFallbacks["final-cut-pro-original"] },
  { name: "Instagram Edits", asset: instagramEdits, fallback: logoFallbacks["instagram-edits-original"] },
  { name: "Claude", asset: claude, fallback: logoFallbacks["claude-original"] },
];

function SoftwareLogo({ src, fallback, name }: { src: string; fallback: string; name: string }) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    // A cached 404 can finish before React attaches the error handler.
    if (image?.complete && image.naturalWidth === 0 && image.src !== fallback) {
      image.src = fallback;
    }
  }, [fallback]);

  return <img ref={imageRef} src={src} alt={name} width={32} height={32} className="h-8 w-8 object-contain" loading="lazy" onError={(event) => {
    const image = event.currentTarget;
    if (image.src !== fallback) image.src = fallback;
  }} />;
}

export function EditingSoftware() {
  return (
    <div className="mt-auto pt-8" data-editing-software>
      <div className="border-t border-foreground/10 pt-5">
        <p className="text-xs font-semibold text-hero-muted">Editor’s toolkit</p>
        <TooltipProvider delayDuration={150}>
          <ul aria-label="Editing software" className="mt-4 grid w-fit grid-cols-4 items-center gap-4 lg:grid-cols-7">
            {software.map(({ name, asset, fallback }) => (
              <li key={name} className="flex h-9 w-9 items-center justify-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="inline-flex h-9 w-9 items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <SoftwareLogo src={asset.url} fallback={fallback} name={name} />
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{name}</TooltipContent>
                </Tooltip>
              </li>
            ))}
          </ul>
        </TooltipProvider>
      </div>
    </div>
  );
}