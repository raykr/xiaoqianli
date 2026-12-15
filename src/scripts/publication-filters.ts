const controls = document.querySelector<HTMLElement>("[data-filters]")!;
const query = document.querySelector<HTMLInputElement>("#query")!;
const year = document.querySelector<HTMLSelectElement>("#year")!;
const tabs = [...controls.querySelectorAll<HTMLButtonElement>("[data-filter]")];
const filterRow = controls.querySelector<HTMLElement>(".type-tabs")!;
const stickyHeader = document.querySelector<HTMLElement>(".folio-bar");
const topics = [...document.querySelectorAll<HTMLButtonElement>("button[data-topic]")];
const keywordBanner = controls.querySelector<HTMLElement>("[data-keyword-banner]");
const keywordLabel = keywordBanner?.querySelector<HTMLElement>("[data-keyword-label]");
const keywordCount = keywordBanner?.querySelector<HTMLElement>("[data-keyword-count]");
const groups = [...document.querySelectorAll<HTMLElement>("[data-year]")];
const featuredOrder = controls.dataset.featuredOrder?.split(" ") ?? [];
const orderedLists = groups.flatMap(group => {
  const list = group.querySelector<HTMLElement>(".publ-list")!;
  const chronological = [...list.querySelectorAll<HTMLElement>("[data-work]")];
  const featured = chronological.filter(work => work.hasAttribute("data-featured"));
  if (featured.length < 2) return [];
  featured.sort((a, b) => featuredOrder.indexOf(a.id) - featuredOrder.indexOf(b.id));
  return [{ list, chronological, featured }];
});
const result = document.querySelector<HTMLElement>("#results")!;
const empty = document.querySelector<HTMLElement>("#empty")!;
const zh = document.documentElement.lang.startsWith("zh");
let activeFilter = controls.dataset.defaultFilter || "All";
let activeTopic = "";

function scrollToFilters() {
  const top = window.scrollY + filterRow.getBoundingClientRect().top;
  window.scrollTo({ top: top - (stickyHeader?.getBoundingClientRect().height ?? 0) - 8 });
}

function filter() {
  for (const { list, chronological, featured } of orderedLists) {
    const order = activeFilter === "featured" ? featured : chronological;
    if (order.some((work, index) => list.children[index] !== work)) list.prepend(...order);
  }
  const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const group of groups) {
    let inYear = 0;
    for (const work of group.querySelectorAll<HTMLElement>("[data-work]")) {
      const match = (!year.value || group.dataset.year === year.value)
        && (activeFilter === "All" || work.dataset.type === activeFilter || work.dataset.areas?.split(" ").includes(activeFilter)
          || (activeFilter === "featured" && work.hasAttribute("data-featured"))
          || (activeFilter === "first-or-corresponding" && work.hasAttribute("data-first-or-corresponding")))
        && (!activeTopic || work.dataset.topics?.split("|").includes(activeTopic))
        && words.every((word) => work.dataset.text!.includes(word));
      work.hidden = !match;
      if (match) inYear++;
    }
    group.hidden = inYear === 0;
    count += inYear;
  }
  for (const tab of tabs) tab.setAttribute("aria-pressed", String(!activeTopic && tab.dataset.filter === activeFilter));
  for (const button of topics) button.setAttribute("aria-pressed", String(button.dataset.topic === activeTopic));
  if (keywordBanner && keywordLabel && keywordCount) {
    keywordLabel.textContent = activeTopic;
    keywordCount.textContent = zh ? ` · ${count} 篇` : ` · ${count} ${count === 1 ? "work" : "works"}`;
    keywordBanner.hidden = !activeTopic;
  }
  result.textContent = !activeTopic && (words.length || year.value || activeFilter !== "All")
    ? (zh ? `找到 ${count} 项成果` : `${count} matching ${count === 1 ? "work" : "works"}`) : "";
  empty.hidden = count > 0;
}

query.addEventListener("input", filter);
year.addEventListener("change", filter);
for (const tab of tabs) tab.addEventListener("click", () => {
  activeFilter = tab.dataset.filter!;
  activeTopic = "";
  filter();
});
for (const button of topics) button.addEventListener("click", () => {
  activeTopic = button.dataset.topic!;
  activeFilter = "All";
  filter();
  if (controls.contains(button)) scrollToFilters();
  else keywordBanner?.scrollIntoView({ block: "nearest" });
});
keywordBanner?.querySelector("[data-clear-keyword]")?.addEventListener("click", () => {
  activeTopic = "";
  filter();
  controls.querySelector<HTMLButtonElement>('[data-filter="All"]')?.focus({ preventScroll: true });
});
document.querySelector("#reset")!.addEventListener("click", () => {
  query.value = ""; year.value = ""; activeFilter = "All"; activeTopic = ""; filter(); query.focus();
});
function followPublicationLink() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  const isAreaTab = controls.contains(target) && target.hasAttribute("data-filter");
  if (!isAreaTab && !(target.matches("[data-work]") && target.hidden)) return;
  activeFilter = isAreaTab ? target.dataset.filter! : "All";
  activeTopic = ""; query.value = ""; year.value = ""; filter();
  if (isAreaTab) {
    target.focus({ preventScroll: true });
    scrollToFilters();
  } else target.scrollIntoView();
}
controls.hidden = false;
filter();
if (controls.dataset.defaultFilter) {
  for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-area-link]")) {
    link.hash = `area-${link.dataset.areaLink}`;
    link.addEventListener("click", event => {
      if (link.hash !== location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      followPublicationLink();
    });
  }
  followPublicationLink();
  window.addEventListener("hashchange", followPublicationLink);
}
