import type { Metadata } from "next";
import { PocketDemo } from "@/components/pocket-demo";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { pocket } from "@/lib/pocket-catalog";

const preview = getComponentMetadata(pocket);
const url = absoluteUrl(getPreviewPath(pocket.name));
const title = "Pocket portfolio preview";

export const metadata: Metadata = {
  ...preview, title,
  alternates: { canonical: url },
  openGraph: { ...preview.openGraph, title, url },
  twitter: { ...preview.twitter, title },
};

export default function PocketPreview() {
  return <PocketDemo />;
}
