import { CatalogIndex } from "@/components/catalog-index";
import { StructuredData } from "@/components/structured-data";
import { getCollectionStructuredData, getSiteMetadata } from "@/lib/seo";

export const metadata = getSiteMetadata("motion");

export default function MotionPage() {
  return <>
    <StructuredData data={getCollectionStructuredData("motion")} />
    <CatalogIndex collection="motion" />
  </>;
}
