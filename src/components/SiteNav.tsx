import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Menu, X } from "lucide-react";
import { ScoobieIcon, ScoobieWordmark } from "./Logo";
import { openProjectModal } from "./ProjectModal";

type RoutePath = "/" | "/instagram" | "/youtube" | "/blog";

/** A link to a section on the current page ("href") or to another page ("to"). */
export type NavItem = { label: string; href: string } | { label: string; to: RoutePath };

export type SiteNavProps = {
  /** Main links, shown next to the logo. */
  links: NavItem[];
  /** Quiet text link on the right, next to the button (optional). */
  secondary?: NavItem & { backArrow?: boolean };
  /** The dark call-to-action button on the right. */
  cta: { label: string; onClick: () => void };
  /** Tailwind class for the logo tile colour, e.g. "bg-primary-brand". */
  logoTileClass?: string;
};

const linkClass =
  "rounded-full px-4 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-ink/5";

function ItemLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) {
  const content = children ?? item.label;
  if ("to" in item) {
    return (
      <Link to={item.to} className={className} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <a href={item.href} className={className} onClick={onClick}>
      {content}
    </a>
  );
}

export function SiteNav({ links, secondary, cta, logoTileClass = "bg-primary-brand" }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="sticky top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main"
        className={`w-full max-w-7xl bg-white text-ink shadow-[0_6px_30px_rgba(20,20,60,0.10)] ${
          menuOpen ? "rounded-[1.75rem]" : "rounded-full"
        }`}
      >
        <div className="flex items-center gap-2 py-2.5 pl-4 pr-2.5 sm:pl-7 sm:pr-3">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 font-brand text-2xl font-extrabold tracking-tight text-primary-brand"
          >
            <span className={`grid h-9 w-9 place-items-center rounded-xl text-white ${logoTileClass}`}>
              <ScoobieIcon className="h-5 w-5" />
            </span>
            <ScoobieWordmark dotColor="var(--ink)" />
          </Link>

          <ul className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map((item) => (
              <li key={item.label}>
                <ItemLink item={item} className={linkClass} />
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            {secondary && (
              <ItemLink
                item={secondary}
                className="hidden items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-ink/5 lg:inline-flex"
              >
                {secondary.backArrow && <ArrowLeft className="h-4 w-4" />}
                {secondary.label}
              </ItemLink>
            )}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openProjectModal();
              }}
              className="hidden h-11 items-center rounded-full border-2 border-ink/20 px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink/5 sm:h-12 sm:px-6 md:inline-flex"
            >
              Start a project
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                cta.onClick();
              }}
              className="h-11 rounded-full bg-ink px-5 text-[15px] font-semibold text-white transition-colors hover:bg-primary-brand-dark sm:h-12 sm:px-7"
            >
              {cta.label}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full bg-ink/5 text-ink hover:bg-ink/10 lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-border px-3 pb-3 pt-2 lg:hidden">
            <ul className="flex flex-col">
              {links.map((item) => (
                <li key={item.label}>
                  <ItemLink
                    item={item}
                    onClick={closeMenu}
                    className="block rounded-2xl px-4 py-3 text-base font-medium text-ink hover:bg-ink/5"
                  />
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    openProjectModal();
                  }}
                  className="block w-full rounded-2xl px-4 py-3 text-left text-base font-medium text-ink hover:bg-ink/5"
                >
                  Start a project
                </button>
              </li>
              {secondary && (
                <li>
                  <ItemLink
                    item={secondary}
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground hover:bg-ink/5"
                  >
                    {secondary.backArrow && <ArrowLeft className="h-4 w-4" />}
                    {secondary.label}
                  </ItemLink>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}
