const phases = [
  {
    slug: "thermal",
    label: "Thermal behaviour",
    question: "How does the solder behave during reflow?",
    description: "I use differential scanning calorimetry to characterise melting and solidification, and examine how the reflow profile affects the resulting joint.",
    method: "Differential scanning calorimetry · Reflow studies",
    readouts: ["Eutectic tin–indium solder on copper", "Reflow temperature profile", "Melting and solidification behaviour"]
  },
  {
    slug: "interface",
    label: "Interface & aging",
    question: "What changes at the copper interface over time?",
    description: "I look at how intermetallic compounds grow and how Kirkendall voids evolve during thermal aging. Microscopy, elemental mapping and diffraction help identify changes in the interface.",
    method: "FE-SEM · EDX · X-ray diffraction",
    figure: true
  },
  {
    slug: "mechanical",
    label: "Mechanical tests",
    question: "How well does the joint withstand loading?",
    description: "I use single-lap shear testing to assess joint strength, alongside microhardness and nanoindentation measurements to examine local mechanical behaviour.",
    method: "Lap shear · Vickers microhardness · Nanoindentation",
    readouts: ["Prepared lap joints and polished cross-sections", "Shear loading and indentation", "Joint strength and local hardness"]
  },
  {
    slug: "modelling",
    label: "Predictive modelling",
    question: "Which processing conditions balance multiple objectives?",
    description: "I’m developing models that connect processing variables with measured thermal, metallurgical and mechanical responses. The aim is to identify a practical processing window for reliable joints.",
    method: "Response surface methodology · Symbolic regression",
    readouts: ["Measured joint responses", "Candidate processing conditions", "Trade-offs between processing and joint performance"]
  }
];

const publications = [
  {lead: "Azam, H.", year: 2026, area: "materials", kind: "First author", title: "Thermal, wetting, and microstructural properties of the tin–bismuth (Sn–58Bi) solder joint at different reflow temperatures", venue: "Journal of Materials Science: Materials in Electronics", doi: "10.1007/s10854-026-18461-9"},
  {lead: "Sohail, M.", year: 2026, area: "flow", kind: "Proceedings chapter", title: "Numerical Investigation of Pressure Drop in Two-Phase Flow Return Bend for Slug Flow Regime", venue: "Proceedings of the International Conference on E-Mobility, Volume 1", doi: "10.1007/978-981-95-6678-5_3"},
  {lead: "Sohail, M.", year: 2026, area: "flow", kind: "Co-author", title: "Numerical Investigation of Two-Phase Flow-Induced Forces in a U-Bend Pipe: A Third-Order Response Surface of Flow Regime Dependence", venue: "Arabian Journal for Science and Engineering", doi: "10.1007/s13369-025-10522-1"},
  {lead: "Azam, H.", year: 2025, area: "flow", kind: "First author", title: "Passive flow regime identification based on synchrosqueezing wavelet transform and deep learning", venue: "Experimental and Computational Multiphase Flow", doi: "10.1007/s42757-024-0214-1"},
  {lead: "Khan, U.", year: 2025, area: "flow", kind: "Co-author", title: "Real-time automatic flow regime classification and mapping for vertical pipes using dynamic pressure signals", venue: "International Journal of Multiphase Flow", doi: "10.1016/j.ijmultiphaseflow.2025.105252"},
  {lead: "Sohail, M.", year: 2024, area: "flow", kind: "Co-author", title: "Regression-based prediction of flow-induced dominant vibrational frequencies in two-phase flow regimes", venue: "Ocean Engineering", doi: "10.1016/j.oceaneng.2024.118178"},
  {lead: "Azam, H.", year: 2024, area: "flow", kind: "First author", title: "Effect of Orientation on Two-phase Slug Flow Induced Vibrations", venue: "Journal of Advanced Research in Fluid Mechanics and Thermal Sciences", doi: "10.37934/arfmts.116.2.112"},
  {lead: "Sohail, M.", year: 2024, area: "flow", kind: "Co-author", title: "Two-phase Upward Flow-Induced Vibrations in U-bend under Different Orientations", venue: "Journal of Advanced Research in Fluid Mechanics and Thermal Sciences", doi: "10.37934/arfmts.114.1.112"}
];

