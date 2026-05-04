"use client";

import { useEffect, useRef, useState } from "react";
import CloseIcon from "../icons/close-icon";
import MartinMenLogoIcon from "../icons/martin-men-logo-icon";
import MenuIcon from "../icons/menu-icon";

type NavItem = {
  label: string;
  href: string;
};

type NavbarProps = {
  items: readonly NavItem[];
  activeSection: string;
};

function isItemActive(href: string, activeSection: string) {
  return href.slice(1) === activeSection;
}

export default function Navbar({ items, activeSection }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const isMobileMenuSectionActive = items.some((item) =>
    isItemActive(item.href, activeSection),
  );
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current;
      const activeHref =
        items.find((item) => isItemActive(item.href, activeSection))?.href ?? null;
      const activeLink = activeHref ? itemRefs.current[activeHref] : undefined;

      if (!nav || !activeLink) {
        setIndicatorStyle((current) => ({ ...current, opacity: 0 }));
        return;
      }

      setIndicatorStyle({
        left: activeLink.offsetLeft,
        width: activeLink.offsetWidth,
        opacity: 1,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection, items]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = documentElement.style.overflow;

    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 bottom-0 z-50 border-t border-deep-electric-blue-100 bg-background/75 backdrop-blur lg:sticky lg:top-0 lg:bottom-auto lg:border-t-0 lg:border-b">
        <div className="flex h-15 items-center justify-between px-6">
        <a
          href="#top"
          className={`group flex h-full w-17.5 items-center justify-center px-2 text-white transition-[color,transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-deep-electric-blue-100/20 hover:text-bright-cyan-glow-100 hover:shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)] active:translate-y-0.5 ${
            activeSection === "top"
              ? "bg-deep-electric-blue-100/15 text-bright-cyan-glow-100 shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)]"
              : ""
          }`}
          aria-label="Go to top"
          aria-current={activeSection === "top" ? "page" : undefined}
        >
          <MartinMenLogoIcon
            className="h-7.5 w-7.5 transition-transform duration-150 ease-out group-hover:-translate-y-px group-active:translate-y-0.5"
          />
        </a>

        <div ref={navRef} className="relative hidden h-full flex-1 items-center lg:flex">
          <nav className="ml-auto flex h-full items-stretch gap-4 xl:gap-7">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                ref={(element) => {
                  itemRefs.current[item.href] = element;
                }}
                className={`relative flex h-full items-center px-4 font-space-mono text-body-16 transition-[color,transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-deep-electric-blue-100/20 hover:text-bright-cyan-glow-100 hover:shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)] active:translate-y-0.5 ${
                  isItemActive(item.href, activeSection)
                    ? "bg-deep-electric-blue-100/15 text-bright-cyan-glow-100 shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)]"
                    : "text-white"
                }`}
                aria-current={
                  isItemActive(item.href, activeSection) ? "page" : undefined
                }
              >
                <span
                  className={
                    isItemActive(item.href, activeSection) ? "nav-item-glitch" : undefined
                  }
                  data-text={item.label}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-0.75 bg-bright-cyan-glow-100 transition-[left,width,opacity] duration-200 ease-out"
            style={{
              left: `${indicatorStyle.left}px`,
              width: `${indicatorStyle.width}px`,
              opacity: indicatorStyle.opacity,
            }}
          />
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`inline-flex items-center justify-center p-1 text-white transition-[color,transform] duration-150 ease-out hover:-translate-y-px hover:text-bright-cyan-glow-100 active:translate-y-0.5 focus-visible:outline-none focus-visible:text-bright-cyan-glow-100 lg:hidden ${
            isMobileMenuSectionActive || isMenuOpen
              ? "text-bright-cyan-glow-100"
              : ""
          }`}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <CloseIcon className="size-6" />
          ) : (
            <MenuIcon className="size-6" />
          )}
        </button>
      </div>
      </header>

      {isMenuOpen ? (
        <nav className="fixed inset-0 z-40 flex flex-col justify-end bg-background pb-19 pt-8 shadow-[0_18px_40px_color-mix(in_srgb,var(--color-background)_60%,transparent)] lg:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`flex w-full items-center px-4 py-6 font-space-mono text-body-16 transition-[color,transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-deep-electric-blue-100/45 hover:text-bright-cyan-glow-100 hover:shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)] active:translate-y-0.5 ${
                  isItemActive(item.href, activeSection)
                    ? "bg-deep-electric-blue-100/35 text-bright-cyan-glow-100 shadow-[inset_0_-3px_0_0_var(--color-bright-cyan-glow-100),inset_-3px_0_0_0_var(--color-muted-violet-blue-100),inset_3px_0_0_0_var(--color-black-100)]"
                    : "text-white"
                }`}
                aria-current={
                  isItemActive(item.href, activeSection) ? "page" : undefined
                }
              >
                <span
                  className={
                    isItemActive(item.href, activeSection) ? "nav-item-glitch" : undefined
                  }
                  data-text={item.label}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </>
  );
}
