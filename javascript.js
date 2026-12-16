document.addEventListener("DOMContentLoaded", () => {
  const scrollContainer = document.getElementById("scroll-container");

  if (scrollContainer) {
    window.addEventListener(
      "wheel",
      (evt) => {
        // Virker kun på desktop (over 600px), hvor galleriet scroller vandret
        if (window.innerWidth > 600 && evt.deltaY !== 0) {
          evt.preventDefault();
          scrollContainer.scrollLeft += evt.deltaY;
        }
      },
      { passive: false },
    );
  }
});
