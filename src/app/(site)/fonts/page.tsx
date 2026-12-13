import { CatalogIndex } from "@/components/catalog-index";
import { StructuredData } from "@/components/structured-data";
import { getCollectionStructuredData, getSiteMetadata } from "@/lib/seo";

export const metadata = getSiteMetadata("fonts");

export default function FontsPage() {
  return <>
    <StructuredData data={getCollectionStructuredData("fonts")} />
    <CatalogIndex collection="fonts" />
  </>;
}
