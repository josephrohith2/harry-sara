// Replace RSVP_URL with a WhatsApp link or RSVP form URL when one is available.
const RSVP_URL = "";

const QR_DESTINATIONS = {
  ceremony: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("St. John's Church, Electronic City, Bangalore")}`,
  reception: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("The Grand Meridian, Electronic City, Bangalore")}`,
  rsvp: RSVP_URL,
};

document.querySelectorAll("[data-qr-code]").forEach((target) => {
  const destination = QR_DESTINATIONS[target.dataset.qrCode];
  target.replaceChildren();

  if (!destination) {
    target.classList.add("qr-placeholder");
    target.textContent = "Add RSVP link to activate";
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
