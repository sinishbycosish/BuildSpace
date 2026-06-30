"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export type MasonryItem = {
  id: string;
  image: string;
  title: string;
  body: string;
  height?: number;
  href?: string;
};

type MasonryProps = {
  items: MasonryItem[];
  className?: string;
};

export function Masonry({ items, className }: MasonryProps) {
  const balancedItems = useMemo(
    () => items.map((item, index) => ({ ...item, height: item.height ?? 260 + (index % 3) * 46 })),
    [items],
  );

  return (
    <div className={cn("masonry-grid", className)}>
      {balancedItems.map((item, index) => {
        const content = (
          <motion.article
            className="masonry-card"
            initial={{ opacity: 0, y: 48, filter: "blur(18px)" }}
            transition={{ delay: index * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          >
            <div className="masonry-image" style={{ height: item.height }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src={item.image} />
            </div>
            <div className="masonry-copy">
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              {item.href ? <ExternalLink className="h-4 w-4 text-white/45" /> : null}
            </div>
          </motion.article>
        );

        return item.href ? (
          <a href={item.href} key={item.id}>
            {content}
          </a>
        ) : (
          <div key={item.id}>{content}</div>
        );
      })}
    </div>
  );
}
