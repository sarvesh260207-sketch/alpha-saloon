export type ServiceDivision = 'women' | 'men' | 'bridal';

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  targetDivision?: ServiceDivision;
}

export interface ServiceShowcaseBlock {
  id: string;
  division: ServiceDivision;
  index: string;
  title: string;
  description: string;
  includedServices: string[];
  pricingNote: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export interface BridalStage {
  step: string;
  title: string;
  description: string;
  focus: string;
}

export interface ReviewCarouselItem {
  id: string;
  platform: string;
  rating: string;
  reviewVolume: string;
  title: string;
  summary: string;
  attributionNote: string;
  sourceUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
  aspectRatio: '16/9' | '4/3' | '3/4';
}

export const CHROMEPET_SALON = {
  brandName: 'Alpha Unisex Beauty Salon',
  shortName: 'Alpha Salon',
  listedName: 'Alpha Hair & Beauty Salon',
  neighbourhood: 'Bharathipuram, Chromepet · Chennai',
  address:
    '70, Nemilichery High Road, Subash Nagar, Bharathipuram, Chromepet, Chennai, Tamil Nadu 600044',
  landmark: 'Along Nemilichery High Road, near Shanthi Nagar & Bharathipuram, Chromepet',
  phoneDisplay: '+91 81263 36859',
  phoneHref: 'tel:+918126336859',
  whatsappNumber: '918126336859',
  hoursDisplay: 'Monday – Sunday · 7:00 AM – 10:00 PM',
  hoursShort: '7:00 AM – 10:00 PM Daily',
  rating: '4.9',
  justdialRatingsCount: '663+',
  magicpinRatingsCount: '286+',
  accessibilityNote: 'Wheelchair-accessible entrance & parking available',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Alpha+Hair+Beauty+Salon+70+Nemilichery+High+Road+Bharathipuram+Chromepet+Chennai+600044',
  mapsPhotosUrl:
    'https://www.google.com/maps/search/?api=1&query=Alpha+Hair+Beauty+Salon+Bharathipuram+Chromepet+Chennai+photos',
  mapsReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Alpha+Hair+Beauty+Salon+Bharathipuram+Chromepet+Chennai+reviews',
  mapsEmbedQuery: '70+Nemilichery+High+Road+Bharathipuram+Chromepet+Chennai+600044',
  instagramSearchUrl: 'https://www.instagram.com/explore/tags/alphahairbeautysalon/',
  instagramLabel: 'Instagram (Owner to confirm handle)',
  timeSlots: [
    '07:00 AM',
    '08:30 AM',
    '10:00 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
    '08:30 PM',
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-main',
    kicker: 'Alpha Unisex Beauty Salon · Chromepet, Chennai',
    headline: 'Your Style. Your Identity.',
    highlight: 'Your Alpha Experience.',
    description:
      'Precision hair design, skincare rituals, spa restoration, and bridal artistry tailored for women and men at Bharathipuram, Chromepet.',
    image: '/src/assets/images/hero_salon_editorial_1798389967619.jpg',
    imageAlt: 'Stylist crafting a tailored haircut inside Alpha Unisex Beauty Salon in Chromepet',
    ctaLabel: 'Book Appointment',
  },
  {
    id: 'hero-colour',
    kicker: 'Services For Women & Men',
    headline: 'Tailored Cuts, Colour &',
    highlight: 'Restorative Skin Care.',
    description:
      'Consultation-first hair styling, smoothing treatments, clean-ups, and glow facials calibrated to your hair texture and skin profile.',
    image: '/src/assets/images/service_hair_atelier_1798389966088.jpg',
    imageAlt: 'Stylist finishing dimensional hair waves and colour inside the studio',
    ctaLabel: 'Explore Hair & Skin',
    targetDivision: 'women',
  },
  {
    id: 'hero-bridal',
    kicker: 'Bridal & Special Occasions',
    headline: 'Your Special Day Deserves',
    highlight: 'Something Extraordinary.',
    description:
      'Luminous bridal makeup, traditional floral hair artistry, saree draping, and pre-wedding grooming with early 7:00 AM studio openings.',
    image: '/src/assets/images/service_bridal_glamour_1798389966583.jpg',
    imageAlt: 'Bride receiving luminous natural makeup and floral hair finishing touches',
    ctaLabel: 'Explore Bridal Studio',
    targetDivision: 'bridal',
  },
];

export const WHY_CHOOSE_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Experienced Unisex Stylists',
    description:
      'Dedicated stylists and aestheticians trained in women’s layering, men’s fades, colour placement, and dermal care.',
  },
  {
    number: '02',
    title: 'Personalised Beauty Consultations',
    description:
      'Every appointment starts with a face-to-face hair or skin evaluation so formulas and pricing are transparent upfront.',
  },
  {
    number: '03',
    title: 'Quality Salon Formulations',
    description:
      'Carefully selected hair colour, smoothing, and skincare lines chosen for lasting gloss, scalp comfort, and humid-weather hold.',
  },
  {
    number: '04',
    title: 'Hygiene, Comfort & Accessibility',
    description:
      'Sanitised tools between every guest, calm spa rooms, and wheelchair-accessible entrance and parking on Nemilichery High Road.',
  },
];

