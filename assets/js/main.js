/* Ιβάνα Δημητρίου — μικρές διαδράσεις της σελίδας */
(() => {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");

  /* ── Header: φόντο όταν γίνεται scroll ── */
  const onScroll = () => header.toggleAttribute("data-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── Μενού κινητού ── */
  const backdrop = document.getElementById("menu-backdrop");
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Κλείσιμο μενού" : "Άνοιγμα μενού");
    header.toggleAttribute("data-menu-open", open);
    menu.inert = !open;
    if (open) menu.scrollTop = 0;
  };
  toggle.addEventListener("click", () => setMenu(!isOpen()));
  backdrop.addEventListener("click", () => setMenu(false));
  header.addEventListener("click", (e) => {
    if (isOpen() && e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("focusin", (e) => {
    if (isOpen() && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && isOpen() && setMenu(false));

  /* ── Σταδιακή εμφάνιση στοιχείων σε ομάδες ── */
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty("--reveal-delay", `${i * 90}ms`));
  });

  /* ── Εμφάνιση κατά το scroll ── */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ── Ενεργός σύνδεσμος πλοήγησης ── */
  const navLinks = document.querySelectorAll("[data-nav]");
  // Το hero και η επικοινωνία παρακολουθούνται ώστε να «σβήνει» η ένδειξη εκεί
  const sectionIds = [...new Set(["#top", ...[...navLinks].map((l) => l.getAttribute("href")), "#epikoinonia"])];
  const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const href = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === href) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ── Τρέχον έτος στο footer ── */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
