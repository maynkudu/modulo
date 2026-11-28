import Link from "next/link";
import { getPreviewPath } from "@/lib/catalog";
import styles from "@/app/(site)/page.module.css";

export function ComponentHeadingActions({ name }: { name: string }) {
  return <div className={styles.headingActions}>
    <Link className={styles.sourceLink} href={getPreviewPath(name)} target="_blank" rel="noopener" aria-label="View full, opens in a new tab">View full</Link>
  </div>;
}
