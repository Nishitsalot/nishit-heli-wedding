/* =====================================================================
   CONFIG: edit everything here. Both the website (index.html) and the
   printable invitation (invite.html → PDF) read from this one file.
   After changing it, run `npm run pdf` to rebuild the PDF.
   ===================================================================== */
window.CONFIG = {
  groom: "Nishit", bride: "Heli",
  groomFull: "Nishit Salot", brideFull: "Heli Shah",
  groomOf: "son of the Salot family",   // e.g. "son of Mrs. ___ & Mr. ___ Salot"
  brideOf: "daughter of the Shah family",
  families: [ { name: "Salot", note: "Nishit's family" }, { name: "Shah", note: "Heli's family" } ],
  datesLabel: "26 & 28 January 2027",
  // ?s=g → groom's side, ?s=b → bride's side; changes the greeting
  greet: {
    g: "The Salot family welcomes you. Come celebrate Nishit & Heli with us.",
    b: "The Shah family welcomes you. Come celebrate Heli & Nishit with us.",
    "": "Together with our families, we invite you to celebrate our wedding.",
  },
  timeZone: "Asia/Kolkata",
  countdownTo: "2027-01-28T14:00:00+05:30",
  pdf: { file: "assets/pdf/nishit-heli-invitation.pdf", name: "Nishit & Heli Wedding Invitation.pdf" },

  events: [
    { id: "haldi", deva: "हल्दी", name: "Haldi", art: "assets/bg/haldi-art2.jpg",
      day: "Tuesday, 26th January 2027", dow: "TUE", date: "26", mon: "JAN", time: "4:00 PM onwards",
      start: "20270126T160000", end: "20270126T200000",
      venue: "Alankar Lawns", map: "https://maps.app.goo.gl/4jQaJsKRuHHTkfAp6",
      // PLACEHOLDER times: replace with your real schedule (or set timeline: [] to hide it)
      timeline: [
        { time: "4:00 PM", what: "Haldi ceremony" },
        { time: "6:00 PM", what: "Music & snacks" },
        { time: "8:00 PM", what: "Dinner" },
      ] },
    { id: "wedding", deva: "शुभ विवाह", name: "Royal Wedding", art: "assets/bg/wedding-art.jpg",
      day: "Thursday, 28th January 2027", dow: "THU", date: "28", mon: "JAN", time: "2:00 PM onwards",
      start: "20270128T140000", end: "20270128T200000",
      venue: "Gawand Lawns", map: "https://maps.app.goo.gl/THkXwBvj2cs16sqT7",
      // PLACEHOLDER times: replace with your real schedule
      timeline: [
        { time: "2:00 PM", what: "Baraat" },
        { time: "3:30 PM", what: "Varmala & pheras" },
        { time: "6:00 PM", what: "Dinner" },
      ] },
  ],

  photos: [
    { src: "assets/photos/favorite-photo.jpg", cap: "Favourite photo", r: -3 },
    { src: "assets/photos/little-things.jpg", cap: "Little things", r: 2 },
    { src: "assets/photos/proposal.jpg", cap: "The proposal", r: -1.5 },
    { src: "assets/photos/sunday-mornings.jpg", cap: "Sunday mornings", r: 3 },
  ],
};

/* small shared helpers */
window.gcalLink = (e) => "https://calendar.google.com/calendar/render?" + new URLSearchParams({
  action: "TEMPLATE", text: `${e.name} · ${CONFIG.groom} & ${CONFIG.bride}`, dates: `${e.start}/${e.end}`,
  ctz: CONFIG.timeZone, location: e.venue, details: `Join us for the ${e.name}! Directions: ${e.map}`,
});
window.timelineHTML = (e) => e.timeline && e.timeline.length
  ? `<div class="tl-h">the day</div><ul class="tl">${e.timeline.map((t) => `<li><b>${t.time}</b><span>${t.what}</span></li>`).join("")}</ul>` : "";
window.MONOGRAM = `<svg class="mono" viewBox="0 0 300 300" aria-label="N & H">
  <circle cx="150" cy="150" r="138"/>
  <text x="40" y="200">N</text><text class="amp" x="136" y="178">&amp;</text><text x="170" y="214">H</text></svg>`;
