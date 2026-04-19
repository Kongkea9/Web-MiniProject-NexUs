const STORAGE_KEY = "nexus-theme";

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY) || "light";
  applyTheme(saved);
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark");
  const newTheme = isDark ? "light" : "dark";

  applyTheme(newTheme);
  localStorage.setItem(STORAGE_KEY, newTheme);
}

window.toggleTheme = toggleTheme;

document.addEventListener("DOMContentLoaded", initTheme);
// =====================================================
// ✨ SCROLL REVEAL
// =====================================================

function initReveal() {
  const els = document.querySelectorAll(".reveal");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        io.unobserve(e.target);
      });
    },
    { threshold: 0.1 },
  );

  els.forEach((el) => io.observe(el));
}

// =====================================================
// 📱 MOBILE MENU
// =====================================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("mobileMenu");

  if (!hamburger || !menu) return;

  hamburger.addEventListener("click", () => {
    menu.classList.toggle("hidden");
  });

  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.add("hidden");
    }),
  );
}

// =====================================================
// 🔍 SEARCH OVERLAY
// =====================================================

function initSearch() {
  const overlay = document.querySelector(".search-overlay");
  const searchBtns = document.querySelectorAll(".search-btn");
  const closeBtn = overlay?.querySelector(".search-close");

  searchBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      overlay?.classList.add("open");
      overlay?.querySelector("input")?.focus();
    }),
  );

  closeBtn?.addEventListener("click", () => overlay.classList.remove("open"));

  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay?.classList.remove("open");

    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      overlay?.classList.add("open");
    }
  });
}

// =====================================================
// 🔔 TOAST
// =====================================================

function showToast(msg, type = "success") {
  const icons = {
    success: "✓",
    error: "✕",
    info: "ℹ",
  };

  const t = document.createElement("div");
  t.className = `toast ${type}`;

  t.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-text">${msg}</span>
    <span class="toast-close">✕</span>
  `;

  t.querySelector(".toast-close").onclick = () => t.remove();

  document.body.appendChild(t);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => t.classList.add("show"));
  });

  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

// =====================================================
// 🛒 CART
// =====================================================

let cart = JSON.parse(localStorage.getItem("nexus-cart") || "[]");

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);

  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = total;
    el.style.display = total > 0 ? "flex" : "none";
  });
}

function addToCart(id, name, price, qty = 1) {
  const existing = cart.find((i) => i.id === id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, name, price, qty });
  }

  localStorage.setItem("nexus-cart", JSON.stringify(cart));
  updateCartBadge();
  showToast(`${name} added to cart!`);
}

// =====================================================
// 📂 ACCORDION
// =====================================================

function initAccordion() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const content = item.querySelector(".accordion-content");

      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".accordion-item").forEach((i) => {
        i.classList.remove("open");
        const c = i.querySelector(".accordion-content");
        if (c) c.style.maxHeight = "0";
      });

      if (!isOpen) {
        item.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

// =====================================================
// 🗂 TABS
// =====================================================

function initTabs() {
  document.querySelectorAll(".tabs").forEach((group) => {
    group.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;

        group
          .querySelectorAll(".tab-btn")
          .forEach((b) => b.classList.toggle("active", b === btn));

        document
          .querySelectorAll(".tab-panel")
          .forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });
  });
}

// =====================================================
// ❤️ WISHLIST
// =====================================================

let wishlist = JSON.parse(localStorage.getItem("nexus-wishlist") || "[]");

function toggleWishlist(id) {
  const index = wishlist.indexOf(id);

  if (index > -1) wishlist.splice(index, 1);
  else wishlist.push(id);

  localStorage.setItem("nexus-wishlist", JSON.stringify(wishlist));

  return wishlist.includes(id);
}

// =====================================================
// 🚀 INIT EVERYTHING
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar-placeholder").innerHTML = NAVBAR_HTML;
  document.getElementById("footer-placeholder").innerHTML = FOOTER_HTML;

  // wait 50ms so DOM exists
  setTimeout(() => {
    initMobileMenu();
    initSearch();
    initAccordion();
    initTabs();
    updateCartBadge();
    initReveal();
  }, 50);
});