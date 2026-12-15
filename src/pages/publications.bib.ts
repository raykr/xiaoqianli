import { getCollection } from "astro:content";
import { bibtex, newestFirst } from "../lib/publications";

export async function GET() {
  const entries = (await getCollection("publications")).sort(newestFirst);
  return new Response(entries.map(bibtex).join("\n"), {
    headers: { "Content-Type": "application/x-bibtex; charset=utf-8" },
  });
}
