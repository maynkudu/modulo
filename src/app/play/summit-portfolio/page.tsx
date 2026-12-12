import type { Metadata } from "next";
import { SummitPortfolioDemo } from "@/components/summit-portfolio-demo";
import { summitPortfolio } from "@/lib/reference-modules-catalog";
import { getPreviewPath } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const previewMetadata = getComponentMetadata(summitPortfolio);
export const metadata: Metadata = {
  ...previewMetadata,
  title: "Summit portfolio preview",
  alternates: { canonical: absoluteUrl(getPreviewPath(summitPortfolio.name)) },
  openGraph: { ...previewMetadata.openGraph, title: "Summit portfolio | Modulo", url: absoluteUrl(getPreviewPath(summitPortfolio.name)) },
  twitter: { ...previewMetadata.twitter, title: "Summit portfolio | Modulo" },
};

export default function SummitPortfolioPreview() {
  return <main><SummitPortfolioDemo full /></main>;
}
