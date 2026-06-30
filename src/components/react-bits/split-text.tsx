"use client";

import {
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type Ref,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words";
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  textAlign?: CSSProperties["textAlign"];
  onLetterAnimationComplete?: () => void;
};

export function SplitText({
  tag = "p",
  text,
  className,
  delay = 38,
  duration = 0.75,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40, filter: "blur(14px)" },
  to = { opacity: 1, y: 0, filter: "blur(0px)" },
  threshold = 0.18,
  rootMargin = "-80px",
  textAlign = "center",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const completeRef = useRef(onLetterAnimationComplete);
  const parts = useMemo(() => {
    if (splitType === "words") {
      return text.split(/(\s+)/).map((part, index) => ({
        key: `${part}-${index}`,
        value: part,
        spacer: /^\s+$/.test(part),
      }));
    }

    return Array.from(text).map((part, index) => ({
      key: `${part}-${index}`,
      value: part,
      spacer: part === " ",
    }));
  }, [splitType, text]);

  useEffect(() => {
    completeRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const targets = Array.from(element.querySelectorAll("[data-split-part]"));

    gsap.set(targets, from);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        gsap.to(targets, {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
          force3D: true,
          onComplete: () => completeRef.current?.(),
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      gsap.killTweensOf(targets);
    };
  }, [delay, duration, ease, from, rootMargin, threshold, to]);

  const content = parts.map((part) =>
    part.spacer ? (
      splitType === "words" ? (
        part.value
      ) : (
        "\u00A0"
      )
    ) : (
      <span className="split-part" data-split-part key={part.key}>
        {part.value}
      </span>
    ),
  );
  const props = {
    className: cn("split-parent", className),
    style: {
      textAlign,
      overflow: "hidden",
      display: "inline-block",
      whiteSpace: "normal",
      wordWrap: "break-word",
    } satisfies CSSProperties,
  };
  const elementRef = ref as Ref<HTMLElement>;

  switch (tag) {
    case "h1":
      return <h1 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h1>;
    case "h2":
      return <h2 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h2>;
    case "h3":
      return <h3 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h3>;
    case "h4":
      return <h4 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h4>;
    case "h5":
      return <h5 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h5>;
    case "h6":
      return <h6 {...props} ref={elementRef as Ref<HTMLHeadingElement>}>{content}</h6>;
    case "span":
      return <span {...props} ref={elementRef as Ref<HTMLSpanElement>}>{content as ReactNode}</span>;
    case "p":
    default:
      return <p {...props} ref={elementRef as Ref<HTMLParagraphElement>}>{content}</p>;
  }
}
