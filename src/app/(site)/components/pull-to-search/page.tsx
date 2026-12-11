import { ComponentDetail } from "@/components/component-detail";
import { PullToSearchDemo } from "@/components/reference-component-demos";
import { pullToSearch } from "@/lib/catalog";
import { getComponentMetadata } from "@/lib/seo";

export const metadata = getComponentMetadata(pullToSearch);

export default function Page() {
  return <ComponentDetail item={pullToSearch} layout="self-contained" fullHref="/view/pull-to-search"
    idea={<p>Pulling down stretches the search surface while moving the content below it. The expanded field filters the local catalog.</p>}
    interaction={<p>Pull down from the top of the list or select the search field. Use arrow keys to choose a result, Enter to select and Escape to close. An unmatched query shows an empty state.</p>}
  ><PullToSearchDemo /></ComponentDetail>;
}
