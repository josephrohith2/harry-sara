const QR_DESTINATIONS = {
  ceremony: "https://maps.app.goo.gl/5EayLWkPLa3QTTAH6?g_st=iw",
  reception: "https://maps.google.com?ftid=0x3ba7fa72ce1b935b:0xaad8ab5a4eb1e299&entry=gps&shh=CAE&lucs=,94231188,100821559,47071704,94218641,100849095,100838877,121816461,100798797&g_st=iw",
};

document.querySelectorAll("[data-qr-code]").forEach((target) => {
  const destination = QR_DESTINATIONS[target.dataset.qrCode];
  target.replaceChildren();

  if (!destination) {
    target.classList.add("qr-placeholder");
    target.textContent = "Coming soon";
    return;
  }

  if (!window.QRCode) {
    target.classList.add("qr-placeholder");
    target.textContent = "QR code could not load. Check your connection.";
    return;
  }

  target.classList.remove("qr-placeholder");
  new QRCode(target, {
    text: destination,
    width: 360,
    height: 360,
    colorDark: "#302b25",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H,
  });
});

const invitationGate = document.querySelector("[data-invitation-gate]");
const openInvitationButton = document.querySelector("[data-open-invitation]");
const backgroundMusic = document.querySelector("[data-background-music]");

if (invitationGate && openInvitationButton) {
  invitationGate.hidden = false;
  openInvitationButton.addEventListener("click", () => {
    if (backgroundMusic) {
      backgroundMusic.play().catch(() => {
        // The audio controls remain available if the browser still blocks playback.
      });
    }

    invitationGate.classList.add("is-opening");
    window.setTimeout(() => {
      invitationGate.hidden = true;
      invitationGate.classList.remove("is-opening");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 260);
  });
}
