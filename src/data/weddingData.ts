import { Guest, MenuCategory, WeddingTimelineEvent, GalleryPhoto } from '../types';

export const WEDDING_DETAILS = {
  bride: 'Tia',
  groom: 'Keshav',
  date: '2027-02-13',
  dateFormatted: 'Saturday, 13 February 2027',
  rsvpDeadline: '20 September',
  rsvpDeadlineISO: '2026-09-20',
  venues: {
    ceremony: {
      name: 'Salt Rock Hotel',
      event: 'Ceremony & Canapés',
      time: '12:30 PM',
      address: 'Basil Hulett Drive, Salt Rock, Dolphin Coast, 4391, South Africa',
      googleMapsUrl: 'https://maps.google.com/?q=Salt+Rock+Hotel+Dolphin+Coast+South+Africa',
      details: 'Outdoor ceremony overlooking the beach lawn with canapés served on the terrace.',
    },
    reception: {
      name: 'Salt Rock Country Club',
      event: 'Wedding Reception & Dinner',
      time: '15:30 PM',
      address: 'Salt Rock Country Club, Salt Rock, 4391, South Africa',
      googleMapsUrl: 'https://maps.google.com/?q=Salt+Rock+Country+Club+South+Africa',
      details: 'Indoors reception with banquet dinner, drinks, and evening dancing.',
    }
  },
  dressCode: {
    title: 'Beach Chic & Elegant Semi-Formal',
    ceremony: 'Outdoors overlooking the beach',
    reception: 'Indoors in the main hall',
    advice: 'Please dress accordingly for a coastal sea breeze during the ceremony and indoor celebration at night.'
  },
  rulesNotice: "Please don't bring in any outside food or drink into the venues. The venues strictly enforce this rule and we will be fined for outside items.",
  accommodation: {
    hotelName: 'Salt Rock Hotel',
    offer: '10% discount for all rooms booked under the bridal party\'s name',
    instructions: 'Mention "Tia & Keshav Wedding Party" when booking directly with hotel reservations.',
    phone: '+27 32 525 5025',
    email: 'reservations@saltrockhotel.co.za',
    website: 'https://www.saltrockhotel.co.za'
  }
};

export const DAY_TIMELINE: WeddingTimelineEvent[] = [
  {
    time: '12:30',
    title: 'Wedding Ceremony',
    description: 'Exchange of vows at Salt Rock Hotel outdoors overlooking the ocean.',
    location: 'Salt Rock Hotel Beach Lawn',
    icon: 'Heart'
  },
  {
    time: '13:10',
    title: 'Canapés & Drinks',
    description: 'Refreshing coastal canapés & wedding toasts with garden & beach backdrop.',
    location: 'Salt Rock Hotel Terrace',
    icon: 'Wine'
  },
  {
    time: '15:30',
    title: 'Grand Reception Entry',
    description: 'Welcoming guests to the indoor reception room at Salt Rock Country Club.',
    location: 'Salt Rock Country Club Indoor Hall',
    icon: 'Sparkles'
  },
  {
    time: '17:00',
    title: 'Wedding Feast & Dinner',
    description: 'A sumptuous multi-course feast featuring local roasts, curries & desserts.',
    location: 'Main Banquet Dining Hall',
    icon: 'Utensils'
  },
  {
    time: '22:30',
    title: 'Venue Closing & Farewell',
    description: 'Final dance and sparkling send-off for Tia and Keshav.',
    location: 'Salt Rock Country Club',
    icon: 'Moon'
  }
];

