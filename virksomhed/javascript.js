const galleriKnapper = document.querySelectorAll(".kunst_knap");
const kunstPopover = document.querySelector("#kunst_popover");
const popoverBillede = document.querySelector("#popover_billede");

galleriKnapper.forEach((knap) => {
  knap.addEventListener("click", () => {
    const billede = knap.querySelector("img");

    popoverBillede.src = billede.src;
    popoverBillede.alt = billede.alt;

    kunstPopover.showPopover();
  });
});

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
