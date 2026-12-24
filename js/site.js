(() => {
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.querySelector(".mobile-nav");

  const closeMenu = () => {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const target = (link.getAttribute("href") || "").replace(/\/+$/, "") || "/";
    const current = target === "/"
      ? path === "/"
      : path === target || path.startsWith(`${target}/`);
    if (current) link.setAttribute("aria-current", "page");
  });

  const hashMap = {
    "#ecosystem": "/products/",
    "#products": "/products/",
    "#downloads": "/downloads/",
    "#story": "/zyvraon/",
    "#faq": "/faq/",
    "#vybase": "/products/vybase/",
    "#halal-street": "/products/",
    "#hamza-music": "/products/hamza-music/",
    "#zyvraon-app-store": "/products/zyvraon-app-store/",
    "#zyvraon-ad-network": "/products/zyvraon-ad-network/",
    "#hamzas-chatter": "/products/hamzas-chatter/",
  };
  if (path === "/" && hashMap[window.location.hash]) {
    window.location.replace(hashMap[window.location.hash]);
  }

  const filters = [...document.querySelectorAll(".filter")];
  const cards = [...document.querySelectorAll(".card[data-category]")];
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter;
      filters.forEach((item) => item.setAttribute("aria-pressed", String(item === btn)));
      cards.forEach((card) => {
        const show = value === "all" || card.dataset.category === value;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tabs = [...root.querySelectorAll(".tab")];
    const panels = [...root.querySelectorAll(".tabpanel")];
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
        panels.forEach((panel) => {
          panel.classList.toggle("active", panel.dataset.panel === tab.dataset.tab);
        });
      });
    });
  });

  const copyText = async (text) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  };

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      try {
        await copyText(text);
        const original = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = original;
        }, 1600);
      } catch (error) {
        btn.textContent = "Copy failed";
      }
    });
  });

  window.addEventListener("scroll", () => {
    header?.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });
})();
