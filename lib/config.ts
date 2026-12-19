// ===== Blue Royale — wedding invitation template =====
// Edit everything about the invitation here

export const invitation = {
  // How the couple is named across the page (cover, collage card, titles, monogram)
  coupleNames: "Sineth & Kalpani",
  initials: "SK",

  bride: {
    short: "Kalpani",
    full: "Kalpani Pramodika",
    parents: "Mr. & Mrs. Geeganage",
    relation: "Beloved daughter of",
    instagram: "", // username without @; leave empty to hide the link
  },
  groom: {
    short: "Sineth",
    full: "Sineth Chandika",
    parents: "Mr. & Mrs. Wickramasinghe",
    relation: "Beloved son of",
    instagram: "",
  },
  // used as the link-preview image when the invitation is shared
  previewImage: "/og-image.jpg",

  // ISO date with Sri Lanka time (+05:30) — drives the countdown and calendar
  weddingDate: "2027-02-11T09:00:00+05:30",
  dateLabel: "Thursday · 11 · 02 · 2027",
  dateParts: { day: "11", month: "February", year: "2027" },

  quote: {
    heading: "Ayubowan",
    text:
      "With the blessings of the Triple Gem and the love of our families, we begin a new journey together. " +
      "Your presence on our special day would bring us immense joy.",
    by: "Sineth & Kalpani",
  },

  events: [
    {
      name: "Wedding Celebration",
      day: "Thursday, 11 February 2027",
      time: "09:00 AM – 04:30 PM",
      poruwaTime: "09:15 AM",
      venue: "Saminro Grand Place",
      address: "No. 287, Makola Road, Kiribathgoda",
      map: "https://www.google.com/maps/search/?api=1&query=Saminro+Grand+287+Makola+Road+Kiribathgoda",
    },
  ],

  // Order of the day. icon: entrance | poruwa | buffet | dance | goingAway
  timeline: [
    { time: "09:00", title: "Welcome", icon: "entrance" },
    { time: "09:15", title: "Poruwa Ceremony", icon: "poruwa" },
    { time: "16:30", title: "Going Away", icon: "goingAway" },
  ] as const,

  calendar: {
    title: "Wedding of Sineth & Kalpani",
    start: "20270211T033000Z", // 09:00 Sri Lanka time
    end: "20270211T110000Z", // 16:30 Sri Lanka time
    location: "Saminro Grand Place, No. 287, Makola Road, Kiribathgoda",
  },

  // Love story entries, e.g. { year: "2019", title: "First Meeting", text: "..." }. Leave empty to hide the section.
  story: [] as { year: string; title: string; text: string }[],

  // Public address used for guest links made at /admin and for the link-preview image.
  // Leave empty to use whatever address /admin is opened on.
  siteUrl: "https://sineth-kalpani-wedding.vercel.app",

  // Google Apps Script web app address (ends in /exec) that saves RSVPs and wishes to the Google Sheet.
  // Setup steps are in google-apps-script/Code.gs. The forms cannot send until this is filled in.
  sheetUrl: "https://script.google.com/macros/s/AKfycbxjkH3mK-NLZSUORIxBXGXCQNHFEmpzSPnIwOkWY0XbgfEPGpZ7K5eUXCRyLVwV7ENv/exec",

  // Put your song at public/music.mp3
  music: "/music.mp3",
};

export const calendarUrl = (() => {
  const c = invitation.calendar;
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(c.title)}&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}`
  );
})();
