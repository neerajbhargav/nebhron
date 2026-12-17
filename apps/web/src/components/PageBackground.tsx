"use client";

import {
  getPageBackground,
  type PageBackgroundKey,
} from "@/lib/page-backgrounds";
import styles from "./page-background.module.css";

type Props = {
  page: PageBackgroundKey;
  className?: string;
};

/** Decorative page backdrop · images from public/backgrounds/ at low opacity */
export function PageBackground({ page }: Pick<Props, "page">) {
  const config = getPageBackground(page);
  if (!config || config.type !== "image") return null;

  return (
    <div
      className={`${styles.root} ${styles[config.placement]}`}
      style={{ opacity: config.opacity }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/backgrounds/${config.file}`}
        alt=""
        className={styles.image}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

/** Wrapper for pages with a background layer · keeps content above art */
export function PageWithBackground({
  page,
  children,
  className,
}: Props & { children: React.ReactNode }) {
  return (
    <div className={`${styles.wrap} ${className ?? ""}`.trim()}>
      <PageBackground page={page} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
