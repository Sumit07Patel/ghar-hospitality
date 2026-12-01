// All site content lives here. Edit this file to update the website.
// Leave a value as "" if it is not known yet: the site hides or softens it.

const FIRM = {
  name: "Ghar Hospitality",
  tagline: "Safe, comfortable PGs in Surat",
  intro: "Well-kept homes in prime locations, with CCTV, biometric entry and daily cleaning. Pick a PG to see photos and location.",
  logo: "",          // e.g. "assets/img/logo.png"
  phone: "",         // e.g. "+919876543210"  (TODO: from Sumit)
  whatsapp: "",      // digits with country code, e.g. "919876543210"  (TODO)
  email: "",         // TODO
  instagram: "",     // full URL (TODO)
  facebook: "",      // full URL (TODO)
  reviews: "",       // Google reviews link for the firm (TODO)
  rating: "",        // e.g. "4.8" — only the real Google rating (TODO)
  reviewCount: "",   // e.g. "35" — real count only (TODO)
};

const PGS = [
  {
    id: "vardan-living",
    name: "Vardan Living Girls PG",
    type: "Girls PG",   // shown as a tag on the card and page; "" if not a girls-only PG
    area: "Adajan",
    pitch: "Prime location on Anand Mahal Road, Adajan, close to daily needs, hospitals and BRTS.",
    locality: "Anand Mahal Road, near Neelkanth Society, Adajan",
    address: "Gail Tower, near Neelkanth Society, Anand Mahal Road, Palanpur Patia, Adajan, Surat 395009",
    mapQuery: "Gail Tower, Anand Mahal Road, Palanpur Patia, Adajan, Surat",
    facilities: ["wifi", "cleaning", "hotwater", "cctv", "biometric", "washer"],
    // Names only. Add distances once confirmed on the map.
    nearby: ["Adajan Patia", "Anand Mahal Road BRTS stop", "Palanpur Patia", "Shalby Hospital, Adajan", "Gujarat Gas Circle"],
    reviews: "",     // Google reviews / Maps listing URL (TODO)
    photos: [],      // e.g. ["assets/img/vardan/front.jpg", ...] (TODO)
    phone: "", whatsapp: "", // leave empty to use the firm's numbers
  },
  {
    id: "pg-1",
    name: "PG 1",        // TODO: real name from client
    type: "",                // TODO: e.g. "Girls PG", "Boys PG", "Co-living"
    area: "Surat",
    pitch: "Details for this PG are coming soon. Call us to know more.",
    address: "",
    mapQuery: "",
    facilities: [],          // TODO: confirm facilities
    nearby: [],
    reviews: "",
    photos: [],
    phone: "", whatsapp: "",
    placeholder: true,
  },
  {
    id: "pg-2",
    name: "PG 2",        // TODO: real name from client
    type: "",                // TODO: e.g. "Girls PG", "Boys PG", "Co-living"
    area: "Surat",
    pitch: "Details for this PG are coming soon. Call us to know more.",
    address: "",
    mapQuery: "",
    facilities: [],          // TODO: confirm facilities
    nearby: [],
    reviews: "",
    photos: [],
    phone: "", whatsapp: "",
    placeholder: true,
  },
];

const FACILITIES = {
  wifi:      { label: "100 Mbps Wi-Fi",            short: "100 Mbps Wi-Fi", icon: "wifi" },
  cleaning:  { label: "Daily room cleaning",       short: "Daily housekeeping", icon: "sparkle" },
  hotwater:  { label: "24/7 hot water",            short: "24/7 hot water", icon: "drop" },
  cctv:      { label: "CCTV security",             icon: "camera" },
  biometric: { label: "Biometric lock",            icon: "finger" },
  washer:    { label: "Washing machine for self-laundry", short: "Self-laundry", icon: "washer" },
};
