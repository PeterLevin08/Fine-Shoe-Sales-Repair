export const SITE = {
  name: "Fine Shoe Sales & Repair",
  shortName: "Fine Shoe Repair",
  tagline: "Master Cobbler · Toronto",
  // Production domain. Set NEXT_PUBLIC_SITE_URL in your Vercel project settings
  // (e.g. https://your-domain.ca) — it propagates to canonical, Open Graph,
  // robots.txt and sitemap.xml via metadataBase. Falls back to the placeholder.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fineshoerepair.ca",
  phoneDisplay: "(416) 463-5085",
  phoneHref: "tel:+14164635085",
  email: "hello@fineshoerepair.ca",
  address: {
    street: "845 Danforth Ave",
    city: "Toronto",
    region: "ON",
    postal: "M4J 1L2",
    country: "CA",
  },
  geo: { lat: 43.6796, lng: -79.3436 },
  mapsEmbed:
    "https://www.google.com/maps?q=845+Danforth+Ave,+Toronto,+ON+M4J+1L2&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=845+Danforth+Ave+Toronto+ON+M4J+1L2",
} as const;

// Day index: 0 = Sunday ... 6 = Saturday (matches JS Date.getDay())
export type Hours = {
  day: string;
  short: string;
  open: string | null;
  close: string | null;
};

export const HOURS: Hours[] = [
  { day: "Sunday", short: "Sun", open: null, close: null },
  { day: "Monday", short: "Mon", open: null, close: null },
  { day: "Tuesday", short: "Tue", open: "10:00", close: "17:00" },
  { day: "Wednesday", short: "Wed", open: "10:00", close: "17:00" },
  { day: "Thursday", short: "Thu", open: "10:00", close: "17:00" },
  { day: "Friday", short: "Fri", open: "10:00", close: "17:00" },
  { day: "Saturday", short: "Sat", open: "10:00", close: "16:00" },
];

export const SERVICES = [
  {
    icon: "Footprints",
    title: "Shoe & Boot Resoling",
    desc: "Full and half soles in leather or rubber — the classic repair that gives quality footwear a second life.",
  },
  {
    icon: "Hammer",
    title: "Heel Tips & Heel Rebuilds",
    desc: "Worn-down heels and lost tips replaced fast, so your favourite shoes and boots stand tall again.",
  },
  {
    icon: "Layers",
    title: "Sole Repair & Guards",
    desc: "Loose, split or worn soles repaired and reinforced — plus protective sole guards for new shoes.",
  },
  {
    icon: "Ruler",
    title: "Boot & Shoe Stretching",
    desc: "Precise stretching for width, length or tight spots — a comfortable fit without losing the shape.",
  },
  {
    icon: "Wrench",
    title: "Leather Repair & Restoration",
    desc: "Scuffs, tears, stitching and refinishing on shoes, boots and leather goods, restored by hand.",
  },
  {
    icon: "Minus",
    title: "Belt Repair & Sizing",
    desc: "New holes, shortening, buckle swaps and stitching to keep a good belt in service for years.",
  },
  {
    icon: "ShoppingBag",
    title: "Purse & Bag Strap Repair",
    desc: "Broken or worn handbag straps, clasps and seams repaired or rebuilt to match the original.",
  },
  {
    icon: "Sparkles",
    title: "Shoe Shine & Polishing",
    desc: "Professional cleaning, conditioning and mirror-finish polishing that protects the leather.",
  },
] as const;

export const PROCESS = [
  {
    step: "01",
    title: "Bring them in",
    desc: "Drop by the shop on the Danforth — no appointment needed. We'll look them over with you at the counter.",
  },
  {
    step: "02",
    title: "Honest quote",
    desc: "You get a clear price and timeline up front. We only recommend repairs that are genuinely worth doing.",
  },
  {
    step: "03",
    title: "Hand-crafted repair",
    desc: "Every repair is done in-house with proper materials and decades of cobbler experience — never rushed.",
  },
  {
    step: "04",
    title: "Walk out proud",
    desc: "Pick up footwear that looks and feels renewed, ready for years more wear.",
  },
] as const;

export type Review = {
  quote: string;
  name: string;
  detail: string;
  when: string;
};

