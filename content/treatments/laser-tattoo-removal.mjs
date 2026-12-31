/* Laser Tattoo Removal - all page-specific copy.
   Every slot not listed here is taken unchanged from index.html.
   *asterisks* mark the italic accent. Keep [bracketed placeholders] as written.
   Rebuild after editing:  node tools/build-treatment.mjs laser-tattoo-removal */

/** @type {import('../../tools/build-treatment.mjs').TreatmentContent} */
export default {
  slug: 'laser-tattoo-removal',
  meta: {
    title: 'Laser Tattoo Removal in Kolkata | Doctor-Led | ESMER',
    description: 'Laser tattoo removal on the Hollywood Spectra, off Park Street, Kolkata. Tattoo and skin assessed first, then a planned course of sessions. Book a consultation.'
  },
  hero: {
    h1: ['Laser Tattoo Removal', 'in Kolkata,', 'Planned Session by Session'],
    sub: "Laser tattoo removal breaks ink down gradually over a planned course of sessions. Your doctor assesses the tattoo's size, ink depth and your skin type first.",
    chips: ['Black Ink', 'Coloured Ink', 'Skin-Type Assessment', 'Planned Sessions'],
    badgeTitle: 'Hollywood Spectra laser',
    badgeSub: 'Session-by-session plan',
    imageAlt: 'Laser tattoo removal session at ESMER, Kolkata'
  },
  trustDoctors: '5 WBMC-registered dermatologists',
  ribbon: ['Black Ink', 'Coloured Ink', 'Small Tattoos', 'Large Tattoos', 'Old Tattoos', 'Ink Depth', 'Skin Type',
    'Planned Sessions', 'Hollywood Spectra', 'Aftercare', 'Sun Protection', 'Doctor-Led', 'Gradual Fading'],
  services: {
    eyebrow: 'THE PROCESS',
    h2: 'How tattoo removal *is planned*',
    intro: 'Most tattoos need 6–10 sessions, depending on size, ink and skin type. Your doctor confirms this after assessing the tattoo.',
    tiles: [
      { badge: 'STEP 1', title: 'Assessment',
        line: "Your doctor checks the tattoo's size, ink depth and your skin type before planning.",
        chips: ['Size', 'Ink depth', 'Skin type'], imageAlt: 'Doctor assessing a tattoo before treatment' },
      { badge: 'STEP 2', title: 'Laser Sessions',
        line: '15–45 minutes each, spaced to let the skin heal.',
        chips: ['6–10 sessions'], imageAlt: 'Laser tattoo removal session' },
      { badge: 'INK', title: 'Coloured Tattoos',
        line: 'Coloured inks can be treated; some colours may need more sessions.',
        chips: ['Black ink', 'Colour ink'], imageAlt: 'Coloured tattoo before treatment' },
      { badge: 'STEP 3', title: 'Healing & Aftercare',
        line: 'The area usually settles in a few days. Keep it clean and out of the sun.',
        chips: ['2–3 days downtime', 'Sun protection'], imageAlt: 'Aftercare on treated skin' }
    ],
    ctaText: 'Not sure how many sessions your tattoo needs? Start with a consultation.'
  },
  technology: {
    h2: 'The *technology* behind your treatment',
    intro: 'Used only after a consultation, on settings your doctor chooses for your tattoo and skin.',
    // "device" picks the homepage card; its photo is reused
    cards: [
      { device: 'Hollywood Spectra', title: 'Tattoo removal',
        line: 'A laser used to remove tattoos and treat pigmentation, breaking ink down gradually over a course of sessions.' }
    ]
  },
  how: [
    'Meet a doctor. Show the tattoo and share what you want to achieve.',
    'Size, colours, ink depth and your skin type checked in person.',
    'Estimated sessions, spacing and cost, before you commit.',
    'Laser sessions with aftercare guidance and progress reviews.'
  ],
  doctors: {
    intro: "Your tattoo removal is planned and supervised by one of ESMER's dermatologists, each registered with the West Bengal Medical Council.",
    // Picks homepage cards by name; photo, degrees and WBMC number come from there
    names: ['Dr Nisha', 'Dr Ishad Aggarwal', 'Dr Farhat Fatima', 'Dr Nidhi Jindal', 'Dr Avik Ghosh']
  },
  faq: [
    { label: 'CONSULTATION & COST', items: [
      { q: 'What happens at the first consultation?',
        a: "Your doctor looks at the tattoo's size, colours, age and ink depth, along with your skin type, then estimates the number of sessions and the cost." },
      { q: 'Can every tattoo be treated?',
        a: 'Most tattoos can be treated. Your doctor tells you honestly how much fading to expect for yours before you start.' },
      { q: 'How much does tattoo removal cost?',
        a: "Cost depends on the tattoo's size, colours and the number of sessions, so the exact figure is in your plan after the consultation. [Starting price: ₹X per session]" }
    ] },
    { label: 'TREATMENT & SAFETY', items: [
      { q: 'How many sessions will I need?',
        a: 'Usually 6–10, depending on the tattoo. Ink fades gradually, session by session.' },
      { q: 'Will the tattoo disappear completely?',
        a: "Many tattoos fade significantly over a full course, but complete clearance cannot be promised. It depends on the ink, its depth, the tattoo's age and your skin." },
      { q: 'Does laser tattoo removal hurt?',
        a: 'People often compare it to a rubber band snapping on the skin. Your doctor will discuss ways to keep you comfortable.' },
      { q: 'Can coloured tattoos be removed?',
        a: 'Yes, coloured tattoos can be treated. Some colours may respond more slowly and need more sessions.' },
      { q: 'Is there any downtime?',
        a: 'Expect 2–3 days. Keep the area clean, moisturised and out of the sun while it settles.' }
    ] },
    { label: 'VISITING', items: [
      { q: 'How far apart are the sessions?',
        a: 'Your doctor sets the gap between sessions so the skin can heal fully before the next one.' },
      { q: 'Where is ESMER, and when can I visit?', a: null }   // null = keep the homepage answer
    ] }
  ],
  // The homepage's "A seasonal plan" option always follows these
  concerns: [
    'Tattoo removal: small tattoo',
    'Tattoo removal: large tattoo',
    'Tattoo removal: coloured tattoo',
    'Tattoo removal: fading for a cover-up',
    'Not sure, I need advice'
  ]
};
