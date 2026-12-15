const grid = document.querySelector("#collections");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");
const stats = document.querySelector("#stats");
const count = document.querySelector("#result-count");
const resultTitle = document.querySelector("#result-title");
const toast = document.querySelector("#toast");
let catalogue = null;
let activeFilter = "all";
let toastTimer;

const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const notify = message => {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
};
const installCommand = pkg => pkg ? `npm install ${pkg}` : "";

function card(item, deferred = false) {
  const initial = item.name.trim().charAt(0).toUpperCase();
  const pkg = item.package || "";
  const note = item.notes || item.reason || "";
  const website = item.website || "#";
  const repository = item.repository || "";
  const license = item.license || (deferred ? "Review required" : "See upstream");
  return `<article class="card">
    <div class="card-top"><div class="collection-icon" aria-hidden="true">${esc(initial)}</div><span class="status ${deferred ? "review" : ""}">${deferred ? "REVIEW REQUIRED" : "SOURCE CHECKED"}</span></div>
    <h3>${esc(item.name)}</h3>
    <div class="package">${pkg ? esc(pkg) : "No single package registered"}</div>
    <p class="description">${esc(deferred ? item.reason : item.notes)}</p>
    <div class="meta"><span class="tag">${esc(license)}</span><span class="tag">${deferred ? "Deferred" : esc(item.integration || "Source collection")}</span></div>
    <div class="card-actions">
      ${pkg ? `<button class="action primary" type="button" data-copy="${esc(installCommand(pkg))}">Copy install command</button>` : ""}
      <a class="action" href="${esc(website)}" target="_blank" rel="noopener noreferrer">Official site ↗</a>
      ${repository ? `<a class="action" href="${esc(repository)}" target="_blank" rel="noopener noreferrer">Source ↗</a>` : ""}
      ${item.licenseFile ? `<a class="action" href="${esc(item.licenseFile)}" target="_blank" rel="noopener noreferrer">Licence ↗</a>` : ""}
    </div>
    <p class="notes">${esc(note)}</p>
  </article>`;
}

function render() {
  if (!catalogue) return;
  const q = search.value.trim().toLowerCase();
  const approved = catalogue.collections || [];
  const deferred = catalogue.deferred || [];
  const entries = [
    ...((activeFilter === "deferred") ? [] : approved.map(x => ({...x, _deferred:false}))),
    ...((activeFilter === "approved") ? [] : deferred.map(x => ({...x, _deferred:true})))
  ].filter(item => [item.name,item.id,item.package,item.license,item.notes,item.reason,item.website].join(" ").toLowerCase().includes(q));
  grid.innerHTML = entries.map(item => card(item,item._deferred)).join("");
  empty.hidden = entries.length !== 0;
  count.textContent = `${entries.length} ${entries.length === 1 ? "collection" : "collections"}`;
  resultTitle.textContent = activeFilter === "deferred" ? "Collections needing review" : activeFilter === "approved" ? "Ready to evaluate" : "Available collections";
  grid.querySelectorAll("[data-copy]").forEach(button => button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(value);
      notify("Install command copied");
    } catch {
      const field = document.createElement("textarea");
      field.value = value; document.body.appendChild(field); field.select();
      const ok = document.execCommand("copy"); field.remove();
      notify(ok ? "Install command copied" : "Copy failed — select the package name manually");
    }
  }));
}

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(el => el.classList.toggle("active", el === button));
  render();
}));
search.addEventListener("input", render);

fetch("../../resources/icons/catalog.json")
  .then(response => { if (!response.ok) throw new Error("Catalogue request failed"); return response.json(); })
  .then(data => {
    catalogue = data;
    stats.innerHTML = `<span>${(data.collections || []).length} source-checked collections</span><span>${(data.deferred || []).length} pending licence review</span><span>Catalogue v${esc(data.schemaVersion)}</span>`;
    render();
  })
  .catch(() => {
    stats.textContent = "Catalogue could not load. Open this page through the repository site so its relative data path is available.";
    grid.innerHTML = '<div class="empty"><h3>Catalogue unavailable</h3><p>Check that resources/icons/catalog.json is present and that the site is served from the repository root.</p></div>';
  });