export const SERVICE_SHOWCASE_BLOCKS: ServiceShowcaseBlock[] = [
  // WOMEN
  {
    id: 'women-haircuts',
    division: 'women',
    index: '01',
    title: 'Haircuts & Signature Styling',
    description:
      'Face-framing layers, feather and U/V silhouettes, bangs, and polished blow-dries shaped to your natural texture and effortless daily routine.',
    includedServices: ['Layered & Feather Cuts', 'Precision Trims', 'Blow-Dry & Occasion Waves'],
    pricingNote: 'Short / Medium / Long · Quoted on consultation',
    image: '/src/assets/images/service_hair_atelier_1798389966088.jpg',
    imageAlt: 'Stylist shaping layered women hair with precision shears',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'women-colour',
    division: 'women',
    index: '02',
    title: 'Hair Colouring & Dimensional Highlights',
    description:
      'Seamless root touch-ups, rich global hair colour, and sunlit highlights formulated to complement skin undertone while keeping strands luminous.',
    includedServices: ['Global Hair Colour', 'Root Touch-Ups', 'Highlights & Streaks'],
    pricingNote: 'Quoted after strand & length assessment',
    image: '/src/assets/images/hero_salon_editorial_1798389967619.jpg',
    imageAlt: 'Glossy coloured hair finished inside the styling studio',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'women-treatments',
    division: 'women',
    index: '03',
    title: 'Hair Straightening, Smoothening & Hair Spa',
    description:
      'Humidity-resistant straightening and smoothening rituals alongside nourishing steam hair spas that restore softness and manageability.',
    includedServices: ['Hair Smoothening', 'Hair Straightening', 'Deep-Conditioning Hair Spa'],
    pricingNote: 'Tailored by hair length & density',
    image: '/src/assets/images/salon_signature_interior_1798389967261.jpg',
    imageAlt: 'Curated haircare formulations and studio lounge',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'women-skin',
    division: 'women',
    index: '04',
    title: 'Facials, Skincare, Waxing & Nail Care',
    description:
      'Customised skin-glow facials, deep-pore clean-ups, de-tan therapy, eyebrow threading, hygienic waxing, and relaxing spa manicures & pedicures.',
    includedServices: ['Clean-Ups & Glow Facials', 'De-Tan & Threading', 'Waxing, Manicure & Pedicure'],
    pricingNote: 'Matched to skin sensitivity on consultation',
    image: '/src/assets/images/service_skin_ritual_1798389965748.jpg',
    imageAlt: 'Serene skincare room with warm linen towels and serums',
    aspectClass: 'aspect-[4/3]',
  },

  // MEN
  {
    id: 'men-cuts',
    division: 'men',
    index: '01',
    title: "Men's Haircuts & Tailored Styling",
    description:
      'Sharp fades, classic executive scissor cuts, textured crops, hair wash, and styled finishing built around head shape and growth direction.',
    includedServices: ['Classic Scissor Cut', 'Skin & Taper Fades', 'Wash & Styled Finish'],
    pricingNote: 'Quoted upfront at Chromepet reception',
    image: '/src/assets/images/service_mens_grooming_1798389967916.jpg',
    imageAlt: 'Modern gentleman receiving a precision haircut in a leather chair',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'men-beard',
    division: 'men',
    index: '02',
    title: 'Beard Grooming & Clean Shave Ritual',
    description:
      'Precision beard sculpting, crisp cheek and neck line definition, soothing beard conditioning, and traditional warm-towel shaves.',
    includedServices: ['Beard Sculpt & Trim', 'Line-Up & Conditioning', 'Hot-Towel Shave'],
    pricingNote: 'Individual or haircut combo on consultation',
    image: '/src/assets/images/hero_salon_editorial_1798389967619.jpg',
    imageAlt: 'Clean architectural grooming mirrors at Alpha Unisex Beauty Salon',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'men-colour-spa',
    division: 'men',
    index: '03',
    title: "Men's Hair Colouring & Scalp Treatments",
    description:
      'Natural-looking grey blending, subtle fashion tones, anti-stress scalp massages, and nourishing hair spa treatments to combat dryness.',
    includedServices: ['Natural Grey Coverage', 'Scalp Massage', 'Revitalising Hair Spa'],
    pricingNote: 'Quoted upon stylist consultation',
    image: '/src/assets/images/salon_signature_interior_1798389967261.jpg',
    imageAlt: 'Botanical hair and scalp care apothecary shelf',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'men-skin',
    division: 'men',
    index: '04',
    title: "Men's Skincare, De-Tan & Relaxing Massage",
    description:
      'Deep-pore pollution clean-ups, brightening facials, sun de-tan packs, and restorative spa massages tailored for men’s thicker skin.',
    includedServices: ['Deep-Pore Cleanup', 'De-Tan & Glow Facial', 'Relaxing Spa Massage'],
    pricingNote: 'Confirmed prior to treatment',
    image: '/src/assets/images/service_skin_ritual_1798389965748.jpg',
    imageAlt: 'Tranquil skincare treatment room for men and women',
    aspectClass: 'aspect-[4/3]',
  },

  // BRIDAL
  {
    id: 'bridal-makeup',
    division: 'bridal',
    index: '01',
    title: 'Bridal & Reception Makeup',
    description:
      'Long-wear, photography-ready bridal makeup tuned to Chennai warmth—balancing luminous natural skin with expressive eyes and traditional elegance.',
    includedServices: ['Muhurtham Bridal Makeup', 'Reception & Engagement Looks', 'Outfit & Jewellery Alignment'],
    pricingNote: 'Bespoke bridal packages quoted on consultation',
    image: '/src/assets/images/service_bridal_glamour_1798389966583.jpg',
    imageAlt: 'South Asian bride receiving final makeup finishing touches',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'bridal-hair-draping',
    division: 'bridal',
    index: '02',
    title: 'Bridal Hairstyling & Traditional Draping',
    description:
      'Intricate jasmine-adorned South Indian braids, structured chignons, veil/dupatta pinning, and crisp Kanjivaram saree or lehenga draping.',
    includedServices: ['Floral Bridal Braids & Buns', 'Saree & Lehenga Draping', 'Early 7:00 AM Access'],
    pricingNote: 'Included in custom wedding packages',
    image: '/src/assets/images/service_hair_atelier_1798389966088.jpg',
    imageAlt: 'Detailed salon hairstyling craftsmanship',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'bridal-prewedding',
    division: 'bridal',
    index: '03',
    title: 'Pre-Wedding Grooming & Family Packages',
    description:
      'Coordinated pre-bridal skin glow regimens, hair spa prep, manicure/pedicure care, groom styling, and occasion makeup for family and bridesmaids.',
    includedServices: ['Pre-Bridal Skin & Hair Prep', 'Groom Hair & Beard Finish', 'Bridesmaid & Family Makeup'],
    pricingNote: 'Group & multi-event quotes arranged in studio',
    image: '/src/assets/images/service_skin_ritual_1798389965748.jpg',
    imageAlt: 'Pre-wedding skincare and facial suite',
    aspectClass: 'aspect-[4/3]',
  },
];

