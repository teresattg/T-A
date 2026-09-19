/*
 * Everything couple-specific lives here. Edit this file, commit, and the
 * site updates. All values below are PLACEHOLDERS.
 */
window.WEDDING = {
  // Names as they appear on the invitation
  partnerOne: { first: "Clara", full: "Clara Marie Santos" },
  partnerTwo: { first: "Henry", full: "Henry James Reyes" },

  // Initials engraved on the envelope flap
  monogram: { left: "C", right: "H" },

  // Ceremony start, with the venue's UTC offset
  date: "2027-06-12T15:00:00+08:00",
  // Written out the formal way for the invitation card
  dateWords: {
    day: "Saturday",
    date: "the twelfth of June",
    year: "two thousand twenty-seven",
    time: "at three o'clock in the afternoon",
  },
  // Short form, used on the envelope and footer
  dateShort: "12 · 06 · 2027",

  hosts: "Together with their families",

  ceremony: {
    name: "Chapel of St. Therese",
    address: "Placeholder Road, Tagaytay City, Cavite",
    time: "3:00 in the afternoon",
    mapUrl: "https://maps.google.com/?q=Tagaytay+City",
  },
  reception: {
    name: "The Garden Pavilion",
    address: "Placeholder Avenue, Tagaytay City, Cavite",
    time: "5:30 in the evening",
    mapUrl: "https://maps.google.com/?q=Tagaytay+City",
  },

  dressCode: {
    title: "Formal, in shades of blue",
    note: "Soft blues, greys and whites. Please save ivory and white for the bride.",
  },

  // Order of the day
  schedule: [
    { time: "2:30", label: "Guests arrive", detail: "Chapel of St. Therese" },
    { time: "3:00", label: "Ceremony" },
    { time: "4:15", label: "Photographs & merienda", detail: "Chapel courtyard" },
    { time: "5:30", label: "Cocktails", detail: "The Garden Pavilion" },
    { time: "6:30", label: "Dinner & toasts" },
    { time: "8:00", label: "First dance, then everyone's" },
    { time: "11:00", label: "Last song" },
  ],

  note:
    "We have spent a long time imagining this day, and every version of it had you in it. Come as you are, stay as long as you like, and dance at least once.",

  stay: [
    {
      name: "Placeholder Hotel",
      detail: "Ten minutes from the pavilion. Mention our names for the group rate.",
    },
    {
      name: "Placeholder Bed & Breakfast",
      detail: "Walking distance from the chapel. Small, so book early.",
    },
  ],

  // RSVP: set `url` to a form link when ready. While empty, the reply card
  // says details will follow.
  rsvp: {
    by: "the first of May, 2027",
    url: "",
  },

  faq: [
    {
      q: "Can I bring a plus-one?",
      a: "Your invitation lists everyone we have saved a seat for. If you have a question about your party, message us directly.",
    },
    {
      q: "Are children welcome?",
      a: "We love your little ones, but the celebration is for adults, with the exception of our family's flower girls and ring bearer.",
    },
    {
      q: "Is there parking?",
      a: "Yes, at both the chapel and the pavilion. Attendants will guide you in.",
    },
    {
      q: "What about gifts?",
      a: "Your presence is the gift. If you would like to give something more, a gift table will be at the reception.",
    },
  ],

  // Optional background music. Put an .mp3 in /assets and set the path,
  // e.g. "assets/song.mp3". Leave empty to hide the music button.
  music: "",
};
