// The concerts I want to go to. One line per concert, in any order (the page sorts them by date).
//   artist: who's playing
//   city:   the town or city (used to plan the trip and find things to do)
//   venue:  optional
//   date:   "YYYY-MM-DD"
//   time:   optional, "HH:MM" (24-hour, local time where the concert is), e.g. "20:00" for 8pm
//   link:   the ticket page
//   country: optional two-letter code for concerts outside the UK, e.g. "IE", "BE", "FR"
// Delete the "sample: true" examples once real concerts are added.
window.CONCERTS = [
  { artist: "2Hollis & Lucy Bedroque", city: "Amsterdam", country: "NL", venue: "", date: "2027-04-10", time: "20:00", link: "https://concertful.com/event/1031470" },
  { artist: "Two Door Cinema Club", city: "Belfast", venue: "", date: "2027-01-24", link: "https://www.ticketmaster.ie/two-door-cinema-club-belfast-24-01-2027/event/380064B5E6921E15" },
  { artist: "Palace", city: "Dublin", country: "IE", venue: "", date: "2027-05-02", link: "https://www.ticketmaster.ie/palace-dublin-02-05-2027/event/18006528A38BB40B" },
  { artist: "Night Lovell", city: "London", venue: "", date: "2027-02-22", time: "19:30", link: "" },
  { artist: "Dominic Fike", city: "Brussels", country: "BE", venue: "", date: "2027-02-10", time: "18:30", link: "https://www.ticketmaster.be/event/comedy-tragedy-parody-dominic-fike-in-europe-tickets/896471594" },
  { artist: "Malcolm Todd", city: "Dublin", country: "IE", venue: "", date: "2027-02-24", link: "https://www.ticketmaster.ie/malcolm-todd-do-that-again-tour-dublin-24-02-2027/event/180065239B051922" },
  { artist: "Example Band", city: "Manchester", venue: "Albert Hall", date: "2027-02-13", time: "19:00", link: "https://www.skiddle.com", sample: true },
  { artist: "Another Example", city: "Brighton", venue: "Concorde 2", date: "2027-03-05", time: "19:30", link: "https://www.skiddle.com", sample: true },
  { artist: "Example Singer", city: "Glasgow", venue: "Barrowland Ballroom", date: "2027-04-17", time: "19:00", link: "https://www.skiddle.com", sample: true },
  { artist: "Placeholder Live", city: "London", venue: "O2 Academy Brixton", date: "2027-05-21", time: "19:00", link: "https://www.skiddle.com", sample: true }
];
