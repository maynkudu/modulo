import { ProvingGround } from "./proving-ground/ProvingGround";
import { renderCatalogItems, type CatalogItem } from "@/lib/catalog";

const cars = renderCatalogItems.flatMap((item: CatalogItem) => item.drivable ? [{
  id: item.component.name, title: item.component.title ?? item.component.name, ...item.drivable,
}] : []).sort((a,b)=>a.title.localeCompare(b.title));

export function ProvingGroundDemo() {return <ProvingGround cars={cars} assetBase="/artwork/proving-ground-world" />;}
