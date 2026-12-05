import heroBackyardImg from '../assets/images/hero_backyard_oasis_1796512825992.jpg';
import serviceHardscapingImg from '../assets/images/service_hardscaping_patio_1796512826538.jpg';
import serviceRetainingWallImg from '../assets/images/service_retaining_wall_1796512826309.jpg';
import serviceLawnGardenImg from '../assets/images/service_lawn_garden_1796512826825.jpg';
import projectBeforeImg from '../assets/images/project_before_yard_1796512827148.jpg';
import projectAfterImg from '../assets/images/project_after_yard_1796512827750.jpg';
import type { SiteContentState, UnverifiedFieldNote } from '../types/site';

export const BUNDLED_DEMO_IMAGES = {
  heroBackyardImg,
  serviceHardscapingImg,
  serviceRetainingWallImg,
  serviceLawnGardenImg,
  projectBeforeImg,
  projectAfterImg,
} as const;

export const GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/Iconic+construction+and+landscaping/@50.4327522,-104.5142664,45m/data=!3m1!1e3!4m12!1m5!3m4!1s0x531e9f03626ab447:0x2e787a449c2d27ef!2sIconic+construction+and+landscaping!11m1!2e1!3m5!1s0x531e9f03626ab447:0x2e787a449c2d27ef!8m2!3d50.4327522!4d-104.5142664!16s%2Fg%2F11z4sw690x?entry=ttu';

export const FACEBOOK_PAGE_URL =
  'https://www.facebook.com/p/Iconic-construction-landscaping-61573291743001/';

export const VERIFICATION_HANDOVER_NOTES: UnverifiedFieldNote[] = [
  {
    field: 'Business Name & Location',
    status: 'verified',
    note: 'Iconic Construction and Landscaping, Trombley Street, Regina, SK S4V 3Y5 (verified via Google Maps listing & local directory).',
  },
  {
    field: 'Telephone & Hours',
    status: 'verified',
    note: '(306) 699-3111 and daily hours 8:00 AM – 9:30 PM verified via Regina business directory listing; confirm preferred call/text hours with owner.',
  },
  {
    field: 'Facebook & Google Maps Links',
    status: 'verified',
    note: 'Official Facebook page ID 61573291743001 and Google Maps coordinates (50.4327522, -104.5142664) integrated.',
  },
  {
    field: 'Business Email Address',
    status: 'unverified',
    note: 'No public email address was found in accessible listings. Currently left blank/optional in the quote preview until the owner provides an official inbox.',
  },
  {
    field: 'Official Logo File',
    status: 'unverified',
    note: 'Using an editable text wordmark and geometric emblem. Owner can upload their official vector/PNG logo in Admin > Site Content.',
  },
  {
    field: 'Instagram & YouTube Profiles',
    status: 'unverified',
    note: 'No official Instagram or YouTube handles were verified. Leave blank or add verified channel URLs in Admin > Reviews & Social.',
  },
  {
    field: 'Project Photos, Services & Videos',
    status: 'sample',
    note: 'All demonstration service descriptions, portfolio builds, gallery photos, and sample video entries are illustrative demo content clearly labeled for owner replacement.',
  },
  {
    field: 'Customer Review Excerpts',
    status: 'unverified',
    note: 'Individual verbatim customer review text could not be scraped directly. No reviews are fabricated; the site links directly to Google Maps reviews and lets the owner paste verified excerpts.',
  },
];

