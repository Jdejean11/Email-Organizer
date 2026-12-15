// After editing this file, change the "?v=" date in solution.html so browsers load the new version.
// The concerts I want to go to. One line per concert, in any order (the page sorts them by date).
//   artist: who's playing
//   city:   the town or city (used to plan the trip and find things to do)
//   venue:  optional
//   date:   "YYYY-MM-DD"
//   time:   optional, "HH:MM" (24-hour, local time where the concert is), e.g. "20:00" for 8pm
//   link:   the ticket page
//   country: optional two-letter code for concerts outside the UK, e.g. "IE", "BE", "FR"
window.CONCERTS = [
  { artist: "2Hollis & Lucy Bedroque", city: "Amsterdam", country: "NL", venue: "", date: "2027-04-10", time: "20:00", link: "https://concertful.com/event/1031470" },
  { artist: "Two Door Cinema Club", city: "Belfast", venue: "", date: "2027-01-24", link: "https://www.ticketmaster.ie/two-door-cinema-club-belfast-24-01-2027/event/380064B5E6921E15" },
  { artist: "Palace", city: "Dublin", country: "IE", venue: "3Olympia Theatre", date: "2027-05-02", time: "18:00", link: "https://www.ticketmaster.ie/palace-dublin-02-05-2027/event/18006528A38BB40B" },
  { artist: "Night Lovell", city: "London", venue: "", date: "2027-02-22", time: "19:30", link: "https://www.ticketmaster.co.uk/night-lovell-london-22-02-2027/event/1F006538BE0146AD" },
  { artist: "Dominic Fike", city: "Brussels", country: "BE", venue: "", date: "2027-02-10", time: "18:30", link: "https://www.ticketmaster.be/event/comedy-tragedy-parody-dominic-fike-in-europe-tickets/896471594" },
  { artist: "Malcolm Todd", city: "Dublin", country: "IE", venue: "3Arena", date: "2027-02-24", link: "https://www.ticketmaster.ie/malcolm-todd-do-that-again-tour-dublin-24-02-2027/event/180065239B051922" }
];

// My own picks for a city's trip plans. "add" places come first in the plan;
// "hide" removes a kind of place (e.g. "Theatre", "Church") or a place by its exact name.
// "swapDays: true" puts the "add" places on day 2 instead of day 1.
window.CITY_PLACES = {
  Dublin: {
    add: [
      { title: "Guinness Storehouse", wiki: "Guinness Storehouse", kind: "Brewery" },
      { title: "The Black Forge Inn", kind: "Pub", desc: "Pub in Dublin" }
    ],
    hide: ["Theatre", "Church", "National Concert Hall"],
    swapDays: true   // other sights on day 1, my picks above on day 2
  }
};
