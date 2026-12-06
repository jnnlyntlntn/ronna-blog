/* Shared behaviour for every page: theme, mobile menu, back-to-top, scroll reveal */
(function () {
  const root = document.documentElement;

  // 1. Dark / light theme (remembered between visits)
  const saved = safeGet("theme");
  if (saved) root.setAttribute("data-theme", saved);

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    updateThemeIcon();
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      safeSet("theme", next);
      updateThemeIcon();
    });
  }
  function updateThemeIcon() {
    if (themeBtn) themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
  }

  // 2. Mobile menu
  const menuBtn = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 3. Back to top button
  const toTop = document.getElementById("to-top");
  if (toTop) {
    window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 400));
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // 4. Scroll reveal
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("visible"));
  }

  // 5. Footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // localStorage can throw in private mode, so wrap it
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
})();
