// Mobile apps and product design for the Applications and Software portfolio.
// Screens are real captures from each app, with the phone status bar cropped.
// An app with no screens yet is left out of the page until they arrive.

const screens = (slug, n) => Array.from({ length: n }, (_, i) => `/images/apps/${slug}-${i + 1}.webp`);

export const apps = [
  {
    slug: "maacubs",
    name: "MaaCubs",
    sector: "Mother and baby healthcare",
    kind: "Android app",
    accent: "#6b46c8",
    tint: "#efe9fb",
    summary:
      "A doctor-led care app for families planning a baby, expecting one or raising one, with tracking, a health library and online consultations in one place.",
    built: [
      "Care journeys chosen at sign-up",
      "Cycle and pregnancy tracking",
      "Fertility, diet and wellness library",
      "Doctor consultations by specialty and language",
    ],
    platforms: ["Android", "Doctor consultations"],
    link: { href: "https://www.maacubs.com/", label: "maacubs.com" },
    category: "MedicalApplication",
    screens: screens("maacubs", 5),
    // what each screen shows, in order
    alts: [
      "MaaCubs welcome screen: your pregnancy journey starts here",
      "MaaCubs care journey screen: planning for baby, pregnancy care, baby and child care, doctor consultation",
      "MaaCubs fertility library screen: yoga, diet and nutrition, fertility education and wellness",
      "MaaCubs doctor consultation screen: doctors by specialty and consultation language",
      "MaaCubs welcome screen: track growth and stay vaccinated",
    ],
  },
  {
    slug: "achievam",
    name: "Achievam",
    sector: "Exam preparation",
    kind: "Android app",
    accent: "#1f3a8a",
    tint: "#e8edfa",
    summary:
      "A test-series app for students preparing for school boards, CUET and competitive exams, with practice papers organised by class, subject and exam.",
    built: [
      "Test series by exam and class",
      "Chapter-wise practice papers",
      "Instructor and category browsing",
      "Email, mobile and Google sign-in",
    ],
    platforms: ["Android", "Google Play"],
    link: { href: "https://play.google.com/store/apps/details?id=com.achievam.scholar", label: "Google Play" },
    category: "EducationalApplication",
    screens: screens("achievam", 5),
    alts: [
      "Achievam exam preparation app home screen: exam categories and top test series",
      "Achievam all categories screen: history, geography, physics, biology, science, chemistry, Hindi and English",
      "Achievam CBSE Board test series screen with chapter-wise practice papers",
      "Achievam test paper screen: Data Handling for Class 6, with total time, marks and instructions",
      "Achievam exam preparation app login screen: email, mobile and Google sign-in",
    ],
  },
  {
    slug: "pokhara",
    name: "Pokhara Food Delivery",
    sector: "Food delivery",
    kind: "Android app",
    accent: "#d71f26",
    tint: "#fdeceb",
    summary:
      "A food delivery app for Pokhara, Nepal, where people browse more than 80 local restaurants, see each one’s delivery time and minimum order, and order to their door.",
    built: [
      "Restaurants near you, with ratings and open status",
      "Deals of the day and featured restaurants",
      "Delivery time, minimum order and map for each",
      "Cart, sign-in and account",
    ],
    platforms: ["Android", "Food delivery"],
    link: { href: "https://www.pokharafooddelivery.com/", label: "pokharafooddelivery.com" },
    category: "ShoppingApplication",
    screens: screens("pokhara", 5),
    alts: [
      "Pokhara Food Delivery home screen: deals of the day and 84 restaurants near you",
      "Pokhara Food Delivery restaurant list with ratings, delivery time, minimum order and open status",
      "Pokhara Food Delivery featured restaurants in Lakeside with ratings and delivery times",
      "Pokhara Food Delivery restaurant list with featured places, delivery times and map links",
      "Pokhara Food Delivery login screen with email and password",
    ],
  },
].filter((a) => a.screens.length);

// Product design shown from the Figma file; added once the frames are exported.
export const designs = [];
