/**
 * CLIENTS DATA FILE
 * ─────────────────────────────────────────────────────────────────────────────
 * This is the single source of truth for all dental clinic websites.
 * Each client object maps to a unique Vercel deployment at /{slug}
 *
 * TO ADD A NEW CLIENT:
 *   1. Duplicate the example object below
 *   2. Fill in all fields
 *   3. Push to GitHub → Vercel auto-rebuilds
 *
 * LOGO: Use an absolute HTTPS URL or a path relative to /public (e.g. "/logos/abc.svg")
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const clients = [
  {
    slug: "brighton-dental",
    name: "Brighton Dental Group",
    tagline: "Where Smiles Are Crafted with Precision",
    heroSubtitle: "Advanced dental care for the whole family — implants, cosmetics, general dentistry, and more. Accepting new patients in Brighton.",
    phone: "(604) 555-0192",
    email: "hello@brightondentalgroup.com",
    address: "1245 Marine Drive, Suite 300",
    city: "Vancouver",
    province: "BC",
    postalCode: "V7T 1A1",
    mapUrl: "https://maps.google.com/?q=1245+Marine+Drive+Vancouver+BC",
    appointmentUrl: "https://calendly.com/brighton-dental",
    logo: "/logos/brighton-dental.svg",
    logoText: "Brighton Dental Group",
    primaryColor: "#1a6b8a",
    accentColor: "#d4af37",
    hours: {
      monday: "8:00 AM – 5:00 PM",
      tuesday: "8:00 AM – 5:00 PM",
      wednesday: "8:00 AM – 7:00 PM",
      thursday: "8:00 AM – 5:00 PM",
      friday: "8:00 AM – 4:00 PM",
      saturday: "9:00 AM – 2:00 PM",
      sunday: "Closed",
    },
    heroImage: 'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f27888032865e20aa0fbea.png',
    aboutImage: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=900&q=85&auto=format&fit=crop",
    aboutText: "Brighton Dental Group has been serving the Vancouver community for over 15 years. Our team of experienced dental professionals is dedicated to providing personalized, compassionate care using the latest technology and techniques.",
    yearsInBusiness: 15,
    completedCases: 8500,
    happyPatients: 12000,
    awards: [
      "Top Choice Award 2024",
      "Vancouver's Best Dental Clinic 2023",
      "Invisalign Diamond Provider",
    ],
    credentialLogos: [
      { name: "Canadian Dental Association", src: "/credentials/cda.png" },
      { name: "College of Dental Surgeons of BC", src: "/credentials/cdsbc.png" },
      { name: "Invisalign Diamond", src: "/credentials/invisalign.png" },
    ],
    doctors: [
      {
        name: "Dr. Sarah Mitchell",
        credentials: "D.M.D., M.Sc.",
        title: "Lead Dentist & Founder",
        bio: "Dr. Mitchell completed her dental training at UBC and has a special interest in cosmetic and restorative dentistry. She has over 15 years of experience transforming smiles.",
        image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=600&q=85&auto=format&fit=crop&face",
        specialties: ["Cosmetic Dentistry", "Implants", "Invisalign"],
      },
      {
        name: "Dr. James Nguyen",
        credentials: "D.D.S.",
        title: "Associate Dentist",
        bio: "Dr. Nguyen specializes in restorative and pediatric dentistry. His gentle approach makes even anxious patients feel at ease.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=85&auto=format&fit=crop",
        specialties: ["Restorative Dentistry", "Pediatric Care", "Oral Surgery"],
      },
    ],
    services: [
      {
        slug: "dental-implants",
        title: "Dental Implants",
        shortDesc: "Permanent tooth replacement that looks, feels, and functions like natural teeth.",
        icon: "implant",
        image: "https://images.unsplash.com/photo-1588776814546-1ffbb6f5e759?w=800&q=85&auto=format&fit=crop",
        fullDesc: "Dental implants are the gold standard for replacing missing teeth. Our titanium implants integrate with your jawbone to provide a stable, long-lasting foundation for crowns, bridges, or dentures. We offer single implants, implant-supported bridges, and full-arch restoration.",
      },
      {
        slug: "cosmetic-dentistry",
        title: "Cosmetic Dentistry",
        shortDesc: "Smile makeovers, veneers, teeth whitening, and more to enhance your confidence.",
        icon: "smile",
        image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=85&auto=format&fit=crop",
        fullDesc: "Our cosmetic dentistry services are tailored to your unique facial aesthetics and smile goals. From porcelain veneers to professional whitening, we craft beautiful, natural-looking results.",
      },
      {
        slug: "invisalign",
        title: "Invisalign & Orthodontics",
        shortDesc: "Clear aligners for a straighter smile — discreet, comfortable, and effective.",
        icon: "aligners",
        image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&q=85&auto=format&fit=crop",
        fullDesc: "As a certified Invisalign Diamond provider, we have straightened hundreds of smiles using custom clear aligners. Our digital smile simulation lets you see your results before starting treatment.",
      },
      {
        slug: "general-dentistry",
        title: "General & Preventive Care",
        shortDesc: "Cleanings, exams, fillings, and routine care to keep your mouth healthy for life.",
        icon: "tooth",
        image: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&q=85&auto=format&fit=crop",
        fullDesc: "Prevention is the foundation of a healthy smile. Our comprehensive exams, digital X-rays, and professional cleanings catch small problems before they become big ones.",
      },
      {
        slug: "emergency-dentistry",
        title: "Emergency Dentistry",
        shortDesc: "Same-day emergency appointments for pain, broken teeth, and dental trauma.",
        icon: "emergency",
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=85&auto=format&fit=crop",
        fullDesc: "Dental emergencies don't wait for business hours. We offer same-day appointments for acute dental pain, broken or knocked-out teeth, lost fillings, and other urgent situations.",
      },
      {
        slug: "wisdom-teeth",
        title: "Wisdom Teeth Removal",
        shortDesc: "Comfortable, efficient wisdom tooth extractions with sedation options.",
        icon: "extraction",
        image: "https://images.unsplash.com/photo-1580281657702-257584239a55?w=800&q=85&auto=format&fit=crop",
        fullDesc: "Our skilled team performs wisdom tooth extractions with precision and care. We offer nitrous oxide and IV sedation for anxiety-free treatment, and provide detailed aftercare instructions for smooth recovery.",
      },
    ],
    testimonials: [
      {
        name: "Jennifer R.",
        rating: 5,
        text: "The team at Brighton Dental made my dental implant journey completely stress-free. Dr. Mitchell is an artist — my new smile looks completely natural. I couldn't be happier!",
        treatment: "Dental Implants",
        date: "November 2024",
      },
      {
        name: "Marcus T.",
        rating: 5,
        text: "I've had severe dental anxiety for years. The staff here are incredibly patient and kind. My cleanings are now something I actually look forward to.",
        treatment: "General Care",
        date: "October 2024",
      },
      {
        name: "Aisha K.",
        rating: 5,
        text: "Invisalign treatment was smoother than I expected. The digital preview showed me exactly what to expect, and my results matched perfectly. Highly recommend!",
        treatment: "Invisalign",
        date: "September 2024",
      },
      {
        name: "David L.",
        rating: 5,
        text: "Broke a tooth on a Saturday and they got me in same day. Incredible care, no pain, and they saved the tooth. This is the only dental office I'll ever go to.",
        treatment: "Emergency Care",
        date: "August 2024",
      },
    ],
    insurance: [
      "Sun Life Financial",
      "Manulife",
      "Great-West Life",
      "Blue Cross",
      "Green Shield",
      "ICBC Extended Health",
      "WorkSafeBC",
      "DVA / Veterans Affairs",
    ],
    patientForms: [
      { name: "New Patient Registration", url: "#" },
      { name: "Medical History Form", url: "#" },
      { name: "Consent to Treatment", url: "#" },
      { name: "Insurance Authorization", url: "#" },
    ],
    socialLinks: {
      facebook: "https://facebook.com/brightondentalgroup",
      instagram: "https://instagram.com/brightondentalgroup",
      google: "https://g.page/brightondentalgroup",
    },
    googleReviewUrl: "https://g.page/brightondentalgroup/review",
    googleRating: 4.9,
    googleReviewCount: 312,
    seo: {
      title: "Brighton Dental Group | Vancouver BC Dentist",
      description: "Top-rated dental clinic in Vancouver, BC offering implants, Invisalign, cosmetic dentistry, and general care. New patients welcome. Call (604) 555-0192.",
      keywords: "Vancouver dentist, dental implants Vancouver, Invisalign Vancouver, cosmetic dentistry BC",
    },
  },

  // ─── ADD MORE CLIENTS BELOW ───────────────────────────────────────────────
  // {
  //   slug: "another-clinic",
  //   name: "Another Dental Clinic",
  //   ...
  // },
];

/**
 * Helper: find a client by their slug
 * Used by Next.js dynamic routes: /[slug]
 */
export function getClientBySlug(slug) {
  return clients.find((c) => c.slug === slug) || null;
}

/**
 * Helper: get all slugs for generateStaticParams()
 */
export function getAllSlugs() {
  return clients.map((c) => ({ slug: c.slug }));
}
