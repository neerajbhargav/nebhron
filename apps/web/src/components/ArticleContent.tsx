import { PromptBlock } from "@/components/PromptBlock";
import type { ContentSegment } from "@/lib/markdown";
import styles from "./article-content.module.css";

export function ArticleContent({ segments }: { segments: ContentSegment[] }) {
  return (
    <div className={styles.content}>
      {segments.map((segment, i) =>
        segment.type === "prompt" ? (
          <PromptBlock key={`prompt-${i}`} text={segment.content} />
        ) : (
          <div
            key={`html-${i}`}
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: segment.content }}
          />
        ),
      )}
    </div>
  );
}
