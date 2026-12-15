// Shared BUNA header and footer. Kept in one file so navigation stays consistent.
document.addEventListener("DOMContentLoaded", () => {
  const isProductPage = window.location.pathname.includes("/products/");
  const base = isProductPage ? "../" : "";
  const current = window.location.pathname.split("/").pop() || "index.html";
  const header = document.getElementById("site-header");

  if (header) {
    const links = [
      ["Home", "index.html"],
      ["The story", "story.html"],
      ["Shop", "shop.html"],
      ["Explore", "index.html#explore"],
      ["Contact", "contact.html"]
    ];

    // On a product detail page, keep Shop highlighted as the parent section.
    const activePage = isProductPage ? "shop.html" : current;
    const nav = links.map(([label, href]) => {
      const page = href.split("#")[0];
      const active = page === activePage && (label !== "Explore" || current === "index.html");
      return `<a href="${base}${href}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
    }).join("");

    header.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="${base}index.html" aria-label="BUNA home">
            <span class="brand-symbol" aria-hidden="true">B</span>
            <span><span class="brand-word">BUNA</span><span class="brand-sub">Coffee, from its origin</span></span>
          </a>
          <nav class="site-nav" id="primary-navigation" aria-label="Main navigation">${nav}</nav>
          <div class="header-utility"><a href="${base}story.html">Our origin</a><a href="${base}shop.html">Shop ↗</a></div>
          <button class="menu-toggle" type="button" aria-controls="primary-navigation"
            aria-label="Open navigation" aria-expanded="false">☰</button>
        </div>
      </header>`;

    const toggle = header.querySelector(".menu-toggle");
    const menu = header.querySelector(".site-nav");
    const closeMenu = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      toggle.textContent = "☰";
    };

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.textContent = open ? "×" : "☰";
    });

    menu.addEventListener("click", event => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Shared footer: update the year automatically.
  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main">
          <div class="footer-brand">
            <a class="brand" href="${base}index.html">
              <span class="brand-symbol" aria-hidden="true">B</span>
              <span><span class="brand-word">BUNA</span><span class="brand-sub">Coffee, from its origin</span></span>
            </a>
            <p>An independent student concept celebrating the roots, landscapes and rituals of Ethiopian coffee.</p>
          </div>
          <div class="footer-col"><h2>Discover</h2><a href="${base}story.html">The story</a><a href="${base}index.html#explore">Explore</a><a href="${base}shop.html">The collection</a></div>
          <div class="footer-col"><h2>Origins</h2><a href="${base}products/yirgacheffe.html">Yirgacheffe</a><a href="${base}products/sidama.html">Sidama</a><a href="${base}products/harrar.html">Harrar</a></div>
          <div class="footer-col"><h2>Connect</h2><a href="${base}contact.html">Contact</a><a href="${base}story.html">Our heritage</a></div>
        </div>
        <div class="footer-bottom">
          <span>© <span class="year"></span> BUNA Origin / Student Project</span>
          <span>Independent educational concept · Not a commercial retailer</span>
        </div>
      </footer>`;
    footer.querySelector(".year").textContent = new Date().getFullYear();
  }
});
