// Central content for the ADOL GROUP SERVICES PARTNERS website.
// Update wording, locations, services, gallery, and FAQ entries here.

export const organization = {
  brand: "ADOL GROUP SERVICES PARTNERS",
  legalName: "Adol Group Services LLC",
  shortDescription:
    "Caring adult foster homes serving the Tampa Bay area, with the same trusted standard of care at every location.",
  phoneDisplay: "813-252-5559",
  phoneHref: "tel:8132525559",
  email: "ADOLFOSTERHOME@GMAIL.COM",
  emailHref: "mailto:ADOLFOSTERHOME@GMAIL.COM",
  visitingNote: "Visits are scheduled in advance.",
} as const;

export type Location = {
  id: "adol" | "good-seed";
  name: string;
  city: string;
  region: string;
  address: string;
  shortDescription: string;
  subsidiaryNote?: string;
  mapsEmbedSrc: string;
  directionsHref: string;
  inquirySubject: string;
};

function buildDirections(address: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    address,
  )}`;
}

function buildEmbed(address: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

export const locations: Location[] = [
  {
    id: "adol",
    name: "ADOL FOSTER HOME",
    city: "Tampa",
    region: "Florida",
    address: "3718 N. 53rd Street, Tampa, FL 33619",
    shortDescription:
      "A caring adult foster home location serving families in Tampa.",
    mapsEmbedSrc: buildEmbed("3718 N. 53rd Street, Tampa, FL 33619"),
    directionsHref: buildDirections("3718 N. 53rd Street, Tampa, FL 33619"),
    inquirySubject:
      "mailto:ADOLFOSTERHOME@GMAIL.COM?subject=Inquiry%20about%20ADOL%20FOSTER%20HOME%20(Tampa)",
  },
  {
    id: "good-seed",
    name: "GOOD SEED FOSTER HOME",
    city: "Brandon",
    region: "Florida",
    address: "710 S. Kings Avenue, Brandon, FL 33511",
    shortDescription:
      "A caring adult foster home location serving families in Brandon.",
    subsidiaryNote: "A subsidiary of Adol Group Services LLC",
    mapsEmbedSrc: buildEmbed("710 S. Kings Avenue, Brandon, FL 33511"),
    directionsHref: buildDirections("710 S. Kings Avenue, Brandon, FL 33511"),
    inquirySubject:
      "mailto:ADOLFOSTERHOME@GMAIL.COM?subject=Inquiry%20about%20GOOD%20SEED%20FOSTER%20HOME%20(Brandon)",
  },
];

export const navigationLinks = [
  { href: "#locations", label: "Locations" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#maps", label: "Maps" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const heroHighlights = [
  {
    title: "Two locations",
    description: "Homes in Tampa and Brandon, both under the same organization.",
  },
  {
    title: "Same standard of care",
    description: "The same warm, attentive support at every location.",
  },
  {
    title: "Home-like comfort",
    description: "Calm, welcoming spaces that feel personal rather than clinical.",
  },
] as const;

export const aboutValues = [
  {
    title: "Comfort-first living",
    description:
      "Spaces and routines built to feel calm, familiar, and inviting.",
  },
  {
    title: "Personal attention",
    description:
      "Thoughtful support that respects each resident's pace, preferences, and dignity.",
  },
  {
    title: "Warm daily rhythms",
    description:
      "Shared meals, gentle routines, and caring conversation in a true home setting.",
  },
] as const;

export const serviceCards = [
  {
    title: "24/7 supervision and support",
    description:
      "Steady day-and-night support that helps residents feel safe, comfortable, and cared for.",
  },
  {
    title: "Personal care assistance",
    description:
      "Respectful help with everyday routines while honoring comfort, privacy, and dignity.",
  },
  {
    title: "Medication management",
    description:
      "Organized support for medication routines in line with each resident's care plan.",
  },
  {
    title: "Meals and nutrition",
    description:
      "Shared meals and snacks served in a calm setting that feels warm and familiar.",
  },
  {
    title: "Private or semi-private rooms",
    description:
      "Comfortable room options that support rest, privacy, and an easy daily rhythm.",
  },
  {
    title: "Transportation assistance",
    description:
      "Help coordinating transportation for appointments, errands, and planned outings.",
  },
] as const;

// Gallery photos grouped by location.
// Use local, client-approved photos only.
// Suggested folders:
//   /public/images/adol-foster-home/
//   /public/images/good-seed-foster-home/
export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

export const gallery: Record<Location["id"], GalleryImage[]> = {
  adol: [
    {
      src: "/images/adol-foster-home/exterior-front.jpg",
      alt: "Front exterior of ADOL FOSTER HOME at 3718 N. 53rd Street, Tampa.",
      title: "Front of the home",
      caption: "A familiar Tampa residential street.",
    },
    {
      src: "/images/adol-foster-home/exterior-street-view.jpg",
      alt: "Covered porch view from ADOL FOSTER HOME looking toward a tree-lined Tampa street.",
      title: "Quiet street view",
      caption: "A calm view from the front porch.",
    },
    {
      src: "/images/adol-foster-home/open-floor-plan.jpg",
      alt: "Open floor plan with dining area, kitchen, and seating at ADOL FOSTER HOME in Tampa.",
      title: "Open shared spaces",
      caption: "Connected dining, kitchen, and seating areas.",
    },
    {
      src: "/images/adol-foster-home/open-living-kitchen.jpg",
      alt: "Living room with sofa next to the kitchen breakfast bar at ADOL FOSTER HOME in Tampa.",
      title: "Living and kitchen view",
      caption: "Comfortable seating just off the kitchen.",
    },
    {
      src: "/images/adol-foster-home/living-room.jpg",
      alt: "Living room with TV stand, framed artwork, and a couch at ADOL FOSTER HOME in Tampa.",
      title: "Shared living room",
      caption: "A relaxed setting for time together.",
    },
    {
      src: "/images/adol-foster-home/kitchen.jpg",
      alt: "Kitchen with white cabinets, refrigerator, and stove at ADOL FOSTER HOME in Tampa.",
      title: "Home kitchen",
      caption: "A bright kitchen used for daily meals.",
    },
    {
      src: "/images/adol-foster-home/dining-nook.jpg",
      alt: "Dining nook with round table and chairs near the kitchen at ADOL FOSTER HOME in Tampa.",
      title: "Dining nook",
      caption: "A small dining area for shared meals.",
    },
    {
      src: "/images/adol-foster-home/bedroom-semi-private.jpg",
      alt: "Bedroom with two single beds and a shared nightstand at ADOL FOSTER HOME in Tampa.",
      title: "Semi-private bedroom",
      caption: "A semi-private room option.",
    },
    {
      src: "/images/adol-foster-home/bedroom-purple.jpg",
      alt: "Bedroom with a single bed, TV, and tile floor at ADOL FOSTER HOME in Tampa.",
      title: "Private bedroom",
      caption: "A private room option for rest.",
    },
    {
      src: "/images/adol-foster-home/bathroom-vanity.jpg",
      alt: "Bathroom with vanity, sink, mirror, and shower at ADOL FOSTER HOME in Tampa.",
      title: "Shared bathroom",
      caption: "A clean, well-kept shared bathroom.",
    },
    {
      src: "/images/adol-foster-home/bathroom-second.jpg",
      alt: "Second bathroom with vanity, mirror, and shower at ADOL FOSTER HOME in Tampa.",
      title: "Second bathroom",
      caption: "An additional bathroom in the home.",
    },
    {
      src: "/images/adol-foster-home/laundry.jpg",
      alt: "On-site laundry area with washer and dryer at ADOL FOSTER HOME in Tampa.",
      title: "On-site laundry",
      caption: "Washer and dryer for day-to-day use.",
    },
  ],
  "good-seed": [
    {
      src: "/images/good-seed-foster-home/exterior-front-entrance.jpg",
      alt: "Front entrance of GOOD SEED FOSTER HOME in Brandon, with a covered porch and bench seating.",
      title: "Front entrance",
      caption: "A welcoming covered entry to the Brandon home.",
    },
    {
      src: "/images/good-seed-foster-home/living-room.jpg",
      alt: "Living room with a sectional sofa and TV at GOOD SEED FOSTER HOME in Brandon.",
      title: "Shared living room",
      caption: "A comfortable space for relaxing and time together.",
    },
    {
      src: "/images/good-seed-foster-home/kitchen-dining.jpg",
      alt: "Kitchen and dining area with stainless appliances at GOOD SEED FOSTER HOME in Brandon.",
      title: "Kitchen and dining area",
      caption: "A clean, open kitchen and dining space for daily meals.",
    },
    {
      src: "/images/good-seed-foster-home/lounge-area.jpg",
      alt: "Lounge area with sofa, coffee table, and TV at GOOD SEED FOSTER HOME in Brandon.",
      title: "Lounge area",
      caption: "A calm shared lounge for quiet time together.",
    },
    {
      src: "/images/good-seed-foster-home/bedroom-twin.jpg",
      alt: "Twin bed with floral bedding and a louvered closet at GOOD SEED FOSTER HOME in Brandon.",
      title: "Restful bedroom",
      caption: "A simple, restful bedroom with closet storage.",
    },
    {
      src: "/images/good-seed-foster-home/bedroom-floral.jpg",
      alt: "Bedroom with a floral comforter, accent chair, and decorative rug at GOOD SEED FOSTER HOME in Brandon.",
      title: "Bedroom with sitting chair",
      caption: "A bedroom with a comfortable sitting chair nearby.",
    },
    {
      src: "/images/good-seed-foster-home/bedroom-window.jpg",
      alt: "Bedroom with a window, ceiling fan, and decorative rug at GOOD SEED FOSTER HOME in Brandon.",
      title: "Bright bedroom",
      caption: "A bedroom with natural light and a ceiling fan.",
    },
    {
      src: "/images/good-seed-foster-home/bathroom.jpg",
      alt: "Bathroom with shower, vanity, and decorative rugs at GOOD SEED FOSTER HOME in Brandon.",
      title: "Shared bathroom",
      caption: "A clean, well-kept shared bathroom.",
    },
  ],
};

export const faqItems = [
  {
    question: "Do you have more than one location?",
    answer:
      "Yes. We currently have two foster home locations: ADOL FOSTER HOME in Tampa and GOOD SEED FOSTER HOME in Brandon.",
  },
  {
    question: "Are the services the same at both locations?",
    answer:
      "Yes. Both locations are committed to the same standard of care, comfort, and quality service.",
  },
  {
    question: "How do I know which location is right for my loved one?",
    answer:
      "The best next step is to contact us. We can answer your questions, talk through your needs, and help you learn more about each home.",
  },
  {
    question: "Can I schedule a visit at either location?",
    answer:
      "Yes. Visits are scheduled in advance so we can make sure someone is available to welcome you and answer your questions.",
  },
] as const;