export const REVIEWS: Review[] = [
  {
    quote:
      "Great place! Replaced the heels on my worn-out Blundstones and extended the calf area of another pair of boots. The people are super nice and the services are reasonably priced. Highly recommend for shoe repair on the Danforth.",
    name: "Melissa Riggs",
    detail: "Blundstone heels & boot stretching",
    when: "3 months ago",
  },
  {
    quote:
      "I went in on a Saturday with a leather handbag that needed sewing before a Monday trip. The man was incredibly nice and had it fixed by 2:00 pm — it looks absolutely amazing. I couldn't have been happier. Beautiful work!",
    name: "Elizabeth Galli",
    detail: "Handbag strap repair",
    when: "4 months ago",
  },
  {
    quote:
      "Really kind and honest service. Instead of upselling me or doing a temporary fix on my Blundstones, they took the time to explain why the repair wouldn't hold. I appreciated the transparency — it saved me time and money.",
    name: "Sagal Haji Yusef",
    detail: "Honest advice",
    when: "6 months ago",
  },
  {
    quote:
      "My second excellent experience here — they repaired my leather belt, and today the handle on my purse. High-quality, reasonably priced repairs, and the owner even waited until I arrived slightly after closing. I highly recommend this business.",
    name: "Leslie Robbins-Conway",
    detail: "Belt & purse repair",
    when: "Repeat customer",
  },
  {
    quote:
      "I thought my work boots were finished, but they fixed them right — took them apart, rebuilt them with heavy-duty leather and even added a comfy foam collar. Now they're good for life. They also stretched a pair of cowboy boots for me. These guys are awesome!",
    name: "Mike Shore",
    detail: "Work boot rebuild",
    when: "Local Guide",
  },
  {
    quote:
      "Brought in several pairs of boots and sandals — heel caps, insoles, buckles and seams. They explained exactly what they'd do to optimize the life of my shoes, and it was all done within a week. Professional, friendly and efficient. Your leather goods are in good hands here.",
    name: "Paulina Plihern",
    detail: "Multiple boot repairs",
    when: "Local Guide",
  },
  {
    quote:
      "Great service — very polite and efficient. They also offer sole replacement, swapping your worn sole for a top-quality one, possibly even better than the original.",
    name: "Felipe Conti",
    detail: "Sole replacement",
    when: "Local Guide",
  },
  {
    quote:
      "Got a zipper fixed on my boot. Very reasonably priced and the workers were very kind :)",
    name: "Sarah Masse",
    detail: "Zipper repair",
    when: "3 months ago",
  },
  {
    quote:
      "I've been coming here forever for the best shoe repairs, and I recommend it to people all the time. They do great work and will tell you honestly if they can't do something. They've saved more pairs of shoes for me than I can count!",
    name: "Mara Cole",
    detail: "Longtime regular",
    when: "Local Guide",
  },
] as const;

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "Do I need an appointment?",
    a: "No — walk in any time we're open, Tuesday through Saturday. Bring your shoes, boots or leather goods to the counter and we'll take a look with you and give you a quote on the spot.",
  },
  {
    q: "How long will my repair take?",
    a: "It depends on the job. Many quick fixes like heel tips can be done while you wait, and most repairs are ready within a few days. We'll always give you a clear timeline up front.",
  },
  {
    q: "How much does a repair cost?",
    a: "Every repair is quoted honestly before we start, with no surprises. Most common repairs — resoling, heel tips, stretching — are very reasonably priced, and we'll tell you if a repair isn't worth doing.",
  },
  {
    q: "What can you repair?",
    a: "Shoes and boots (resoling, heels, soles, stretching), plus leather goods: handbag and purse straps, belts, zippers, and even luggage. If you're not sure, bring it in or give us a call.",
  },
  {
    q: "Can you repair Blundstones and work boots?",
    a: "Yes. We resole, replace heels and rebuild worn work boots and Blundstones with heavy-duty materials — often giving them years more life.",
  },
  {
    q: "Where are you located, and is there parking?",
    a: "We're at 845 Danforth Ave, steps from Chester and Pape stations, with street parking nearby. We're closed Sundays and Mondays.",
  },
];

export const NAV = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Visit", href: "#visit" },
] as const;