export const BRIDAL_STAGES: BridalStage[] = [
  {
    step: '01',
    title: 'Consultation',
    description:
      'Understanding your skin tone, hair texture, wedding muhurtham timing, and outfit palette in person.',
    focus: 'Skin & outfit mapping',
  },
  {
    step: '02',
    title: 'Planning',
    description:
      'Mapping pre-wedding skincare facials, hair colour/spa prep, and floral or jewellery placement.',
    focus: 'Custom timeline',
  },
  {
    step: '03',
    title: 'Pre-Bridal Care',
    description:
      'Scheduled cleanups, glow facials, de-tan sessions, and nourishing hair spa for natural radiance.',
    focus: 'Head-to-toe glow',
  },
  {
    step: '04',
    title: 'Look Alignment',
    description:
      'Confirming makeup finish, lash comfort, hair silhouette, and draping pins before the celebration.',
    focus: 'Zero last-minute surprises',
  },
  {
    step: '05',
    title: 'The Wedding Day',
    description:
      'Calm, punctual execution with early 7:00 AM studio access for morning ceremonies in Chromepet.',
    focus: '7:00 AM early opening',
  },
];

export const VERIFIED_REVIEW_CAROUSEL: ReviewCarouselItem[] = [
  {
    id: 'justdial-rating',
    platform: 'Justdial Verified Listing',
    rating: '4.9 / 5',
    reviewVolume: '663+ Customer Ratings',
    title: 'Praised for Skincare, Facials & Relaxing Spa',
    summary:
      'Across 663+ verified customer ratings for Alpha Hair Beauty Salon in Bharathipuram, Chromepet, guests consistently commend the glowing facials, relaxing spa services, and attentive grooming.',
    attributionNote: 'Public listing aggregate — read individual reviews on Google & Justdial',
    sourceUrl: CHROMEPET_SALON.mapsReviewsUrl,
  },
  {
    id: 'magicpin-rating',
    platform: 'Magicpin Local Directory',
    rating: '4.9 / 5',
    reviewVolume: '286+ Verified Ratings',
    title: 'Approachable Pricing & Friendly Chromepet Team',
    summary:
      'Local Chromepet patrons highlight the value-for-money grooming packages, welcoming staff, and clean Nemilichery High Road studio environment for both men and women.',
    attributionNote: 'Public listing aggregate — verified Chromepet studio',
    sourceUrl: CHROMEPET_SALON.mapsReviewsUrl,
  },
  {
    id: 'google-profile',
    platform: 'Google Maps & Local Search',
    rating: '4.9 / 5',
    reviewVolume: '7:00 AM – 10:00 PM Daily',
    title: 'Convenient Hours & Accessible Bharathipuram Studio',
    summary:
      'Visitors note the convenience of seven-day extended hours (7 AM – 10 PM) and wheelchair-accessible entrance and parking along Nemilichery High Road.',
    attributionNote: 'Public listing summary — tap below for full Google Maps reviews',
    sourceUrl: CHROMEPET_SALON.mapsReviewsUrl,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-studio',
    title: 'The Styling Floor',
    caption: 'Warm architectural mirrors and sculpted seating tailored for unhurried sessions.',
    category: 'Salon Interior',
    image: '/src/assets/images/hero_salon_editorial_1798389967619.jpg',
    alt: 'Main styling floor with arched bronze mirrors and cream chairs',
    aspectRatio: '16/9',
  },
  {
    id: 'gal-hair',
    title: 'Hair Transformations & Cuts',
    caption: 'Bespoke cutting geometry, dimensional colour, and glossy finishes.',
    category: 'Hair Styling',
    image: '/src/assets/images/service_hair_atelier_1798389966088.jpg',
    alt: 'Hairstylist crafting dimensional layered waves',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bridal',
    title: 'Bridal & Occasion Artistry',
    caption: 'Luminous skin finishes and timeless floral hair styling for Chennai weddings.',
    category: 'Bridal Work',
    image: '/src/assets/images/service_bridal_glamour_1798389966583.jpg',
    alt: 'Bride receiving final makeup and jasmine hair finishing touches',
    aspectRatio: '3/4',
  },
  {
    id: 'gal-mens',
    title: "Men's Precision Grooming",
    caption: 'Sharp fade contours, classic scissor tailoring, and beard sculpting.',
    category: 'Grooming',
    image: '/src/assets/images/service_mens_grooming_1798389967916.jpg',
    alt: 'Gentleman receiving tailored haircut and beard styling',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-skin',
    title: 'Beauty & Skin Treatments',
    caption: 'Serene treatment suites dedicated to facial radiance and spa restoration.',
    category: 'Beauty Treatments',
    image: '/src/assets/images/service_skin_ritual_1798389965748.jpg',
    alt: 'Treatment suite with amber serums and folded linen towels',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-lounge',
    title: 'Reception & Apothecary',
    caption: 'A calm arrival sanctuary where every visit opens with personal consultation.',
    category: 'Salon Interior',
    image: '/src/assets/images/salon_signature_interior_1798389967261.jpg',
    alt: 'Reception counter and illuminated walnut shelving',
    aspectRatio: '16/9',
  },
];

export const ALL_BOOKABLE_SERVICES = SERVICE_SHOWCASE_BLOCKS.map((block) => block.title);
