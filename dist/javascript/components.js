// ================= NAVBAR (Tailwind) =================
const NAVBAR_HTML = `
<nav class="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
  <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

    <!-- Logo -->
    <a href="index.html" class="text-2xl font-extrabold tracking-wider">
      NEXUS<span class="text-pink-500">.</span>
    </a>

    <!-- Desktop Links -->
    <ul class="hidden md:flex gap-10 text-sm text-gray-300">
      <li><a href="index.html" class="hover:text-white">Home</a></li>
      <li><a href="shop.html" class="hover:text-white">Shop</a></li>
      <li><a href="about.html" class="hover:text-white">About</a></li>
      <li><a href="contact.html" class="hover:text-white">Contact</a></li>
    </ul>

    <!-- Actions -->
    <div class="flex items-center gap-4">

      <button id="searchBtn" class="text-xl opacity-70 hover:opacity-100">⌕</button>

<button onclick="toggleTheme()" class="px-4 py-2 rounded-lg bg-indigo-500 text-white">
  🌙
</button>

      <a href="cart.html" class="relative text-xl">
        🛒
        <span id="cartCount" class="absolute -top-2 -right-2 bg-pink-500 text-xs px-1.5 rounded-full hidden">0</span>
      </a>

      <a href="login.html" class="hidden md:block bg-purple-600 px-5 py-2 rounded-full text-sm font-semibold hover:bg-purple-700">
        Sign In
      </a>

      <!-- Hamburger -->
      <button id="hamburger" class="md:hidden text-2xl">☰</button>
    </div>
  </div>
</nav>

<!-- Mobile Menu -->
<div id="mobileMenu" class="fixed inset-0 bg-slate-950/95 backdrop-blur-xl hidden flex flex-col items-center justify-center gap-8 text-2xl">
  <a href="index.html">Home</a>
  <a href="shop.html">Shop</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
  <a href="login.html" class="bg-purple-600 px-6 py-3 rounded-full text-lg">Sign In</a>
</div>

<!-- Search Overlay -->
<div id="searchOverlay" class="fixed inset-0 bg-black/80 backdrop-blur-xl hidden items-center justify-center">
  <div class="bg-slate-900 border border-white/10 rounded-2xl p-6 w-[90%] max-w-xl">
    <div class="flex items-center gap-4">
      <span class="text-gray-400 text-xl">⌕</span>
      <input class="flex-1 bg-transparent outline-none text-lg" placeholder="Search products..." />
      <button id="searchClose" class="text-gray-400 text-xl">✕</button>
    </div>
    <p class="text-center text-xs text-gray-500 mt-4">Press ESC to close</p>
  </div>
</div>
`;

// ================= FOOTER (Tailwind) =================
const FOOTER_HTML = `
<footer class="bg-slate-950 border-t border-white/10 pt-20 pb-10 px-6">
  <div class="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">

    <div>
      <div class="text-2xl font-bold mb-4">NEXUS<span class="text-pink-500">.</span></div>
      <p class="text-gray-400 text-sm">
        The future of tech retail. Premium gadgets and smart devices.
      </p>
      <div class="flex gap-4 mt-6 text-xl">
        <a href="#">𝕏</a>
        <a href="#">in</a>
        <a href="#">f</a>
        <a href="#">▶</a>
      </div>
    </div>

    <div>
      <h4 class="font-semibold mb-4">Shop</h4>
      <ul class="space-y-2 text-gray-400 text-sm">
        <li><a href="shop.html">All Products</a></li>
        <li><a href="shop.html?cat=smartphones">Smartphones</a></li>
        <li><a href="shop.html?cat=smartwatches">Smartwatches</a></li>
        <li><a href="shop.html?cat=headphones">Headphones</a></li>
        <li><a href="shop.html?cat=accessories">Accessories</a></li>
      </ul>
    </div>

    <div>
      <h4 class="font-semibold mb-4">Company</h4>
      <ul class="space-y-2 text-gray-400 text-sm">
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Press</a></li>
      </ul>
    </div>

    <div>
      <h4 class="font-semibold mb-4">Support</h4>
      <ul class="space-y-2 text-gray-400 text-sm">
        <li><a href="#">Help Center</a></li>
        <li><a href="#">Shipping Info</a></li>
        <li><a href="#">Returns</a></li>
        <li><a href="#">Warranty</a></li>
      </ul>
    </div>
  </div>

  <div class="text-center text-gray-500 text-sm mt-16">
    © 2025 Nexus Store • Made with ♥
  </div>
</footer>
`;

// ================= Inject Components =================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar-placeholder").innerHTML = NAVBAR_HTML;
  document.getElementById("footer-placeholder").innerHTML = FOOTER_HTML;

  // Mobile menu toggle
  const menu = document.getElementById("mobileMenu");
  document.getElementById("hamburger").onclick = () =>
    menu.classList.toggle("hidden");

  // Search overlay
  const overlay = document.getElementById("searchOverlay");
  document.getElementById("searchBtn").onclick = () =>
    overlay.classList.remove("hidden");
  document.getElementById("searchClose").onclick = () =>
    overlay.classList.add("hidden");

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay.classList.add("hidden");
  });
});

// ================= Dark Mode =================