export const DEFAULT_SITE_CONTENT: SiteContentState = {
  schemaVersion: 1,
  lastUpdatedIso: '2026-12-05T15:00:00.000Z',
  config: {
    businessName: 'Iconic Construction and Landscaping',
    tagline: 'Outdoor Construction & Custom Landscaping in Regina, SK',
    logoMode: 'text',
    logoImageUrl: '',
    heroTitle: 'Built for Saskatchewan seasons. Crafted for your yard.',
    heroSubtitle:
      'Custom hardscaping, stone patios, retaining walls, lawn renovations, and outdoor living spaces serving homeowners across Regina and surrounding communities.',
    heroPrimaryCta: 'Request a Quote',
    heroSecondaryCta: 'View Our Work',
    heroImageUrl: heroBackyardImg,
    heroImageAlt:
      'Custom residential backyard with cedar deck, limestone paver patio, fire feature, and manicured lawn at golden hour',
    aboutHeadline: 'Practical outdoor craftsmanship tailored to Regina properties',
    aboutBody:
      'Iconic Construction and Landscaping combines structural outdoor construction with clean, durable landscaping design. From site grading and base compaction to finished stonework and fresh turf, every project is built to handle prairie freeze-thaw cycles.',
    aboutExtendedBody:
      'Based on Trombley Street in east Regina, our approach centers on clear on-site consultations, honest material recommendations, and tidy job sites from excavation through final walkthrough. Update this narrative in the Admin Panel once owner background details and team photos are supplied.',
    aboutImageUrl: serviceRetainingWallImg,
    aboutImageAlt:
      'Tiered natural stone retaining wall with illuminated limestone steps and custom timber pergola',
    whyChooseUsTitle: 'How we approach every Regina property',
    processSteps: [
      {
        id: 'step-1',
        title: '01. On-Site Evaluation & Layout',
        description:
          'We measure grade, drainage slope, sun exposure, and access routes before recommending materials and layout options.',
      },
      {
        id: 'step-2',
        title: '02. Prairie-Grade Base Preparation',
        description:
          'Deep excavation, geotextile separation, and compacted granular base layers engineered to resist Saskatchewan frost heave.',
      },
      {
        id: 'step-3',
        title: '03. Structural Build & Hardscaping',
        description:
          'Precision leveling for interlocking pavers, segmental retaining walls, privacy fencing, decks, and custom outdoor zones.',
      },
      {
        id: 'step-4',
        title: '04. Planting, Turf & Final Walkthrough',
        description:
          'Fresh topsoil, hardy Saskatchewan shrubs and grasses, clean rock or mulch edging, and a full site review together.',
      },
    ],
    serviceAreaTitle: 'Serving Regina & Surrounding Area',
    serviceAreaDescription:
      'Operating out of east Regina (Trombley Street, S4V 3Y5) and serving residential and commercial properties across Regina, White City, Emerald Park, Pilot Butte, and Lumsden.',
    addressLabel: 'Trombley Street',
    cityProvince: 'Regina, SK',
    postalCode: 'S4V 3Y5',
    phoneDisplay: '(306) 699-3111',
    phoneHref: 'tel:+13066993111',
    email: '',
    hoursDisplay: 'Monday – Sunday: 8:00 AM – 9:30 PM',
    googleMapsUrl: GOOGLE_MAPS_PLACE_URL,
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=50.4327522,-104.5142664&z=16&output=embed',
    googleReviewsUrl: GOOGLE_MAPS_PLACE_URL,
    facebookUrl: FACEBOOK_PAGE_URL,
    instagramUrl: '',
    youtubeUrl: '',
    footerSummary:
      'Custom outdoor construction, hardscaping, and residential landscaping in Regina, Saskatchewan.',
    copyrightText: 'Iconic Construction and Landscaping. Regina, Saskatchewan.',
    seoHomeTitle: 'Iconic Construction and Landscaping | Regina, SK',
    seoHomeDescription:
      'Custom landscaping, interlocking stone patios, retaining walls, and outdoor construction in Regina, Saskatchewan. Request a project quote today.',
    seoServicesTitle: 'Services | Iconic Construction and Landscaping Regina',
    seoProjectsTitle: 'Projects & Portfolio | Iconic Construction and Landscaping Regina',
    seoGalleryTitle: 'Photo Gallery | Iconic Construction and Landscaping Regina',
    seoVideosTitle: 'Project Videos | Iconic Construction and Landscaping Regina',
    seoAboutTitle: 'About Us | Iconic Construction and Landscaping Regina',
    seoContactTitle: 'Contact & Request a Quote | Iconic Construction and Landscaping',
    featuredProjectIds: ['proj-1', 'proj-2', 'proj-3'],
    adminPinEnabled: false,
    adminPinCode: '1234',
  },
  services: [
    {
      id: 'srv-1',
      title: 'Hardscaping & Stone Patios',
      category: 'Hardscaping',
      description:
        'Interlocking stone patios, front walkways, fire pit pads, and border curbing laid over deep compacted road-crush bases.',
      imageUrl: serviceHardscapingImg,
      imageAlt: 'Interlocking grey stone paver patio walkway bordered by river rock and green lawn',
      ctaLabel: 'Request Patio Quote',
      ctaTarget: '/contact',
      exampleHighlights: [
        'Interlocking concrete & natural stone pavers',
        'Curved front & backyard walkways',
        'Polymeric sand joint stabilization',
      ],
      order: 1,
      published: true,
      isSampleDemo: true,
    },
    {
      id: 'srv-2',
      title: 'Retaining Walls & Grading',
      category: 'Construction',
      description:
        'Engineered segmental block walls, stone steps, drainage swales, and multi-level yard terracing built for sloped lots.',
      imageUrl: serviceRetainingWallImg,
      imageAlt: 'Tiered segmental retaining wall with stone steps and low-voltage lighting',
      ctaLabel: 'Discuss Retaining Walls',
      ctaTarget: '/contact',
      exampleHighlights: [
        'Segmental & natural stone retaining walls',
        'Integrated stone steps & step lighting',
        'Lot grading & surface drainage correction',
      ],
      order: 2,
      published: true,
      isSampleDemo: true,
    },
    {
      id: 'srv-3',
      title: 'Landscaping & Yard Renovations',
      category: 'Landscaping',
      description:
        'Full front and backyard transformations with fresh sod installation, decorative rock beds, mulch, boulders, and hardy prairie plantings.',
      imageUrl: serviceLawnGardenImg,
      imageAlt: 'Renovated residential yard with green sod lawn, curved mulch beds, and ornamental grasses',
      ctaLabel: 'Plan Yard Renovation',
      ctaTarget: '/contact',
      exampleHighlights: [
        'Fresh topsoil leveling & Kentucky bluegrass sod',
        'Sculpted shrub beds & ornamental grasses',
        'River rock, granite & cedar mulch borders',
      ],
      order: 3,
      published: true,
      isSampleDemo: true,
    },
    {
      id: 'srv-4',
      title: 'Outdoor Construction & Living Spaces',
      category: 'Construction',
      description:
        'Custom cedar and composite decks, timber pergolas, horizontal privacy fencing, and complete outdoor entertaining structures.',
      imageUrl: heroBackyardImg,
      imageAlt: 'Multi-level cedar deck paired with stone patio and outdoor seating area',
      ctaLabel: 'Explore Outdoor Builds',
      ctaTarget: '/contact',
      exampleHighlights: [
        'Composite & cedar multi-level decks',
        'Custom privacy fencing & gate framing',
        'Pergolas, planters & seating walls',
      ],
      order: 4,
      published: true,
      isSampleDemo: true,
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Full Backyard Transformation & Cedar Privacy Build',
      category: 'Full Yard Renovation',
      locationLabel: 'East Regina Demonstration Concept',
      summary:
        'Illustrative before-and-after conversion of a bare graded lot into a fenced stone patio, raised planter terrace, and sodded lawn.',
      description:
        'This sample demonstration project shows a full-scope backyard build: re-grading raw construction clay, installing horizontal cedar privacy fencing, laying an interlocking stone seating patio, building raised timber planter boxes, and finishing with fresh sod and low-maintenance perennials.',
      coverImageUrl: projectAfterImg,
      coverImageAlt: 'Completed backyard with horizontal cedar fence, stone patio, raised planters, and green sod',
      galleryImageUrls: [projectAfterImg, projectBeforeImg, serviceHardscapingImg],
      beforeImageUrl: projectBeforeImg,
      beforeImageAlt: 'Bare graded dirt backyard with construction stakes prior to landscaping',
      afterImageUrl: projectAfterImg,
      afterImageAlt: 'Finished backyard with cedar privacy fence, paver patio, raised beds, and lawn',
      scopeItems: [
        'Excavation & positive drainage grading',
        'Horizontal cedar perimeter fencing',
        'Interlocking grey paver lounge patio',
        'Raised timber beds & fresh sod installation',
      ],
      order: 1,
      published: true,
      featured: true,
      isSampleDemo: true,
    },
    {
      id: 'proj-2',
      title: 'Multi-Level Prairie Deck & Fire Feature Patio',
      category: 'Outdoor Construction',
      locationLabel: 'South Regina Demonstration Concept',
      summary:
        'Sample architectural build pairing composite decking and illuminated stairs with a limestone paver courtyard.',
      description:
        'Designed to illustrate multi-zone outdoor living in Saskatchewan, combining elevated dining space on a warm cedar-tone deck with a sheltered ground-level paver patio, stone retaining planters, and linear gas fire feature.',
      coverImageUrl: heroBackyardImg,
      coverImageAlt: 'Elevated deck with lit steps descending to limestone paver courtyard',
      galleryImageUrls: [heroBackyardImg, serviceRetainingWallImg],
      scopeItems: [
        'Multi-tier deck framing with recessed step lighting',
        'Limestone-tone paver courtyard',
        'Stone planter retaining walls',
        'Ornamental prairie grass perimeter',
      ],
      order: 2,
      published: true,
      featured: true,
      isSampleDemo: true,
    },
    {
      id: 'proj-3',
      title: 'Tiered Retaining Wall, Steps & Timber Pergola',
      category: 'Hardscaping',
      locationLabel: 'Regina Sloped Lot Concept',
      summary:
        'Sample sloped-yard engineering using dual segmental stone retaining tiers, wide limestone treads, and a shade pergola.',
      description:
        'Demonstrates how a steep backyard grade can be converted into usable lawn and seating levels using reinforced segmental stone walls, integrated low-voltage stair lighting, and a custom timber pergola.',
      coverImageUrl: serviceRetainingWallImg,
      coverImageAlt: 'Two-tier stone retaining wall with lit steps leading up to a timber pergola',
      galleryImageUrls: [serviceRetainingWallImg, serviceHardscapingImg],
      scopeItems: [
        'Reinforced two-tier retaining wall',
        'Wide limestone treads with warm LED fixtures',
        'Upper terrace lawn leveling',
        'Custom freestanding cedar pergola',
      ],
      order: 3,
      published: true,
      featured: true,
      isSampleDemo: true,
    },
    {
      id: 'proj-4',
      title: 'Curved Front Walkway & River Rock Landscaping',
      category: 'Landscaping',
      locationLabel: 'Regina Front Yard Concept',
      summary:
        'Sample curb-appeal upgrade featuring a curved interlocking walkway, natural river rock edging, and hardy shrubs.',
      description:
        'Illustrative front-and-side yard renovation replacing a worn concrete path with charcoal-bordered pavers, crisp river rock drainage borders, mulch beds, and Zone 3 hardy evergreens.',
      coverImageUrl: serviceHardscapingImg,
      coverImageAlt: 'Curved interlocking stone walkway with charcoal border and river rock edging',
      galleryImageUrls: [serviceHardscapingImg, serviceLawnGardenImg],
      scopeItems: [
        'Curved interlocking walkway & soldier-course border',
        'Washed river rock perimeter edging',
        'Zone 3 hardy perennials & evergreens',
        'Precision turf edging & re-sodding',
      ],
      order: 4,
      published: true,
      featured: false,
      isSampleDemo: true,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Golden Hour Deck & Courtyard',
      caption: 'Multi-level deck with lit stairs and interlocking paver patio overlooking prairie horizon.',
      altText: 'Luxury backyard with cedar deck, stone patio, and warm step lighting at sunset',
      category: 'Outdoor Living',
      imageUrl: heroBackyardImg,
      featured: true,
      published: true,
      order: 1,
      isSampleDemo: true,
    },
    {
      id: 'gal-2',
      title: 'Interlocking Walkway & River Rock Border',
      caption: 'Charcoal soldier-course border with washed river rock drainage trench.',
      altText: 'Curved interlocking stone walkway beside green lawn and river rock border',
      category: 'Hardscaping',
      imageUrl: serviceHardscapingImg,
      featured: true,
      published: true,
      order: 2,
      isSampleDemo: true,
    },
    {
      id: 'gal-3',
      title: 'Tiered Stone Wall & Pergola',
      caption: 'Dual-tier retaining wall with recessed step lights and upper pergola terrace.',
      altText: 'Tiered stone retaining wall and illuminated limestone steps leading to pergola',
      category: 'Retaining Walls',
      imageUrl: serviceRetainingWallImg,
      featured: true,
      published: true,
      order: 3,
      isSampleDemo: true,
    },
    {
      id: 'gal-4',
      title: 'Curved Planting Beds & Sod',
      caption: 'Fresh Kentucky bluegrass sod framed by stone edging, boulders, and cedar mulch.',
      altText: 'Green lawn with curved dark mulch garden beds, boulders, and ornamental grasses',
      category: 'Landscaping',
      imageUrl: serviceLawnGardenImg,
      featured: false,
      published: true,
      order: 4,
      isSampleDemo: true,
    },
    {
      id: 'gal-5',
      title: 'Completed Cedar Fence & Patio',
      caption: 'After view of full backyard overhaul with horizontal cedar fencing and lounge patio.',
      altText: 'Finished backyard with horizontal cedar fence, grey stone patio, and seating',
      category: 'Full Renovations',
      imageUrl: projectAfterImg,
      featured: true,
      published: true,
      order: 5,
      isSampleDemo: true,
    },
    {
      id: 'gal-6',
      title: 'Site Grading Stage (Before)',
      caption: 'Pre-renovation yard showing rough grade stakes prior to patio and turf installation.',
      altText: 'Unfinished dirt backyard with wooden grade stakes before landscaping',
      category: 'Before & After',
      imageUrl: projectBeforeImg,
      featured: false,
      published: true,
      order: 6,
      isSampleDemo: true,
    },
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'Sample Hardscaping & Paver Installation Overview',
      description:
        'Demonstration YouTube video placeholder showing how project walkthroughs embed directly on the website. Replace with an official Iconic Construction and Landscaping video URL in Admin.',
      provider: 'youtube',
      sourceUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
      embedUrl: 'https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?rel=0',
      order: 1,
      published: true,
      isSampleDemo: true,
    },
    {
      id: 'vid-2',
      title: 'Official Facebook Page Updates & Clips',
      description:
        'Placeholder link connected to the official Iconic Construction and Landscaping Facebook page. Paste a direct Facebook video or reel URL in Admin to embed.',
      provider: 'facebook',
      sourceUrl: FACEBOOK_PAGE_URL,
      embedUrl: undefined,
      order: 2,
      published: true,
      isSampleDemo: true,
    },
  ],
  reviews: [],
};