export const MENU_OPTIONS: MenuCategory[] = [
  {
    category: 'Starters',
    items: [
      { name: 'Butternut Soup', description: 'Velvety roasted butternut soup served with fresh artisan herbs', isVegetarian: true },
      { name: 'Greek Salad', description: 'Crisp feta, Kalamata olives, cucumbers, vine tomatoes & oregano dressing', isVegetarian: true }
    ]
  },
  {
    category: 'Roasts & Mains',
    items: [
      { name: 'Leg of Lamb', description: 'Slow-roasted succulent leg of lamb with rosemary jus' },
      { name: 'Roast Chicken', description: 'Herb-crusted roasted chicken infused with lemon & garlic' },
      { name: 'Chicken Curry', description: 'Traditional aromatic Durban-style chicken curry cooked with potatoes' },
      { name: 'Lamb Biryani', description: 'Rich fragrant basmati rice cooked with spiced tender lamb & saffron' },
      { name: 'Chicken Lasagne', description: 'Layered pasta sheet bake with savory minced chicken, béchamel & melted cheese' },
      { name: 'Spinach and Feta Cannelloni', description: 'Baked pasta tubes stuffed with creamy spinach and feta in rich tomato salsa', isVegetarian: true }
    ]
  },
  {
    category: 'Vegetables & Starches',
    items: [
      { name: 'Roasted Baby Vegetables', description: 'Seasoned baby carrots, courgettes & peppers roasted to perfection', isVegetarian: true, isVegan: true },
      { name: 'Rice with Vegetables', description: 'Fluffy steamed basmati rice folded with garden vegetables', isVegetarian: true, isVegan: true }
    ]
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Chocolate Mousse', description: 'Decadent rich dark chocolate mousse topped with whipped cream' },
      { name: 'Peppermint Tart', description: 'Classic South African caramelized mint chocolate crisp & coconut biscuit layer' },
      { name: 'Panna Cotta', description: 'Silky vanilla bean panna cotta served with berry coulis' },
      { name: 'Mud Pie', description: 'Fudgey dark chocolate mud pie with cocoa drizzle' },
      { name: 'Malva Pudding', description: 'Warm traditional sweet apricot Malva sponge soaked in hot butter cream sauce' }
    ]
  }
];

export const INITIAL_GUESTS: Guest[] = [
  {
    id: 'g1',
    name: 'Priya & Rahul Sharma',
    email: 'priya.sharma@example.com',
    phone: '+27 82 123 4567',
    status: 'attending',
    plusOneAllowed: true,
    plusOneName: 'Rahul Sharma',
    plusOneAttending: true,
    menuSelection: {
      starter: 'Butternut Soup',
      main: 'Lamb Biryani',
      dessert: 'Peppermint Tart'
    },
    plusOneMenuSelection: {
      starter: 'Greek Salad',
      main: 'Leg of Lamb',
      dessert: 'Malva Pudding'
    },
    dietaryRequirements: 'Rahul is allergic to nuts',
    message: 'We are so excited to celebrate with Tia and Keshav at Salt Rock!',
    tableNumber: 'Table 1',
    rsvpDate: '2026-08-01'
  },
  {
    id: 'g2',
    name: 'Aarav Patel',
    email: 'aarav.patel@example.com',
    phone: '+27 83 987 6543',
    status: 'attending',
    plusOneAllowed: false,
    menuSelection: {
      starter: 'Greek Salad',
      main: 'Spinach and Feta Cannelloni',
      dessert: 'Chocolate Mousse'
    },
    dietaryRequirements: 'Strictly Vegetarian',
    message: 'Wishing you both a lifetime of happiness!',
    tableNumber: 'Table 2',
    rsvpDate: '2026-07-28'
  },
  {
    id: 'g3',
    name: 'Sarah & Michael Naidoo',
    email: 'sarah.naidoo@example.com',
    phone: '+27 84 555 1234',
    status: 'pending',
    plusOneAllowed: true,
    plusOneName: 'Michael Naidoo',
    lastReminderSentAt: '2026-07-20'
  },
  {
    id: 'g4',
    name: 'Devan & Anusha Govender',
    email: 'devan.govender@example.com',
    phone: '+27 82 444 8899',
    status: 'pending',
    plusOneAllowed: true,
    plusOneName: 'Anusha Govender'
  },
  {
    id: 'g5',
    name: 'Kavita Pillay',
    email: 'kavita.pillay@example.com',
    phone: '+27 81 777 3322',
    status: 'declined',
    plusOneAllowed: false,
    message: 'Sending all our love from overseas! So sorry we will miss the big day.',
    rsvpDate: '2026-07-15'
  },
  {
    id: 'g6',
    name: 'Zayn & Layla Khan',
    email: 'zayn.khan@example.com',
    phone: '+27 83 333 9900',
    status: 'attending',
    plusOneAllowed: true,
    plusOneName: 'Layla Khan',
    plusOneAttending: true,
    menuSelection: {
      starter: 'Butternut Soup',
      main: 'Chicken Curry',
      dessert: 'Mud Pie'
    },
    plusOneMenuSelection: {
      starter: 'Butternut Soup',
      main: 'Chicken Lasagne',
      dessert: 'Panna Cotta'
    },
    dietaryRequirements: 'Halal options preferred',
    message: 'Cannot wait for the beach ceremony!',
    tableNumber: 'Table 3',
    rsvpDate: '2026-08-02'
  },
  {
    id: 'g7',
    name: 'David & Emma Smith',
    email: 'david.smith@example.com',
    phone: '+27 82 999 0011',
    status: 'pending',
    plusOneAllowed: true,
    plusOneName: 'Emma Smith'
  }
];

