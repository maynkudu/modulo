import { CloudcoilDemo } from "@/components/cloudcoil-demo";
import type { Metadata } from "next";
import { getPreviewPath } from "@/lib/catalog";
import { cloudcoil } from "@/lib/page-catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const pageMetadata = getComponentMetadata(cloudcoil);
export const metadata: Metadata = {
  ...pageMetadata,
  title: "Cloudcoil preview",
  alternates: { canonical: absoluteUrl(getPreviewPath(cloudcoil.name)) },
  openGraph: {
    ...pageMetadata.openGraph,
    title: "Cloudcoil | Modulo",
    url: absoluteUrl(getPreviewPath(cloudcoil.name)),
  },
  twitter: { ...pageMetadata.twitter, title: "Cloudcoil | Modulo" },
};

export default function CloudcoilPreview() {
  return (
    <main>
      <CloudcoilDemo />
    </main>
  );
}
