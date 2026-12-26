(() => {
  const hint = document.querySelector("[data-scroll-hint]");
  if (!hint) return;

  let hintTimer;

  function updateHint() {
    const page = document.documentElement;
    const viewport = window.visualViewport;
    const bottom = Math.max(scrollY + page.clientHeight,
      viewport ? viewport.pageTop + viewport.height : 0);
    hint.classList.toggle("visible", !hint.hidden && !hintTimer &&
      page.scrollHeight - bottom > 8);
  }

  hint.addEventListener("click", () => {
    window.scrollBy({
      top: Math.min(innerHeight * 0.5, 400),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  });

  window.addEventListener("scroll", () => {
    clearTimeout(hintTimer);
    hint.classList.remove("visible");
    hintTimer = setTimeout(() => {
      hintTimer = null;
      updateHint();
    }, 300);
  }, { passive: true });

  window.addEventListener("resize", updateHint);
  window.visualViewport?.addEventListener("resize", updateHint);
  window.addEventListener("scrollhintchange", updateHint);
  if ("ResizeObserver" in window) {
    new ResizeObserver(updateHint).observe(document.body);
  }
  updateHint();
})();
