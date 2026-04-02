export const businessInfo = {
  name: "ADOL FOSTER HOME",
  description: "A very caring and comfy adult foster home",
  address: "3718 N. 53rd Street, Tampa, FL 33619",
  phoneDisplay: "813-252-5559",
  phoneHref: "tel:8132525559",
  email: "ADOLFOSTERHOME@GMAIL.COM",
  emailHref: "mailto:ADOLFOSTERHOME@GMAIL.COM",
  visitingHours: "24/7 scheduled visiting hours",
  visitingHoursHref:
    "mailto:ADOLFOSTERHOME@GMAIL.COM?subject=Schedule%20a%20Visit",
  language: "English only",
} as const;

export const navigationLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Why Choose Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
  { href: "#location", label: "Map" },
] as const;

export const heroHighlights = [
  {
    title: "Home-like comfort",
    description: "Warm shared spaces and quiet moments designed to feel easy.",
  },
  {
    title: "Respectful support",
    description: "Daily assistance centered on dignity, kindness, and patience.",
  },
  {
    title: "Welcoming atmosphere",
    description: "A calm Tampa setting where residents and families feel at home.",
  },
] as const;

export const aboutValues = [
  {
    title: "Comfort-first living",
    description: "Spaces and routines built to feel calm, familiar, and inviting.",
  },
  {
    title: "Personal attention",
    description:
      "Thoughtful support that respects each resident's pace, preferences, and dignity.",
  },
  {
    title: "Warm daily rhythms",
    description:
      "Shared meals, gentle routines, and caring conversation in a home-like setting.",
  },
] as const;

export const whyChooseCards = [
  {
    title: "Caring environment",
    description:
      "Residents are welcomed into a setting designed to feel safe, steady, and comfortable every day.",
  },
  {
    title: "Personalized attention",
    description:
      "Support is offered with patience and respect, keeping routines calm and centered on the individual.",
  },
  {
    title: "Welcoming setting",
    description:
      "Warm interiors, inviting shared spaces, and a peaceful atmosphere help the home feel genuinely lived in.",
  },
] as const;

export const serviceCards = [
  {
    title: "24/7 supervision & support",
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
    title: "Meals & nutrition",
    description:
      "Shared meals and snacks served in a calm residential setting that feels warm and familiar.",
  },
  {
    title: "Private/semi-private rooms",
    description:
      "Comfortable room options that support rest, privacy, and an easy daily rhythm.",
  },
  {
    title: "Transportation assistance",
    description:
      "Help coordinating transportation for appointments, errands, and planned outings.",
  },
] as const;

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    alt: "Sunlit living room with soft seating and warm neutral decor.",
    title: "Comfortable shared living area",
    caption: "A calm, bright setting for rest and conversation.",
    layoutClass: "gallery-card--wide",
  },
  {
    src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    alt: "Clean kitchen and dining space with natural light.",
    title: "Inviting dining space",
    caption: "A tidy place for meals, conversation, and daily routine.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    alt: "Peaceful bedroom with soft bedding and light tones.",
    title: "Peaceful bedroom feel",
    caption: "Restful rooms that support comfort and privacy.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    alt: "Welcoming residential exterior with tidy outdoor space.",
    title: "Warm residential exterior",
    caption: "A welcoming home presence in the Tampa area.",
    layoutClass: "gallery-card--tall",
  },
] as const;
