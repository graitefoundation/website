document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  const currentPage = params.get("page") || "index.html";

  const navItems = [
    { file: "index.html", href: "index.html", label: "Home" },
    { file: "research.html", href: "index.html?page=research.html", label: "Research" },
    { file: "education.html", href: "index.html?page=education.html", label: "Education" },
    { file: "trainings.html", href: "index.html?page=trainings.html", label: "Trainings" },
    { file: "projects.html", href: "index.html?page=projects.html", label: "Projects" },
    { file: "about.html", href: "index.html?page=about.html", label: "About" },
    { file: "governance.html", href: "index.html?page=governance.html", label: "Governance" },
    { file: "members.html", href: "index.html?page=members.html", label: "Members" },
    { file: "contact.html", href: "index.html?page=contact.html", label: "Contact" },
  ];

  const linksHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" data-page="${item.file}"${
          currentPage === item.file ? ' aria-current="page"' : ""
        }>${item.label}</a>`
    )
    .join("");

  const navItemsPolicy = [
    { file: "privacy.html", href: "index.html?page=privacy.html", label: "Privacy " },
    { file: "terms.html", href: "index.html?page=terms.html", label: "Terms of use" },
    { file: "disclaimer.html", href: "index.html?page=disclaimer.html", label: "Disclaimer" },
    { file: "legal.html", href: "index.html?page=legal.html", label: "Legal" },
  ];

const linksPolicy = navItemsPolicy
    .map(
      (item) =>
        `<a href="${item.href}" data-page="${item.file}"${
          currentPage === item.file ? ' aria-current="page"' : ""
        }>${item.label}</a>`
    )
    .join("");

  

  // Inject Header + Mobile Side Nav
  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    headerEl.innerHTML = `
      <header class="top">
        <div class="wrap">
          <a href="index.html" data-page="index.html" class="brand" aria-label="GRAITE — Global Research in AI Technologies &amp; Engineering">
            <span class="wordmark">GRAITE</span>
            <small>GLOBAL RESEARCH IN AI TECHNOLOGIES &amp; ENGINEERING</small>
          </a>

          <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="side-nav">
            <span></span><span></span><span></span>
          </button>

          <nav class="links" aria-label="Main navigation">
            ${linksHtml}
          </nav>
        </div>
      </header>

      <div class="nav-backdrop" hidden></div>
      <aside id="side-nav" class="side-nav" aria-label="Mobile navigation" hidden>
        <div class="side-nav-head">
          <span class="wordmark">GRAITE</span>
          <button class="nav-close" type="button" aria-label="Close menu">&times;</button>
        </div>
        <nav class="side-links">
          ${linksHtml}
        </nav>
      </aside>
    `;

    const toggle = headerEl.querySelector(".nav-toggle");
    const closeBtn = headerEl.querySelector(".nav-close");
    const drawer = headerEl.querySelector("#side-nav");
    const backdrop = headerEl.querySelector(".nav-backdrop");

    const setOpen = (open) => {
      drawer.hidden = !open;
      backdrop.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      requestAnimationFrame(() => {
        drawer.classList.toggle("open", open);
        backdrop.classList.toggle("open", open);
      });
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => setOpen(true));
    closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("open")) setOpen(false);
    });
  }

  // Inject Footer
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="foot">
        <div class="wrap">
          <div>
           Global Research in AI Technologies &amp; Engineering <br>
                     
      <nav class="links" aria-label="Main navigation">
            ${linksHtml}  
          </nav>

      <nav class="links" aria-label="Main navigation">
              ${linksPolicy} 
          </nav>

      </div>
          <div><small>GRAITE Foundation ( Public Trust, Non Profit ).  <br>
          <small>© 2026  All rights reserved.</small>
          </div>
        </div>
      </footer>
    `;
  }
});