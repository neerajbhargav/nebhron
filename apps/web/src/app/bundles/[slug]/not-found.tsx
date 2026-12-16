import Link from "next/link";
import styles from "./bundle.module.css";

export default function BundleNotFound() {
  return (
    <main className={styles.bundle}>
      <div className={styles.notFound}>
        <h1>Bundle not found</h1>
        <p>This bundle doesn&apos;t exist in the catalog yet.</p>
        <Link href="/browse" className={styles.link}>
          Browse catalog →
        </Link>
      </div>
    </main>
  );
}
