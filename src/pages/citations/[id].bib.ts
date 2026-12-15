import { getCollection, type CollectionEntry } from "astro:content";
import { bibtex } from "../../lib/publications";

export async function getStaticPaths() {
  return (await getCollection("publications")).map((entry) => ({
    params: { id: entry.id }, props: { entry },
  }));
}

export function GET({ props }: { props: { entry: CollectionEntry<"publications"> } }) {
  return new Response(bibtex(props.entry), {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
}
