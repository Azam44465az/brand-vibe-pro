import capcut from "@/assets/software/capcut.png.asset.json";
import premierePro from "@/assets/software/premiere-pro.svg.asset.json";
import afterEffects from "@/assets/software/after-effects.svg.asset.json";
import claude from "@/assets/software/claude.svg.asset.json";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

const software = [
  { name: "CapCut", asset: capcut },
  { name: "Adobe Premiere Pro", asset: premierePro },
  { name: "Adobe After Effects", asset: afterEffects },
  { name: "Claude", asset: claude },
];

export function EditingSoftware() {
  return (
    <div className="mt-auto pt-8" data-editing-software>
      <div className="border-t border-foreground/10 pt-5">
        <p className="text-xs font-semibold text-hero-muted">Editor’s toolkit</p>
        <TooltipProvider delayDuration={150}>
          <ul aria-label="Editing software" className="mt-4 flex items-center gap-6">
            {software.map(({ name, asset }) => (
              <li key={name} className="flex h-8 w-8 items-center justify-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="inline-flex h-8 w-8 items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <img src={asset.url} alt={name} width={28} height={28} className="h-7 w-7 object-contain" loading="lazy" />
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