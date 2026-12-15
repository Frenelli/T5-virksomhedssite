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
