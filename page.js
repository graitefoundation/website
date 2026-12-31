(() => {
  const mainEl = () => document.getElementById("main-content");

  const titles = {
    "index.html": "GRAITE — Global Research in AI Technologies & Engineering",
    "home.html": "GRAITE — Global Research in AI Technologies & Engineering",
    "research.html": "Research across boundaries | GRAITE",
    "education.html": "Education, Trainings and Capacity Building | GRAITE",
    "trainings.html": "Trainings and Capacity Building | GRAITE",
    "projects.html": "Applied R&D and development | GRAITE",
    "about.html": "About | GRAITE",
    "governance.html": "Leadership and Governance | GRAITE",
    "events.html": "Events | GRAITE",
    "contact.html": "Contact and collaborate | GRAITE",
    "members.html": "Members  | GRAITE",
    "privacy.html": "Privacy  | GRAITE",
    "terms.html": "Terms  | GRAITE",
    "legal.html": "Legal  | GRAITE",
    "admin.html": "Admin  | GRAITE",
  };

  function setActiveLink(pageFile) {
    const active = pageFile === "home.html" ? "index.html" : pageFile;
    document.querySelectorAll("a[data-page]").forEach((a) => {
      if (a.getAttribute("data-page") === active) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  function runInlineScripts(container) {
    container.querySelectorAll("script").forEach((oldScript) => {
      const newScript = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) =>
        newScript.setAttribute(attr.name, attr.value)
      );
      newScript.textContent = oldScript.textContent;
      oldScript.parentNode.replaceChild(newScript, oldScript);
    });
  }

  async function loadPage(pageFile, pushHistory = true) {
    const target = mainEl();
    if (!target) {
      console.error("Missing <main id='main-content'> in index.html");
      return;
    }

    const cleanFile =
      (pageFile || "index.html").split("?")[0].split("#")[0].split("/").pop() ||
      "index.html";
    const fetchFile = cleanFile === "index.html" ? "home.html" : cleanFile;

    try {
      const res = await fetch(fetchFile, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${fetchFile}`);

      target.innerHTML = await res.text();

      const h1 = target.querySelector("h1");
      document.title =
        titles[cleanFile] ||
        (h1 ? `${h1.textContent.trim()} | GRAITE` : "GRAITE");

      if (pushHistory) {
        const stateUrl =
          cleanFile === "index.html" ? "/" : `/?page=${cleanFile}`;
        history.pushState({ page: cleanFile }, document.title, stateUrl);
      }

      setActiveLink(cleanFile);
      runInlineScripts(target);
      window.scrollTo({ top: 0, behavior: "instant" });

      // Close mobile drawer if open
      const closeBtn = document.querySelector(".nav-close");
      if (closeBtn && document.querySelector("#side-nav.open")) {
        closeBtn.click();
      }
    } catch (err) {
      console.error("Failed to load page:", fetchFile, err);
      target.innerHTML = `
        <section class="section">
          <div class="wrap">
            <h2>Page could not be loaded</h2>
            <p class="lead">Please try again or return to the <a href="index.html" data-page="index.html">home page</a>.</p>
          </div>
        </section>`;
    }
  }

  // Handle all nav clicks cleanly
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href");
    if (
      !href ||
      link.target === "_blank" ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#")
    ) {
      return;
    }

    // 1. Direct data-page attribute from layout.js
    const dataPage = link.getAttribute("data-page");
    if (dataPage) {
      e.preventDefault();
      loadPage(dataPage, true);
      return;
    }

    // 2. Links with ?page=something.html
    if (href.includes("?page=")) {
      e.preventDefault();
      const urlObj = new URL(href, location.origin);
      const p = urlObj.searchParams.get("page") || "index.html";
      loadPage(p, true);
      return;
    }

    // 3. Plain internal .html links inside page fragments
    if (href.split("?")[0].split("#")[0].endsWith(".html")) {
      e.preventDefault();
      loadPage(href, true);
    }
  });

  window.addEventListener("popstate", (e) => {
    const params = new URLSearchParams(location.search);
    const page = (e.state && e.state.page) || params.get("page") || "index.html";
    loadPage(page, false);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(location.search);
    const page = params.get("page") || "index.html";
    loadPage(page, false);
  });

  window.loadPage = loadPage;
})();