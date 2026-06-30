"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type CardNavLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

type CardNavItem = {
  label: string;
  bgColor: string;
  textColor: string;
  links: CardNavLink[];
};

type CardNavProps = {
  items: CardNavItem[];
  className?: string;
  ease?: string;
  baseColor?: string;
  menuColor?: string;
  buttonBgColor?: string;
  buttonTextColor?: string;
};

export function CardNav({
  items,
  className,
  ease = "power3.out",
  baseColor = "rgba(8,8,10,.62)",
  menuColor = "#fff",
  buttonBgColor = "var(--accent)",
  buttonTextColor = "#fff",
}: CardNavProps) {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.set(nav, { height: 60, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 36, opacity: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.to(nav, { height: 246, duration: 0.42, ease });
    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.36, ease, stagger: 0.07 }, "-=0.12");
    tlRef.current = tl;

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [ease, items]);

  const toggleMenu = () => {
    const timeline = tlRef.current;
    if (!timeline) return;

    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      timeline.play(0);
    } else {
      setIsHamburgerOpen(false);
      timeline.eventCallback("onReverseComplete", () => setIsExpanded(false));
      timeline.reverse();
    }
  };

  return (
    <div className={cn("card-nav-container", className)}>
      <nav
        className={cn("card-nav", isExpanded && "open")}
        ref={navRef}
        style={{ backgroundColor: baseColor }}
      >
        <div className="card-nav-top">
          <button
            aria-expanded={isExpanded}
            aria-label={isExpanded ? "Close menu" : "Open menu"}
            className={cn("hamburger-menu", isHamburgerOpen && "open")}
            onClick={toggleMenu}
            style={{ color: menuColor }}
            type="button"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>

          <a className="card-nav-logo" href="#top">
            <span>B</span>
            BuildSpace OS
          </a>

          <a
            className="card-nav-cta-button"
            href="#workspace"
            style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
          >
            Enter OS
          </a>
        </div>

        <div aria-hidden={!isExpanded} className="card-nav-content">
          {items.slice(0, 3).map((item, index) => (
            <div
              className="nav-card"
              key={item.label}
              ref={(node) => {
                if (node) cardsRef.current[index] = node;
              }}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <div className="nav-card-label">{item.label}</div>
              <div className="nav-card-links">
                {item.links.map((link) => (
                  <a
                    aria-label={link.ariaLabel}
                    className="nav-card-link"
                    href={link.href}
                    key={link.label}
                    onClick={() => {
                      setIsHamburgerOpen(false);
                      setIsExpanded(false);
                      tlRef.current?.reverse();
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
