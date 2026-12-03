/**
 * PROVOST TREE SERVICE — CENTRAL BUSINESS INFORMATION
 * ====================================================
 * Edit this one file to update business details across the whole website.
 *
 * HOW IT WORKS
 * - A value of `null` means AWAITING CLIENT CONFIRMATION.
 *   Anything left as `null` is automatically hidden on the live website.
 * - Never fill a field with a guess. Only enter information the business
 *   owner has confirmed.
 * - After editing, commit the change. Netlify rebuilds the site automatically.
 *
 * See README.md ("Updating business information") for step-by-step help.
 */
export default {
  /** Business name as it should appear everywhere. CONFIRMED. */
  businessName: 'Provost Tree Service',

  /** Owner's full name. AWAITING CLIENT CONFIRMATION. e.g. 'Jordan Provost' */
  ownerName: null,

  /** Main phone number, written the way it should be displayed. AWAITING CLIENT CONFIRMATION. e.g. '(555) 555-0123' */
  phone: null,

  /** Public email address for enquiries. AWAITING CLIENT CONFIRMATION. */
  email: null,

  /**
   * Service area. AWAITING CLIENT CONFIRMATION.
   * region: short name used in page titles, e.g. 'Provost & Area'
   * description: one sentence shown in the footer and contact page
   * communities: list of towns, used in structured data (areaServed)
   */
  serviceArea: {
    region: null,
    description: null,
    communities: [],
  },

  /** Business hours, e.g. ['Monday–Friday: 8 a.m.–6 p.m.', 'Saturday: by appointment']. AWAITING CLIENT CONFIRMATION. */
  businessHours: [],

  /** Full URL of the Facebook page. AWAITING CLIENT CONFIRMATION. */
  facebookUrl: null,

  /** Full URL of the Google Business Profile. AWAITING CLIENT CONFIRMATION. */
  googleBusinessProfileUrl: null,

  /**
   * Official domain, including https:// and no trailing slash, e.g. 'https://www.provosttreeservice.ca'.
   * AWAITING CLIENT CONFIRMATION. Until set, Netlify's site URL is used for canonical links.
   */
  domain: null,

  /** Insurance / liability coverage statement to publish. AWAITING CLIENT CONFIRMATION. Never publish unverified. */
  insurance: null,

  /** Qualifications, certifications and training to publish, e.g. ['ISA Certified Arborist']. AWAITING CLIENT CONFIRMATION. */
  qualifications: [],

  /** Years of experience to publish, as a number. AWAITING CLIENT CONFIRMATION. */
  yearsExperience: null,

  /**
   * Estimate policy. AWAITING CLIENT CONFIRMATION.
   * Set to true ONLY if estimates are free and no-obligation. Until then the site
   * simply says "request a quote" and never says "free".
   */
  freeEstimates: null,

  /** Does the business offer emergency / storm call-outs? AWAITING CLIENT CONFIRMATION. Not advertised until true. */
  emergencyService: null,

  /**
   * Services. `confirmed: false` services are hidden from the live website
   * (menus, homepage, form options and sitemap) but still appear on Netlify
   * deploy previews so they can be reviewed.
   */
  services: {
    treeRemoval: { confirmed: true },
    treeTrimming: { confirmed: false }, // PROPOSED — awaiting client confirmation
    hedgeServices: { confirmed: true },
    stumpGrinding: { confirmed: true },
  },

  /** About the owner, shown on the About page once confirmed. All AWAITING CLIENT CONFIRMATION. */
  owner: {
    photo: null, // e.g. '/assets/images/about/owner.webp' (add the file to static/assets/images/about/)
    photoAlt: null,
    businessHistory: null, // one or more paragraphs as an array of strings
    whyStarted: null,
    communityConnections: null,
  },

  /** Homepage about-section photo of the owner or crew. AWAITING CLIENT PHOTOGRAPHY. */
  crewPhoto: null, // { src: '/assets/images/about/crew.webp', alt: 'Describe the photo' }

  /** Website credit (confirmed by Small Town Chatter). */
  credit: { label: 'Small Town Chatter', url: 'https://smalltownchatter.ca/' },
};
