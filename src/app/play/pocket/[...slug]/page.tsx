import { notFound } from "next/navigation";
import { PocketDemo } from "@/components/pocket-demo";
import { pages } from "@/registry/pocket/work";

export function generateStaticParams() {
  return pages.filter(page => page.path).map(page => ({ slug: page.path.split("/") }));
}

export default async function Detail({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = (await params).slug.join("/");
  if (!pages.some(page => page.path === path)) notFound();
  return <PocketDemo path={path} />;
}
