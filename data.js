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
  // Temporary: Sumit's inbox. Change to the client's email later.
  visitEmail: "sumitpatel7103@gmail.com",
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
    type: "",           // shown as a tag on the card and page; "" if not a girls-only PG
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
    type: "",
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
    pitch: "Prime location on Anand Mahal Road, Adajan, close to daily needs, hospitals and BRTS.",
    locality: "Anand Mahal Road, near Neelkanth Society, Adajan",
    address: "Gail Tower, near Neelkanth Society, Anand Mahal Road, Palanpur Patia, Adajan, Surat 395009",
    mapQuery: "Gail Tower, Anand Mahal Road, Palanpur Patia, Adajan, Surat",
    facilities: ["wifi", "cleaning", "hotwater", "cctv", "biometric", "washer"],
    highlights: [],
    // Names only. Add distances once confirmed on the map.
    nearby: ["Adajan Patia", "Anand Mahal Road BRTS stop", "Palanpur Patia", "Shalby Hospital, Adajan", "Gujarat Gas Circle"],
    reviews: "",     // Google reviews / Maps listing URL (TODO)
    photos: [],      // TODO: photos from client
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

// Resident reviews shown on the home page.
// sample: true = DEMO reviews written for the client preview. They are hidden on the live
// domain (see LIVE_HOSTS). Replace with real Google reviews, then set sample: false.
const REVIEWS = {
  sample: true,
  title: "Our trusted residents",
  items: [
    { name: "Priya S.", role: "Student", pg: "vardan-living", stars: 5,
      text: "My parents were worried about me moving to Surat alone. After visiting Vardan Living with them, they were relaxed. Biometric entry, CCTV and the rooms are cleaned every day." },
    { name: "Rohit M.", role: "Working professional", pg: "vistara-living", stars: 5,
      text: "Having my own bathroom was the main reason I picked Vistara Living. Hot water is always there and the Wi-Fi is good enough for my work calls." },
    { name: "Ankit P.", role: "Student", pg: "apna-ghar", stars: 5,
      text: "Apna Ghar is peaceful and feels like home. Getting to college and the market is easy from Gujarat Gas Circle." },
    { name: "Sneha R.", role: "Working professional", pg: "vardan-living", stars: 5,
      text: "Fast Wi-Fi, a washing machine for my own laundry, and the team picks up when you call. Exactly what I needed after a long day." },
    { name: "Karan D.", role: "Student", pg: "vistara-living", stars: 4,
      text: "Clean rooms and a lovely view of Badrinarayan Temple from the building. I'd recommend visiting first like I did." },
    { name: "Meera J.", role: "Working professional", pg: "apna-ghar", stars: 5,
      text: "Bright, comfortable room and a quiet building. The staff are friendly and sort things out quickly whenever I call." },
  ],
};
const LIVE_HOSTS = ["gharhospitality.in", "www.gharhospitality.in"];
