// All site content lives here. Edit this file to update the website.
// Leave a value as "" if it is not known yet: the site hides or softens it.

const FIRM = {
  name: "Ghar Hospitality",
  tagline: "More than a PG, a place to call home",
  intro: "Comfortable, safe PGs in Surat for students and working professionals. Feel at home, even when you're away from home.",
  logo: "",          // e.g. "assets/img/logo.png"
  phone: "+91 97267 80061",
  whatsapp: "919726780061",   // digits with country code
  email: "",         // shown in the footer (TODO: client's email)
  // "Book a visit" form requests are emailed here (via formsubmit.co).
  visitEmail: "booking@gharhospitality.in",
  instagram: "https://www.instagram.com/gharhospitality/",
  facebook: "",      // full URL (TODO)
  reviews: "",       // Google reviews link for the firm (TODO)
  rating: "",        // e.g. "4.8" — only the real Google rating (TODO)
  reviewCount: "",   // e.g. "35" — real count only (TODO)
  // "Why choose us" points (from the owner's message)
  why: [
    ["home", "Comfortable living spaces", "Clean, bright rooms that feel like home."],
    ["pin", "Convenient locations", "Close to major places in Adajan and around Surat."],
    ["shield", "Security-focused", "CCTV and biometric locks at our PGs."],
    ["users", "For students and professionals", "Room options to suit your budget and lifestyle."],
    ["sparkle", "Freedom and flexibility", "Live your way, on your own terms."],
    ["phone", "Dedicated support", "A team you can call or WhatsApp for help."],
  ],
};

const PGS = [
  {
    id: "vistara-living",
    name: "Vistara Living",
    type: "Boys PG",    // shown as a tag on the card and page
    area: "Adajan Char Rasta",
    pitch: "Rooms with their own toilet and bathroom near Adajan Char Rasta, with a direct view of Badrinarayan Temple.",
    locality: "Near Adajan Char Rasta, Surat",
    address: "Near Adajan Char Rasta, Adajan, Surat",
    mapQuery: "Adajan Char Rasta, Surat",
    facilities: ["attached", "hotwater", "wifiStd", "cctv", "biometric"],
    highlights: ["Direct view of Badrinarayan Temple"],
    nearby: ["Adajan Char Rasta", "Badrinarayan Temple"],
    reviews: "",
    photos: ["Images/Vistara/OutsideView.jpeg", "Images/Vistara/2.jpeg", "Images/Vistara/3.jpeg", "Images/Vistara/1.jpeg",
             "Images/Vistara/4.jpeg", "Images/Vistara/5.jpeg", "Images/Vistara/6.jpeg"],
    phone: "", whatsapp: "", // leave empty to use the firm's numbers
  },
  {
    id: "apna-ghar",
    name: "Apna Ghar PG",
    type: "Boys PG",
    area: "Gujarat Gas Circle",
    pitch: "Comfortable rooms in a peaceful, homely place near Gujarat Gas Circle, well connected to major locations.",
    locality: "Near Gujarat Gas Circle, Surat",
    address: "Near Gujarat Gas Circle, Adajan, Surat",
    mapQuery: "Gujarat Gas Circle, Surat",
    facilities: [],
    highlights: ["Comfortable rooms", "Good connectivity", "Peaceful, homely place", "For students and professionals"],
    nearby: ["Gujarat Gas Circle"],
    reviews: "",
    photos: ["Images/ApnaGhar/3.jpeg", "Images/ApnaGhar/1.jpeg", "Images/ApnaGhar/2.jpeg", "Images/ApnaGhar/4.jpeg",
             "Images/ApnaGhar/5.jpeg", "Images/ApnaGhar/6.jpeg"],
    phone: "", whatsapp: "",
  },
  {
    id: "vardan-living",
    name: "Vardan Living Girls PG",
    type: "Girls PG",
    area: "Adajan",
    pitch: "Near Prime Arcade on Anand Mahal Road, Adajan, close to daily needs, hospitals and BRTS.",
    locality: "Anand Mahal Road, near Neelkanth Society, Adajan",
    address: "Gail Tower, near Neelkanth Society, Anand Mahal Road, Palanpur Patia, Adajan, Surat 395009",
    mapQuery: "Gail Tower, Anand Mahal Road, Palanpur Patia, Adajan, Surat",
    facilities: ["wifi", "cleaning", "hotwater", "cctv", "biometric", "washer"],
    highlights: [],
    // Names only. Add distances once confirmed on the map.
    nearby: ["Adajan Patia", "Anand Mahal Road BRTS stop", "Palanpur Patia", "Shalby Hospital, Adajan", "Gujarat Gas Circle"],
    reviews: "",     // Google reviews / Maps listing URL (TODO)
    photos: ["Images/Vardan/1.jpeg", "Images/Vardan/2.jpeg", "Images/Vardan/3.jpeg", "Images/Vardan/4.jpeg",
             "Images/Vardan/5.jpeg", "Images/Vardan/6.jpeg", "Images/Vardan/7.jpeg"],
    phone: "", whatsapp: "",
  },
  {
    id: "new-pg",
    placeholder: true,
    soon: true,        // card gets the "Coming soon" look
    name: "Our newest PG",
    type: "",
    area: "TGB Circle",
    pitch: "Our newest PG, opening soon near TGB Circle, LP Savani Road, Surat. Details coming soon.",
    locality: "Near TGB Circle, LP Savani Road, Surat",
    address: "",
    mapQuery: "TGB Circle, LP Savani Road, Surat",
    facilities: [],
    highlights: ["Opening soon"],
    nearby: ["TGB Circle", "LP Savani Road"],
    reviews: "",
    photos: ["Images/commingSoon.jpeg"],
    phone: "", whatsapp: "",
  },
];

