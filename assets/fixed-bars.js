(() => {
  const updateFixedBarHeights = () => {
    const header = document.querySelector(".topbar");
    const footer = document.querySelector(".footer");

    if (header) {
      document.documentElement.style.setProperty(
        "--fixed-header-height",
        `${Math.ceil(header.getBoundingClientRect().height)}px`
      );
    }

    if (footer) {
      document.documentElement.style.setProperty(
        "--fixed-footer-height",
        `${Math.ceil(footer.getBoundingClientRect().height)}px`
      );
    }
  };

  const observeFixedBars = () => {
    updateFixedBarHeights();

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(updateFixedBarHeights);
      document.querySelectorAll(".topbar, .footer").forEach((element) => {
        observer.observe(element);
      });
    } else {
      window.addEventListener("resize", updateFixedBarHeights);
    }

    window.addEventListener("orientationchange", () => {
      requestAnimationFrame(updateFixedBarHeights);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observeFixedBars, { once: true });
  } else {
    observeFixedBars();
  }
})();
