export const businessInfo = {
  name: "ADOL GROUP SERVICES PARTNERS",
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
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#get-started", label: "Get Started" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const heroHighlights = [
  {
    icon: "🏠",
    title: "It feels like home",
    description: "Cozy shared spaces where people can relax, visit, and just be themselves.",
  },
  {
    icon: "🤝",
    title: "Help when you need it",
    description: "Hands-on support with everyday tasks — done with patience and kindness.",
  },
  {
    icon: "🌿",
    title: "A calm, friendly place",
    description: "A quiet Tampa neighborhood where residents and families always feel welcome.",
  },
] as const;

export const aboutValues = [
  {
    title: "Comfort comes first",
    description:
      "We want every part of the home, from the rooms to the daily routine, to feel calm, comfortable, and welcoming.",
  },
  {
    title: "We pay attention",
    description:
      "Every resident is different, and we take the time to understand what each person needs and what helps them feel supported.",
  },
  {
    title: "Good days, every day",
    description:
      "We believe daily life should feel peaceful and enjoyable, with good meals, kind conversation, and a relaxed atmosphere.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  SERVICES                                                          */
/*  REPLACE WITH FINAL SERVICES — Update titles and descriptions      */
/*  below when the client confirms the final service offerings.       */
/* ------------------------------------------------------------------ */
export const serviceCards = [
  {
    icon: "🛡️",
    title: "24/7 supervision & support",
    description:
      "Support is available at all times so residents can feel safe, comfortable, and cared for throughout the day.",
  },
  {
    icon: "🤝",
    title: "Personal care assistance",
    description:
      "We provide help with daily personal care in a way that respects each resident's comfort, privacy, and dignity.",
  },
  {
    icon: "💊",
    title: "Medication management",
    description:
      "We help residents stay on track with their medications and make sure their care routine is followed properly.",
  },
  {
    icon: "🍽️",
    title: "Meals & nutrition",
    description:
      "Residents enjoy home-style meals and snacks in a setting that feels warm, familiar, and comfortable.",
  },
  {
    icon: "🛏️",
    title: "Private & semi-private rooms",
    description:
      "Our rooms are clean, comfortable, and designed to give residents space to rest and feel at ease.",
  },
  {
    icon: "🚗",
    title: "Transportation assistance",
    description:
      "We help make transportation easier for appointments, errands, and other important needs.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  WHY FAMILIES CHOOSE US                                            */
/* ------------------------------------------------------------------ */
export const whyChooseCards = [
  {
    icon: "❤️",
    title: "People truly care here",
    description:
      "The people in this home care deeply about the residents and work hard to create a kind and supportive environment.",
  },
  {
    icon: "🌟",
    title: "Real, personal attention",
    description:
      "Because our home is smaller, we are able to give each resident more personal care and attention.",
  },
  {
    icon: "🏡",
    title: "It feels like a real home",
    description:
      "Our goal is to create a space that feels warm, peaceful, and welcoming from the moment you walk in.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Families are always welcome",
    description:
      "We want families to feel involved, informed, and comfortable staying connected with their loved ones.",
  },
  {
    icon: "🕐",
    title: "Visit anytime",
    description:
      "We offer 24/7 scheduled visiting hours so families have the flexibility to visit at times that work best for them.",
  },
  {
    icon: "🤲",
    title: "Treated with dignity, always",
    description:
      "Every resident is treated with kindness, respect, and the level of care we would want for our own loved ones.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  MISSION & VALUES                                                  */
/* ------------------------------------------------------------------ */
export const missionValues = [
  { icon: "💛", label: "Dignity" },
  { icon: "🛡️", label: "Safety" },
  { icon: "🏠", label: "Comfort" },
  { icon: "🤝", label: "Respect" },
  { icon: "🌻", label: "Compassion" },
] as const;

/* ------------------------------------------------------------------ */
/*  HOW TO GET STARTED                                                */
/* ------------------------------------------------------------------ */
export const getStartedSteps = [
  {
    step: "1",
    title: "Give Us a Call",
    description:
      "Call us or send us a message anytime. We are happy to answer your questions and help you learn more about the home.",
  },
  {
    step: "2",
    title: "Come See the Home",
    description:
      "Schedule a visit to see the home, walk through the space, and get a better sense of the environment.",
  },
  {
    step: "3",
    title: "Move In When You're Ready",
    description:
      "When the time feels right, we will help guide you through the next steps and make the transition as smooth as possible.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  FAQ                                                               */
/* ------------------------------------------------------------------ */
export const faqItems = [
  {
    question: "What kind of home is this?",
    answer:
      "We're a licensed adult foster home in Tampa, Florida. Think of it as a small, comfortable house where adults who need daily help can live with around-the-clock support. It's not a big facility — it's a real home.",
  },
  {
    question: "Who can live here?",
    answer:
      "Our home is for adults who need help with things like personal care, medication, meals, and daily routines. If you're not sure whether it's the right fit, just give us a call and we can talk it through together.",
  },
  {
    question: "Can I come visit before making a decision?",
    answer:
      "Of course. We actually encourage it. We offer 24/7 scheduled visits — just call us at 813-252-5559 or email ADOLFOSTERHOME@GMAIL.COM and we'll set up a time that works for you.",
  },
  {
    question: "Where exactly is the home?",
    answer:
      "We're at 3718 N. 53rd Street, Tampa, FL 33619. It's a quiet residential neighborhood, easy to get to from most parts of Tampa.",
  },
  {
    question: "What's the best way to get more information?",
    answer:
      "Honestly, the best thing to do is call us at 813-252-5559. We can answer your questions, tell you about availability, and help you figure out if this is the right place for your loved one.",
  },
  {
    question: "What does a normal day look like here?",
    answer:
      "It's pretty relaxed. Residents wake up at their own pace, enjoy home-cooked meals together, get help with whatever they need, and spend time in the common areas or their rooms. There's no rigid schedule — just a comfortable, steady rhythm.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  GALLERY — Real photos of the home                                 */
/* ------------------------------------------------------------------ */
export const galleryImages = [
  {
    src: "/photos/open-living.jpg",
    alt: "Open-plan living area with dining table, kitchen, and comfortable couch.",
    title: "Living & dining area",
    caption: "Where residents eat, relax, and spend time together.",
    layoutClass: "gallery-card--wide",
  },
  {
    src: "/photos/kitchen.jpg",
    alt: "Full kitchen with white cabinets, stove, and 'Let all that you do be done in love' sign.",
    title: "Kitchen",
    caption: "Home-cooked meals prepared fresh every day.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/bedroom-shared.jpg",
    alt: "Semi-private bedroom with two beds, nightstands, and wall art.",
    title: "Shared bedroom",
    caption: "Comfortable beds, nightstands, and personal touches.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/living-room-tv.jpg",
    alt: "Living room with large TV, couch, and cozy rug.",
    title: "Living room",
    caption: "A comfy spot to watch TV and unwind.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/dining-area.jpg",
    alt: "Dining area with round table, chairs, and board games nearby.",
    title: "Dining area",
    caption: "Shared meals and games around the table.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/bedroom-tv.jpg",
    alt: "Private bedroom with bed, personal TV, and tile floors.",
    title: "Private room",
    caption: "Each room has space for personal belongings and a TV.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/bathroom-blue.jpg",
    alt: "Clean bathroom with blue vanity, mirror, and shower.",
    title: "Bathroom",
    caption: "Clean, well-maintained bathrooms.",
    layoutClass: "gallery-card--standard",
  },
  {
    src: "/photos/exterior-front.jpg",
    alt: "Front exterior of the home at 3718 N. 53rd Street, Tampa.",
    title: "The home",
    caption: "Our house on a quiet Tampa street.",
    layoutClass: "gallery-card--wide",
  },
] as const;
