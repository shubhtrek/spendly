// "See how it works" video modal
const videoModal = document.getElementById("video-modal");
const videoSlot = document.getElementById("video-slot");
const videoTemplate = document.getElementById("video-template");

document.getElementById("video-open").addEventListener("click", () => {
    videoSlot.replaceChildren(videoTemplate.content.cloneNode(true));
    videoModal.showModal();
});

document.getElementById("video-close").addEventListener("click", () => videoModal.close());

// The dialog has no padding, so a click on the dialog itself is on the backdrop
videoModal.addEventListener("click", (event) => {
    if (event.target === videoModal) videoModal.close();
});

// Runs however the modal closes (button, outside click or Esc).
// Removing the iframe is what stops the video.
videoModal.addEventListener("close", () => videoSlot.replaceChildren());
