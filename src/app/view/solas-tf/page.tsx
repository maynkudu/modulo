import { SolasTFDemo } from "@/components/solas-tf-demo";
import { solasTF } from "@/lib/font-catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import styles from "@/components/full-view.module.css";

const details = getComponentMetadata(solasTF);
const url = absoluteUrl("/view/solas-tf");
export const metadata = { ...details, alternates: { canonical: url }, openGraph: { ...details.openGraph, url } };

export default function SolasTFPreview() {
  return <main className={`${styles.viewport} ${styles.controlViewport}`}>
    <div className={styles.controls}><SolasTFDemo /></div>
  </main>;
}
