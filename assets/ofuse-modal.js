const ofuseDialog = document.getElementById("ofuse-dialog");
const ofuseTrigger = document.querySelector(".ofuse-trigger");
const ofuseClose = document.querySelector(".ofuse-dialog-close");

if (ofuseDialog && ofuseTrigger && ofuseClose) {
  ofuseTrigger.addEventListener("click", () => ofuseDialog.showModal());
  ofuseClose.addEventListener("click", () => ofuseDialog.close());
  ofuseDialog.addEventListener("click", (event) => {
    if (event.target === ofuseDialog) ofuseDialog.close();
  });
}
