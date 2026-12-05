// Paste the public Google Forms responder URL (the /viewform link) here when available.
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSf56w527wTnjVBzWoQvc0prBJwMPPjCAMeTcMcnknplM6O1sw/viewform?usp=header";

const QR_DESTINATIONS = {
  ceremony: "https://maps.app.goo.gl/5EayLWkPLa3QTTAH6?g_st=iw",
  reception: "https://maps.google.com?ftid=0x3ba7fa72ce1b935b:0xaad8ab5a4eb1e299&entry=gps&shh=CAE&lucs=,94231188,100821559,47071704,94218641,100849095,100838877,121816461,100798797&g_st=iw",
  rsvp: GOOGLE_FORM_URL,
};

document.querySelectorAll("[data-qr-code]").forEach((target) => {
  const destination = QR_DESTINATIONS[target.dataset.qrCode];
  target.replaceChildren();

  if (!destination) {
    target.classList.add("qr-placeholder");
    target.textContent = "Add Google Form link to activate";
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

if (GOOGLE_FORM_URL) {
  const rsvpSection = document.querySelector("[data-rsvp-section]");
  const rsvpFrame = document.querySelector("[data-rsvp-frame]");
  const rsvpDirectWrap = document.querySelector("[data-rsvp-direct-wrap]");
  const rsvpDirectLink = document.querySelector("[data-rsvp-direct]");
  const rsvpNote = document.querySelector("[data-rsvp-note]");

  if (rsvpSection && rsvpFrame && rsvpDirectWrap && rsvpDirectLink) {
    const embedUrl = new URL(GOOGLE_FORM_URL);
    embedUrl.searchParams.set("embedded", "true");
    rsvpFrame.src = embedUrl.toString();
    rsvpFrame.hidden = false;
    rsvpDirectLink.href = GOOGLE_FORM_URL;
    rsvpDirectWrap.hidden = false;
    rsvpSection.hidden = false;
    if (rsvpNote) rsvpNote.textContent = "Scan the code or fill in the RSVP form below.";
  }
}