/** Focal crops keep faces in frame when photos are object-cover cropped. */
export const COUPLE_ASSETS = {
  familyBench: { src: '/1.jpeg', objectPosition: '38% 30%', orientation: 'portrait' as const },
  marryMeBar: { src: '/2.jpeg', objectPosition: '42% 40%', orientation: 'landscape' as const },
  beachWalk: { src: '/3.jpeg', objectPosition: '36% 42%', orientation: 'landscape' as const },
  gardenArch: { src: '/4.jpeg', objectPosition: '50% 28%', orientation: 'portrait' as const },
  roseHeart: { src: '/5.jpeg', objectPosition: '50% 38%', orientation: 'landscape' as const },
  proposal: { src: '/6.jpeg', objectPosition: '52% 55%', orientation: 'landscape' as const },
  beachHug: { src: '/7.jpeg', objectPosition: '52% 32%', orientation: 'portrait' as const },
  oceanBalcony: { src: '/8.jpeg', objectPosition: '50% 28%', orientation: 'portrait' as const },
  holdingHands: { src: '/9.jpeg', objectPosition: '48% 28%', orientation: 'portrait' as const },
};

const WEDDING_FOLDER = '/wedding';

export const INITIAL_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-1',
    url: COUPLE_ASSETS.familyBench.src,
    title: 'Our Little Family',
    caption: 'Tia, Keshav and their little one — the heart of our story.',
    category: 'couple',
    likes: 42,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.familyBench.objectPosition,
    orientation: COUPLE_ASSETS.familyBench.orientation,
  },
  {
    id: 'photo-2',
    url: COUPLE_ASSETS.marryMeBar.src,
    title: 'Marry Me',
    caption: 'Candlelight, champagne, and the words that started it all.',
    category: 'engagement',
    likes: 38,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.marryMeBar.objectPosition,
    orientation: COUPLE_ASSETS.marryMeBar.orientation,
  },
  {
    id: 'photo-3',
    url: COUPLE_ASSETS.beachWalk.src,
    title: 'Salt Rock Shores',
    caption: 'A quiet walk along the Dolphin Coast, hand in hand.',
    category: 'couple',
    likes: 33,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.beachWalk.objectPosition,
    orientation: COUPLE_ASSETS.beachWalk.orientation,
  },
  {
    id: 'photo-4',
    url: COUPLE_ASSETS.gardenArch.src,
    title: 'Under the Lights',
    caption: 'An evening beneath the palms, just the two of us.',
    category: 'couple',
    likes: 29,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.gardenArch.objectPosition,
    orientation: COUPLE_ASSETS.gardenArch.orientation,
  },
  {
    id: 'photo-5',
    url: COUPLE_ASSETS.roseHeart.src,
    title: 'Yes to Forever',
    caption: 'Framed by a heart of roses, with the Indian Ocean behind us.',
    category: 'engagement',
    likes: 51,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.roseHeart.objectPosition,
    orientation: COUPLE_ASSETS.roseHeart.orientation,
  },
  {
    id: 'photo-6',
    url: COUPLE_ASSETS.proposal.src,
    title: 'The Proposal',
    caption: 'The moment Keshav asked — and Tia said yes.',
    category: 'engagement',
    likes: 64,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.proposal.objectPosition,
    orientation: COUPLE_ASSETS.proposal.orientation,
  },
  {
    id: 'photo-7',
    url: COUPLE_ASSETS.beachHug.src,
    title: 'Beachside Embrace',
    caption: 'Golden sand, sea breeze, and a hug we never want to end.',
    category: 'couple',
    likes: 36,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.beachHug.objectPosition,
    orientation: COUPLE_ASSETS.beachHug.orientation,
  },
  {
    id: 'photo-8',
    url: COUPLE_ASSETS.oceanBalcony.src,
    title: 'Ocean Views',
    caption: 'Overlooking the Dolphin Coast together.',
    category: 'couple',
    likes: 27,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.oceanBalcony.objectPosition,
    orientation: COUPLE_ASSETS.oceanBalcony.orientation,
  },
  {
    id: 'photo-9',
    url: COUPLE_ASSETS.holdingHands.src,
    title: 'Promised',
    caption: 'The first dance of our forever, right there on the sand.',
    category: 'engagement',
    likes: 48,
    date: '2026-08-15',
    objectPosition: COUPLE_ASSETS.holdingHands.objectPosition,
    orientation: COUPLE_ASSETS.holdingHands.orientation,
  },
  {
    id: 'p1',
    url: `${WEDDING_FOLDER}/WhatsApp%20Image%202026-08-15%20at%2016.43.43.jpeg`,
    title: 'Wedding Memory 01',
    caption: 'A special moment captured for Tia and Keshav',
    category: 'couple',
    likes: 24,
    date: '2026-08-15',
    objectPosition: 'center 32%',
    orientation: 'portrait',
  },
  {
    id: 'p2',
    url: `${WEDDING_FOLDER}/WhatsApp%20Image%202026-08-15%20at%2016.43.43%20(1).jpeg`,
    title: 'Wedding Memory 02',
    caption: 'A special moment captured for Tia and Keshav',
    category: 'couple',
    likes: 19,
    date: '2026-08-15',
    objectPosition: 'center 32%',
    orientation: 'portrait',
  },
  {
    id: 'p3',
    url: `${WEDDING_FOLDER}/WhatsApp%20Image%202026-08-15%20at%2016.43.43%20(2).jpeg`,
    title: 'Wedding Memory 03',
    caption: 'A special moment captured for Tia and Keshav',
    category: 'couple',
    likes: 15,
    date: '2026-08-15',
    objectPosition: 'center 32%',
    orientation: 'portrait',
  },
  {
    id: 'p4',
    url: `${WEDDING_FOLDER}/WhatsApp%20Image%202026-08-15%20at%2016.43.44.jpeg`,
    title: 'Wedding Memory 04',
    caption: 'A special moment captured for Tia and Keshav',
    category: 'couple',
    likes: 31,
    date: '2026-08-15',
    objectPosition: 'center 32%',
    orientation: 'portrait',
  },
  {
    id: 'p5',
    url: `${WEDDING_FOLDER}/WhatsApp%20Image%202026-08-15%20at%2016.43.44%20(1).jpeg`,
    title: 'Wedding Memory 05',
    caption: 'A special moment captured for Tia and Keshav',
    category: 'couple',
    likes: 28,
    date: '2026-08-15',
    objectPosition: 'center 32%',
    orientation: 'portrait',
  }
];
