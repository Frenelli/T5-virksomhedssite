const scrollContainer = document.getElementsById("scroll-container");
scrollContainer.addEventListener(
  "wheel",
  (evt) => {
    // Prevent default vertical scroll behavior
    if (evt.deltaY !== 0) {
      evt.preventDefault();

      // Translate vertical wheel movement into horizontal scroll
      scrollContainer.scrollLeft += evt.deltaY;
    }
  },
  { passive: false },
);
