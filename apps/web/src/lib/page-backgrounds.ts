export type PageBackgroundKey =
  | "browse"
  | "bundle"
  | "about"
  | "articles"
  | "article"
  | "updates"
  | "trending"
  | "onboarding"
  | "publish"
  | "dashboard";

export type BackgroundPlacement =
  | "full"
  | "top"
  | "bottom"
  | "top-right"
  | "bottom-left"
  | "center";

export type PageBackgroundConfig = {
  file: string;
  type: "image" | "ascii";
  opacity: number;
  placement: BackgroundPlacement;
  /** Source file in ~/Downloads/backgrounds/ */
  source?: string;
};

/** Route → background mapping. Cap ≤4–6% so art never fights type. */
export const PAGE_BACKGROUNDS: Record<PageBackgroundKey, PageBackgroundConfig> = {
  browse: {
    file: "ribbed-gradient.png",
    type: "image",
    opacity: 0.04,
    placement: "center",
    source: "1605b3d7f0f2beed1433855628737129b15d6e69.png",
  },
  bundle: {
    file: "golden-flow.png",
    type: "image",
    opacity: 0.04,
    placement: "bottom",
    source: "76e0f3aec7102006afd7eeb9bdbd496c186c65d6.png",
  },
  about: {
    file: "mountain-panorama.png",
    type: "image",
    opacity: 0.03,
    placement: "top",
    source: "af403e1517792359bcc77eb6527d35c8b4bc6b5d.png",
  },
  articles: {
    file: "misty-valley.png",
    type: "image",
    opacity: 0.03,
    placement: "top-right",
    source: "5c4e1f52685a6631dca064fb4d02e028ac73c41e.png",
  },
  article: {
    file: "soft-blur-field.png",
    type: "image",
    opacity: 0.03,
    placement: "full",
    source: "20c9c8d85d0fb08af91639613027f632bd56834f.png",
  },
  updates: {
    file: "streaked-sky.png",
    type: "image",
    opacity: 0.03,
    placement: "top",
    source: "7f75dede99f7fa1b03fbe9043f963b0e04ff756d.png",
  },
  trending: {
    file: "prism-lines.png",
    type: "image",
    opacity: 0.04,
    placement: "center",
    source: "3cbfb3f63b9ef9448b453a7913c3b3d0a588a135.png",
  },
  onboarding: {
    file: "train-window.png",
    type: "image",
    opacity: 0.04,
    placement: "bottom",
    source: "075e9300a1d6f78691570fb6f63c8f21480df8a5.png",
  },
  publish: {
    file: "meadow-mountains.png",
    type: "image",
    opacity: 0.04,
    placement: "top",
    source: "9558f5fdba3b2a8a020d01bf9e860f8e7a328c.png",
  },
  dashboard: {
    file: "painterly-dusk.png",
    type: "image",
    opacity: 0.04,
    placement: "top-right",
    source: "4c22aa0201975502e1a9ac5941facf829df04d38.png",
  },
};

export function getPageBackground(key: PageBackgroundKey): PageBackgroundConfig {
  return PAGE_BACKGROUNDS[key];
}
