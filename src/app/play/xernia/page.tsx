import type { Metadata } from "next";
import { XerniaDemo } from "@/components/xernia-demo";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { xernia } from "@/lib/store-catalog";

const preview = getComponentMetadata(xernia);
const url = absoluteUrl(getPreviewPath(xernia.name));
const title = "XERNIA store preview";

export const metadata: Metadata = {
  ...preview, title,
  alternates: { canonical: url },
  openGraph: { ...preview.openGraph, title, url },
  twitter: { ...preview.twitter, title },
};

export default function XerniaPreview() {
  return <XerniaDemo />;
}
