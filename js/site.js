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

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const offset = (header?.offsetHeight || 72) + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      history.replaceState(null, "", id);
      closeMenu();
    });
  });

  const connections = {
    vybase: ["store", "ads", "halal", "music", "chatter"],
    store: ["vybase", "halal", "music", "chatter"],
    ads: ["vybase", "music"],
    halal: ["vybase", "store"],
    music: ["vybase", "store", "ads"],
    chatter: ["vybase", "store"],
  };

  const nodes = [...document.querySelectorAll(".node")];
  const setMapState = (id) => {
    const linked = new Set([id, ...(connections[id] || [])]);
    nodes.forEach((node) => {
      const nodeId = node.dataset.node;
      node.classList.toggle("active", nodeId === id);
      node.classList.toggle("linked", nodeId !== id && linked.has(nodeId));
      node.classList.toggle("dim", Boolean(id) && !linked.has(nodeId));
    });
  };

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      const id = node.dataset.node;
      const productId = node.dataset.product;
      setMapState(id);
      const card = document.getElementById(productId);
      if (!card) return;
      document.querySelectorAll(".filter").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.filter === "all" ? "true" : "false");
      });
      document.querySelectorAll(".card[data-category]").forEach((item) => {
        item.classList.remove("hidden");
      });
      const offset = (header?.offsetHeight || 72) + 12;
      const top = card.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      card.querySelector(".inspect")?.focus({ preventScroll: true });
    });
  });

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

  const modal = document.querySelector("#product-modal");
  const modalBody = modal?.querySelector("[data-modal-body]");
  const closeModal = () => modal?.close();

  document.querySelectorAll(".inspect").forEach((btn) => {
    btn.addEventListener("click", () => {
      const source = document.getElementById(btn.dataset.detail);
      if (!modal || !modalBody || !source) return;
      modalBody.innerHTML = source.innerHTML;
      modal.showModal();
    });
  });

  modal?.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
})();
