import type { CollectionEntry } from "astro:content";
import { SITE } from "../config/site";

type Publication = CollectionEntry<"publications">;

export function isFirstOrCorresponding(data: Publication["data"]) {
  return data.isCorrespondingAuthor === true || data.authors.split(",", 1)[0].trim() === SITE.author;
}

export function references(data: Publication["data"]) {
  const names = data.authors.split(/,\s*/);
  const fullNames = new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(names);
  const firstSurname = names[0].split(/\s+/).at(-1);
  const shortNames = names.length > 1 ? `${firstSurname} et al.` : names[0];
  const arxiv = data.externalUrl?.match(/^https?:\/\/arxiv\.org\/abs\/([^?#/]+)/);
  let source = data.venue;
  if (data.type === "Conference") source = `in ${data.booktitle ?? data.venue}`;
  if (arxiv) source = `arXiv:${arxiv[1]}`;

  const year = data.citationYear ?? data.year;
  const short = `${shortNames}, “${data.title},” ${data.venue}, ${year}.`;
  const details = [source];
  if (data.volume) details.push(`vol. ${data.volume}`);
  if (data.number) details.push(`no. ${data.number}`);
  if (data.pages) details.push(`${/[-–]/.test(data.pages) ? "pp." : "p."} ${data.pages.replace(/-+/g, "–")}`);
  details.push(String(year));
  if (data.status === "Accepted") details.push("accepted for publication");
  if (data.articleNumber) details.push(`Art. no. ${data.articleNumber}`);
  if (data.doi) details.push(`doi: ${data.doi}`);
  const rest = `“${data.title},” ${details.join(", ")}.`;
  return { full: `${fullNames}, ${rest}`, short, shortNames };
}

export function newestFirst(a: Publication, b: Publication) {
  return b.data.year - a.data.year || b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id);
}

function bibText(value: string) {
  return value.replace(/[&%#_$]/g, (character) => `\\${character}`);
}

export function bibtex({ id, data }: Publication) {
  const kind = { Journal: "article", Conference: "inproceedings", Report: "misc", Preprint: "misc" }[data.type];
  const fields: Record<string, string> = {
    title: `{${bibText(data.title)}}`,
    author: data.authors.split(/,\s*/).map(bibText).join(" and "),
    year: String(data.citationYear ?? data.year),
  };
  if (data.type === "Journal") fields.journal = bibText(data.venue);
  else if (data.type === "Conference") fields.booktitle = bibText(data.booktitle ?? data.venue);
  else fields.howpublished = bibText(data.venue);
  if (data.volume) fields.volume = data.volume;
  if (data.number) fields.number = data.number;
  if (data.pages) fields.pages = data.pages.replace(/(\d)[–-](\d)/g, "$1--$2");
  if (data.articleNumber) fields.eid = data.articleNumber;
  if (data.doi) fields.doi = data.doi;
  if (data.status) fields.note = data.status;
  const arxiv = (data.preprintUrl ?? data.externalUrl)?.match(/arxiv\.org\/abs\/([\d.]+)(?:v\d+)?$/);
  if (arxiv) {
    fields.eprint = arxiv[1];
    fields.archivePrefix = "arXiv";
  }
  if (data.externalUrl) fields.url = data.externalUrl;
  const lines = Object.entries(fields).map(([key, value]) => `  ${key} = {${value}}`);
  return `@${kind}{${id},\n${lines.join(",\n")}\n}\n`;
}