const FACILITIES = {
  attached:  { label: "Personal toilet & bathroom in every room", short: "Own bathroom", icon: "drop" },
  wifi:      { label: "100 Mbps Wi-Fi",            short: "100 Mbps Wi-Fi", icon: "wifi" },
  wifiStd:   { label: "Wi-Fi",                     icon: "wifi" },
  cleaning:  { label: "Daily room cleaning",       short: "Daily housekeeping", icon: "sparkle" },
  hotwater:  { label: "24/7 hot water",            short: "24/7 hot water", icon: "drop" },
  cctv:      { label: "CCTV security",             icon: "camera" },
  biometric: { label: "Biometric lock",            icon: "finger" },
  washer:    { label: "Washing machine for self-laundry", short: "Self-laundry", icon: "washer" },
};

// Resident reviews shown on the home page (real residents, given by Sumit 2026-12-02).
// sample: true would hide them on the live domain (see LIVE_HOSTS).
// Optional per review: role, pg (PG id), stars (1-5). Leave out what isn't known.
const REVIEWS = {
  sample: false,
  title: "Our trusted residents",
  items: [
    { name: "Rohan Sharma",
      text: "Clean rooms, reliable Wi-Fi for remote work, and the food actually tastes homemade. Moved to the city last month and settling in was completely hassle-free." },
    { name: "Ananya Iyer",
      text: "Super safe neighborhood with zero unnecessary curfew drama. The housekeeping staff is prompt, and having laundry and meals sorted saves me hours every week." },
    { name: "Karthik Nair",
      text: "Great value for the rent—no hidden charges or deposit headaches when shifting. Close enough to the metro and tech park that my daily commute is barely ten minutes." },
    { name: "Priya Deshmukh",
      text: "Spacious, well-ventilated rooms and very responsive management. Whenever there's a minor maintenance issue, it gets fixed the same day without needing constant follow-ups." },
  ],
};
const LIVE_HOSTS = ["gharhospitality.in", "www.gharhospitality.in"];
