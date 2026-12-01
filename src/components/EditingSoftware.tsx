import capcut from "@/assets/software/capcut-original.jpg.asset.json";
import premierePro from "@/assets/software/premiere-pro-original.svg.asset.json";
import afterEffects from "@/assets/software/after-effects-original.svg.asset.json";
import claude from "@/assets/software/claude-original.svg.asset.json";
import instagramEdits from "@/assets/software/instagram-edits-original.jpg.asset.json";
import davinciResolve from "@/assets/software/davinci-resolve-original.jpg.asset.json";
import finalCutPro from "@/assets/software/final-cut-pro-original.jpg.asset.json";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

const software = [
  { name: "CapCut", asset: capcut },
  { name: "Adobe Premiere Pro", asset: premierePro },
  { name: "Adobe After Effects", asset: afterEffects },
  { name: "DaVinci Resolve", asset: davinciResolve },
  { name: "Final Cut Pro", asset: finalCutPro },
  { name: "Instagram Edits", asset: instagramEdits },
  { name: "Claude", asset: claude },
];

export function EditingSoftware() {
  return (
    <div className="mt-auto pt-8" data-editing-software>
      <div className="border-t border-foreground/10 pt-5">
        <p className="text-xs font-semibold text-hero-muted">Editor’s toolkit</p>
        <TooltipProvider delayDuration={150}>
          <ul aria-label="Editing software" className="mt-4 grid w-fit grid-cols-4 items-center gap-4 lg:grid-cols-7">
            {software.map(({ name, asset }) => (
              <li key={name} className="flex h-9 w-9 items-center justify-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="inline-flex h-9 w-9 items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <img src={asset.url} alt={name} width={32} height={32} className="h-8 w-8 object-contain" loading="lazy" />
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