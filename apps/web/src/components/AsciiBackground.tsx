import type { AsciiBackgroundId } from "@/lib/ascii-backgrounds";
import styles from "./ascii-background.module.css";

type Props = {
  id: AsciiBackgroundId;
  art: string;
  opacity?: number;
  className?: string;
};

export function AsciiBackground({ id, art, opacity, className }: Props) {
  if (!art) return null;

  return (
    <pre
      className={`${styles.root} ${styles[id]} ${className ?? ""}`.trim()}
      style={opacity !== undefined ? { opacity } : undefined}
      aria-hidden="true"
    >
      {art}
    </pre>
  );
}
