export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  desktopImage: string;
  mobileImage: string;
  date: string;
  ctaLabel: string;
  ctaUrl: string;
  stack?: string[];
  features?: string[];
  category?: string;
  overview?: string;
}

export const projects: Project[] = [
  {
    id: "soulcare",
    title: "Soulcare Counselling",
    description:
      "Faith-centered Christian counselling platform featuring culturally responsive therapists across Canada — built with booking integration, therapist profiles, and comprehensive mental health resources.",
    link: "/portfolio/soulcare",
    desktopImage: "/images/mockups/Soulcare Web.webp",
    mobileImage: "/images/mockups/Soulcare Mobile.webp",
    date: "2025-09-21",
    ctaLabel: "Visit Live Site",
    ctaUrl: "https://soul-care-counselling.netlify.app",
    stack: ["Next.js", "Tailwind CSS", "Sanity CMS"],
    features: ["Responsive Design", "SEO Optimization", "Content Management"],
    category: "Healthcare & Wellness",
    overview:
      "Soulcare Counselling connects clients with faith-centered therapists through a seamless, responsive platform. The site is effective because it combines culturally relevant messaging with modern booking tools and a scalable CMS, ensuring both accessibility and discoverability.",
  },
  {
    id: "bloom-sis",
    title: "Bloom Sis",
    description:
      "A modern landing page with countdown timer, content management, and bold visuals for an event-driven brand.",
    link: "/portfolio/bloom-sis",
    desktopImage: "/images/mockups/Bloom Web.webp",
    mobileImage: "/images/mockups/Bloom Mobile.webp",
    date: "2025-09-13",
    ctaLabel: "View Event Site",
    ctaUrl: "https://bloomsis.ca",
    stack: ["Next.js", "Tailwind CSS"],
    features: ["Countdown Timer", "CMS Integration", "Responsive Layout"],
    category: "Events & Entertainment",
    overview:
      "Bloom Sis uses bold visuals and a live countdown to build excitement and urgency for an upcoming event. Its simplicity makes it highly effective at converting visitors into sign-ups, while CMS integration allows easy updates without developer intervention.",
  },
  {
    id: "ot-vibez",
    title: "OT Vibez Studio",
    description:
      "Professional music rehearsal and recording studio in Edmonton — featuring plug-and-play setup, premium equipment, acoustically treated spaces, and online booking for artists and creators.",
    link: "/portfolio/ot-vibez",
    desktopImage: "/images/mockups/OT Vibez Web.webp",
    mobileImage: "/images/mockups/OT Vibez Mobile.webp",
    date: "2025-07-25",
    ctaLabel: "Book a Session",
    ctaUrl: "https://otvibez.com",
    stack: ["HTML", "Tailwind CSS", "Vanta.js", "Square"],
    features: ["Online Booking", "Testimonials", "Mobile Optimization"],
    category: "Creative Services",
    overview:
      "OT Vibez Studio's site emphasizes professionalism and trust through sleek visuals and an intuitive booking system. It's effective because it streamlines session reservations, highlights credibility with testimonials, and ensures artists can access services on any device.",
  },
  {
    id: "freedomlife",
    title: "Freedom Life Church",
    description:
      "Community church website built on WordPress with custom Elementor design, serving Edmonton with online sermons, prayer requests, ministry involvement, and Google API integrations — connecting hearts in the community.",
    link: "/portfolio/freedomlife",
    desktopImage: "/images/mockups/FLC Web.webp",
    mobileImage: "/images/mockups/FLC Mobile.webp",
    date: "2025-06-09",
    ctaLabel: "Visit Church Site",
    ctaUrl: "https://freedomlifechurch.ca",
    stack: ["WordPress", "Elementor", "CSS", "Google API"],
    features: ["Donation Integration", "Sermon Media", "Events Calendar"],
    category: "Religious Organization",
    overview:
      "Freedom Life Church's WordPress site with custom Elementor design effectively serves its community through Google API integrations for seamless event management and donation processing. The platform fosters digital engagement while extending the church's reach beyond traditional services.",
  },
  {
    id: "zemlar",
    title: "Zemlar Offices",
    description:
      "Enterprise workspace solution built on WordPress with HubSpot CRM integration, featuring advanced analytics through Hotjar, Tidio chat, and comprehensive tracking via Google Analytics, Facebook Pixel, and LinkedIn Insights.",
    link: "/portfolio/zemlar",
    desktopImage: "/images/mockups/Zemlar Web.webp",
    mobileImage: "/images/mockups/Zemlar Mobile.webp",
    date: "2023-12-01",
    ctaLabel: "Explore Offices",
    ctaUrl: "https://zemlar.ca",
    stack: ["WordPress", "HubSpot", "Hotjar", "Tidio", "Material UI", "Google Analytics", "Facebook Pixel", "LinkedIn Insights"],
    features: ["Lead Forms", "Corporate Branding", "SEO"],
    category: "Real Estate",
    overview:
      "Zemlar Offices' WordPress platform with HubSpot CRM integration positions the brand as a premium workspace provider. The comprehensive analytics stack including Hotjar, Google Analytics, and LinkedIn Insights provides deep customer insights for optimized lead generation and conversion.",
  },
  {
    id: "icare-naturals",
    title: "iCare Naturals",
    description:
      "Premium Shopify e-commerce platform optimized with Hotjar user analytics, Pixelpop conversion tools, and Amazon S3 cloud storage — delivering seamless natural wellness product experiences with data-driven optimization.",
    link: "/portfolio/icare-naturals",
    desktopImage: "/images/mockups/iCare Web.webp",
    mobileImage: "/images/mockups/iCare Mobile.webp",
    date: "2023-10-01",
    ctaLabel: "Shop Now",
    ctaUrl: "https://icarenaturals.ca/",
    stack: ["Shopify", "Hotjar", "Pixelpop", "Amazon S3"],
    features: ["E-commerce Setup", "SEO Optimization", "Product Catalog"],
    category: "E-commerce",
    overview:
      "iCare Naturals leverages Shopify's robust e-commerce foundation enhanced with Hotjar analytics and Pixelpop conversion optimization tools. Amazon S3 provides scalable cloud storage while the integrated analytics stack ensures data-driven decision making for maximum conversion rates.",
  },
  {
    id: "magnum-auto",
    title: "Magnum Auto Club",
    description:
      "High-performance automotive community platform powered by Elementor and Google Cloud infrastructure, featuring custom CSS animations and real-time event management for car enthusiasts across Canada.",
    link: "/portfolio/magnum-auto",
    desktopImage: "/images/mockups/Magnum Auto Club Web.webp",
    mobileImage: "/images/mockups/Magnum Auto Club Mobile.webp",
    date: "2024-08-01",
    ctaLabel: "Join the Club",
    ctaUrl: "https://magnumautoclub.ca/",
    stack: ["Elementor", "Google Cloud", "CSS"],
    features: ["Membership Features", "Events Calendar", "Bold Branding"],
    category: "Automotive",
    overview:
      "Magnum Auto Club's Elementor-powered platform runs on Google Cloud infrastructure, delivering high-performance experiences for automotive enthusiasts. Custom CSS animations and cloud-scalable architecture ensure the platform can handle community growth while maintaining the energy that resonates with car lovers.",
  },
  {
    id: "northend",
    title: "North End Furniture",
    description:
      "Modern Shopify furniture showcase with comprehensive analytics suite including Facebook Pixel, Google Analytics, and Microsoft Clarity — delivering data-driven insights for premium furniture retail and rental services.",
    link: "/portfolio/northend",
    desktopImage: "/images/mockups/North End Web.webp",
    mobileImage: "/images/mockups/North End Mobile.webp",
    date: "2024-06-01",
    ctaLabel: "View Collection",
    ctaUrl: "https://northendfurniture.com/",
    stack: ["Shopify", "Facebook Pixel", "Google Analytics", "Microsoft Clarity"],
    features: ["Product Gallery", "Rental Listings", "Responsive Design"],
    category: "Furniture & Design",
    overview:
      "North End Furniture's Shopify platform integrates multiple analytics tools including Facebook Pixel, Google Analytics, and Microsoft Clarity for comprehensive user behavior tracking. This data-driven approach optimizes both product discovery and rental conversion flows for maximum business impact.",
  },
  {
    id: "boutique",
    title: "Toronto Boutique Apartments",
    description:
      "Luxury apartment rental platform combining React frontend with WordPress CMS, enhanced by Google Analytics and Microsoft Clarity for comprehensive user behavior tracking and conversion optimization.",
    link: "/portfolio/boutique",
    desktopImage: "/images/mockups/Toronto Boutique Web.webp",
    mobileImage: "/images/mockups/Toronto Boutique Mobile.webp",
    date: "2022-06-21",
    ctaLabel: "Explore Apartments",
    ctaUrl: "https://torontoboutiqueapartments.com",
    stack: ["React", "WordPress", "Google Analytics", "Microsoft Clarity"],
    features: ["Apartment Listings", "Responsive Design", "Lead Forms"],
    category: "Real Estate",
    overview:
      "Toronto Boutique Apartments combines React's dynamic frontend capabilities with WordPress's content management flexibility. The dual analytics approach using Google Analytics and Microsoft Clarity provides comprehensive insights into user behavior, enabling optimization of the luxury rental inquiry process.",
  },
];
