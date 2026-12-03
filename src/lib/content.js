/** Shared service content used by menus, cards, the services page and structured data. */
export const services = [
  {
    key: 'treeRemoval',
    slug: 'tree-removal',
    name: 'Tree Removal',
    navName: 'Tree removal',
    icon: 'tree',
    cardText: 'Remove unwanted, damaged or hazardous trees with care for your property and surroundings.',
    linkText: 'Learn more about tree removal',
    summary:
      'Whether a tree is dead, damaged, unstable or simply in the way, we remove it with care for your home, yard and surroundings.',
    image: {
      src: '/assets/images/services/service-tree-removal-temp.webp',
      alt: 'The trunk and lower branches of a large, mature deciduous tree',
      width: 720,
      height: 356,
    },
    feature: {
      src: '/assets/images/services/feature-woodland-temp.webp',
      alt: 'The broad base of a mature tree trunk at the edge of a sunny lawn',
      width: 960,
      height: 455,
    },
    schemaType: 'Tree removal',
  },
  {
    key: 'treeTrimming',
    slug: 'tree-trimming',
    name: 'Tree Trimming & Pruning',
    navName: 'Tree trimming & pruning',
    icon: 'branch',
    cardText: 'Manage overgrown branches, improve clearance and keep your trees looking their best.',
    linkText: 'Learn more about tree trimming and pruning',
    summary:
      'Trimming and pruning can help manage overgrown branches, improve clearance and maintain the appearance of your outdoor space.',
    image: {
      src: '/assets/images/services/feature-mature-tree-temp.webp',
      alt: 'Spreading branches of a mature tree in full summer leaf',
      width: 960,
      height: 721,
    },
    feature: {
      src: '/assets/images/services/feature-mature-tree-temp.webp',
      alt: 'Spreading branches of a mature tree in full summer leaf',
      width: 960,
      height: 721,
    },
    schemaType: 'Tree trimming and pruning',
  },
  {
    key: 'hedgeServices',
    slug: 'hedge-services',
    name: 'Hedge Trimming & Removal',
    navName: 'Hedge trimming & removal',
    icon: 'shears',
    cardText: 'From routine pruning and overdue trimming to complete hedge removal and stump grinding.',
    linkText: 'Learn more about hedge services',
    summary:
      'Routine pruning, overdue trimming or complete removal. Whatever shape your hedge is in, we can help.',
    image: {
      src: '/assets/images/services/service-hedge-temp.webp',
      alt: 'A tall, neatly trimmed green hedge beside a lawn on a sunny day',
      width: 720,
      height: 356,
    },
    feature: {
      src: '/assets/images/services/service-hedge-temp.webp',
      alt: 'A tall, neatly trimmed green hedge beside a lawn on a sunny day',
      width: 720,
      height: 356,
    },
    schemaType: 'Hedge trimming and removal',
  },
  {
    key: 'stumpGrinding',
    slug: 'stump-grinding',
    name: 'Stump Grinding',
    navName: 'Stump grinding',
    icon: 'stump',
    cardText: 'Remove unwanted stumps and reclaim usable space on your property.',
    linkText: 'Learn more about stump grinding',
    summary:
      'Old stumps get in the way of mowing, landscaping and everyday use of your yard. Stump grinding clears them away.',
    image: {
      src: '/assets/images/services/service-stump-grinding-temp.webp',
      alt: 'A stump grinder cutting into a tree stump, throwing wood chips',
      width: 720,
      height: 356,
    },
    feature: {
      src: '/assets/images/services/service-stump-grinding-temp.webp',
      alt: 'A stump grinder cutting into a tree stump, throwing wood chips',
      width: 720,
      height: 356,
    },
    schemaType: 'Stump grinding',
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

/** Frequently asked questions. `pages` lists where each one appears. */
export const faqs = [
  {
    id: 'cost',
    q: 'How much does tree removal cost?',
    a: '<p>The cost depends on several factors, including the size and condition of the tree, its location, accessibility and the work required. <a href="/contact/">Contact us</a> to discuss your project and request a quote.</p>',
    pages: ['services', 'tree-removal', 'tree-trimming'],
  },
  {
    id: 'hedge',
    q: 'Can you remove an entire hedge?',
    a: '<p>Yes. We offer hedge services ranging from routine pruning and overdue trimming to complete hedge removal and stump grinding.</p>',
    pages: ['services', 'hedge-services'],
  },
  {
    id: 'stump',
    q: 'Do you offer stump grinding?',
    a: '<p>Yes. Provost Tree Service offers stump grinding to help remove unwanted tree and hedge stumps.</p>',
    pages: ['services', 'tree-removal', 'hedge-services', 'stump-grinding'],
  },
  {
    id: 'photos',
    q: 'Can I send photos of my project?',
    a: '<p>Yes. Photos can help us better understand the work you’re looking to have done. You can attach them to the <a href="/contact/">quote request form</a>. Always take photographs from a safe location.</p>',
    pages: ['services', 'tree-removal', 'tree-trimming', 'hedge-services', 'stump-grinding'],
  },
  {
    id: 'permission',
    q: 'Do I need permission to remove a tree?',
    a: '<p>Depending on your location and circumstances, municipal bylaws or other restrictions may apply. Check with your municipality before removing a tree.</p>',
    pages: ['services', 'tree-removal'],
  },
];