const find = id => document.getElementById(id);

const labTabs = Array.from(document.querySelectorAll('[role="tab"]'));
const labReadouts = find("lab-notes").querySelectorAll("dd");
const shareTopic = find("share-topic");
let phaseIndex = 0;

function selectPhase(index, moveFocus = false) {
  phaseIndex = index;
  const tab = labTabs[index];
  const phase = phases[index];
  labTabs.forEach((item, current) => {
    item.setAttribute("aria-selected", String(index === current));
    item.tabIndex = index === current ? 0 : -1;
  });
  find("lab-panel").setAttribute("aria-labelledby", tab.id);
  find("lab-label").textContent = phase.label;
  find("lab-question").textContent = phase.question;
  find("lab-description").textContent = phase.description;
  find("lab-method").textContent = phase.method;
  find("lab-figure").hidden = !phase.figure;
  find("lab-notes").hidden = Boolean(phase.figure);
  phase.readouts?.forEach((value, position) => { labReadouts[position].textContent = value; });
  if (moveFocus) tab.focus();
}

labTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectPhase(index));
  tab.addEventListener("keydown", event => {
    const targets = {
      ArrowLeft: (index + labTabs.length - 1) % labTabs.length,
      ArrowRight: (index + 1) % labTabs.length,
      Home: 0,
      End: labTabs.length - 1
    };
    if (targets[event.key] === undefined) return;
    event.preventDefault();
    selectPhase(targets[event.key], true);
  });
});
const requestedTopic = new URLSearchParams(location.search).get("phd");
selectPhase(Math.max(0, phases.findIndex(phase => phase.slug === requestedTopic)));
shareTopic.hidden = false;
shareTopic.addEventListener("click", () => {
  const url = pageLink("research");
  url.searchParams.set("phd", phases[phaseIndex].slug);
  copyText(url.href, "PhD topic link copied.", "Copy this PhD topic link");
});

function setFilter(group, selection) {
  const buttons = find(group).querySelectorAll("button");
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === selection)));
}

const projectCards = Array.from(document.querySelectorAll(".project"));
function filterProjects(selection) {
  setFilter("project-filters", selection);
  projectCards.forEach(card => { card.hidden = selection !== "all" && selection !== card.dataset.topic; });
  const visible = projectCards.filter(card => !card.hidden).length;
  find("project-status").textContent = `${visible} ${visible === 1 ? "project" : "projects"} shown.`;
}

projectCards.forEach(card => {
  const share = document.createElement("button");
  share.type = "button";
  share.className = "button outline compact project-share";
  share.textContent = "Copy project link";
  share.setAttribute("aria-label", `Copy project link for ${card.querySelector("h3").textContent}`);
  share.addEventListener("click", () => {
    copyText(pageLink(card.id).href, "Project link copied.", "Copy this project link");
  });
  card.querySelector("details").append(share);
});

function openLinkedProject() {
  const card = projectCards.find(project => `#${project.id}` === location.hash);
  if (!card) return;
  filterProjects("all");
  card.querySelector("details").open = true;
  requestAnimationFrame(() => card.scrollIntoView({block: "start"}));
}
window.addEventListener("hashchange", openLinkedProject);
openLinkedProject();

find("project-filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (button) filterProjects(button.dataset.filter);
});

let publicationArea = "all";
const paperSearch = find("paper-search");
const paperList = find("publication-list");
const paperYear = find("paper-year");
const distinctYears = new Set(publications.map(paper => paper.year));
distinctYears.forEach(year => paperYear.add(new Option(String(year), String(year))));
const paperRows = publications.map((paper, index) => {
  const preview = researchPreviews[paper.doi];
  const row = document.createElement("article");
  row.className = "paper";
  const year = document.createElement("span");
  year.className = "year";
  year.textContent = paper.year;
  const copy = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = paper.title;
  const authors = document.createElement("p");
  authors.className = "paper-authors";
  authors.textContent = preview.authors;
  const venue = document.createElement("p");
  venue.textContent = `${paper.venue} · ${paper.kind}`;
  const doi = document.createElement("a");
  doi.className = "button outline";
  doi.textContent = "View paper";
  doi.href = `https://doi.org/${paper.doi}`;
  doi.setAttribute("aria-label", `View paper: ${paper.title}`);
  const actions = document.createElement("div");
  actions.className = "paper-actions";
  const citation = document.createElement("button");
  citation.className = "button outline compact";
  citation.type = "button";
  citation.textContent = "Copy citation";
  citation.setAttribute("aria-label", `Copy citation for ${paper.title}`);
  citation.addEventListener("click", () => {
    copyText(`${paper.lead} et al. (${paper.year}). ${paper.title}. ${paper.venue}. ${doi.href}`, "Short citation copied.", "Copy this short citation");
  });
  actions.append(doi, citation);
  copy.className = "paper-copy";
  copy.append(title, authors, venue);
  row.append(year, copy, actions, renderResearchPreview(preview, {featured: index === 0}));
  paperList.append(row);
  return row;
});

const normalise = value => value.toLowerCase().replace(/[–—]/g, "-").trim();
function filterPublications() {
  const terms = normalise(paperSearch.value).split(/\s+/);
  let count = 0;
  publications.forEach((paper, index) => {
    const searchable = normalise(`${paper.title} ${paper.venue} ${paper.year} ${paper.doi} ${paper.kind} ${researchPreviews[paper.doi].authors} ${paper.area === "flow" ? "multiphase flow" : "materials"}`);
    const matchesArea = publicationArea === "all" || paper.area === publicationArea;
    const matchesYear = !paperYear.value || paper.year === Number(paperYear.value);
    const visible = matchesArea && matchesYear && terms.every(term => searchable.includes(term));
    paperRows[index].hidden = !visible;
    if (visible) count++;
  });
  find("publication-status").textContent = count ? `${count} ${count === 1 ? "publication" : "publications"}` : "No matching publications. Try another search or filter.";
}
function setPublicationArea(area) {
  publicationArea = area;
  setFilter("publication-filters", area);
  filterPublications();
}
find("publication-filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (button) setPublicationArea(button.dataset.filter);
});
paperSearch.addEventListener("input", filterPublications);
paperYear.addEventListener("change", filterPublications);
document.querySelectorAll("[data-publication-filter]").forEach(link => {
  link.addEventListener("click", () => {
    paperSearch.value = "";
    paperYear.value = "";
    setPublicationArea(link.dataset.publicationFilter);
  });
});
filterPublications();

function pageLink(fragment = "") {
  const url = new URL(location.href);
  url.hash = fragment;
  url.search = "";
  return url;
}

let toastTimeout;
async function copyText(value, message, fallbackLabel) {
  try {
    await navigator.clipboard.writeText(value);
    const toast = find("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { toast.hidden = true; }, 2500);
  } catch {
    window.prompt(fallbackLabel, value);
  }
}
find("share").addEventListener("click", () => {
  copyText(pageLink().href, "Portfolio link copied.", "Copy the portfolio link");
});

const figureViewer = find("figure-viewer");
document.querySelectorAll(".research-image, .lab-figure > a, .paper-figure > a, .manuscript-figures figure > a, .msc-figure > a").forEach(link => {
  link.addEventListener("click", event => {
    if (!figureViewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = find("figure-full");
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    find("figure-credit").replaceChildren(...Array.from(link.closest("figure").querySelector("figcaption").childNodes, node => node.cloneNode(true)));
    figureViewer.showModal();
  });
});
