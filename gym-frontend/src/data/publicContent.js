// Temporary frontend display data for Phase 2 Public Website.
// Membership plans, trainers, and gym contact details will be loaded from backend APIs in Phases 5–7.

export const STITCH_IMAGES = {
  heroDesktop:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80&sat=-100',
  heroMobile:
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80&sat=-100',
  facilityStrength:
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80&sat=-100',
  facilityConditioning:
    'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80&sat=-100',
  trainerOne:
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80&sat=-100',
  trainerTwo:
    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80&sat=-100',
  trainerThree:
    'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80&sat=-100',
};

export const MEMBERSHIP_PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    durationLabel: '1 month',
    priceInPaise: 99900,
    featured: false,
    benefits: [
      'Full physical gym access',
      'Member dashboard & attendance history',
      'Online renewal & expiry reminders',
    ],
  },
  {
    id: 'half-yearly',
    name: 'Half Yearly',
    durationLabel: '6 months',
    priceInPaise: 499900,
    featured: false,
    benefits: [
      'Full physical gym access',
      'Assigned trainer support',
      'Workout & nutrition plan access',
      'Member dashboard & attendance calendar',
    ],
  },
  {
    id: 'annual',
    name: 'Annual',
    durationLabel: '12 months',
    priceInPaise: 899900,
    featured: true,
    benefits: [
      'Full physical gym access',
      'Assigned trainer support',
      'Workout & nutrition plan access',
      'Priority expiry reminders & referral tracking',
    ],
  },
];

export const PLACEHOLDER_TRAINERS = [
  {
    id: 'trainer-placeholder-1',
    name: 'Coach Profile 01 (Placeholder)',
    role: 'Strength & Conditioning Lead · TBD',
    photoUrl: STITCH_IMAGES.trainerOne,
    specializations: ['Barbell Strength', 'Powerlifting'],
    experienceLabel: 'Experience: TBD (Placeholder)',
    bio: 'Placeholder trainer profile. Verified coach name, certifications, years of experience, and biography will be loaded once club details are finalized.',
  },
  {
    id: 'trainer-placeholder-2',
    name: 'Coach Profile 02 (Placeholder)',
    role: 'Conditioning Specialist · TBD',
    photoUrl: STITCH_IMAGES.trainerTwo,
    specializations: ['Conditioning', 'Weight Loss'],
    experienceLabel: 'Experience: TBD (Placeholder)',
    bio: 'Placeholder trainer profile. Verified coach name, certifications, years of experience, and biography will be loaded once club details are finalized.',
  },
  {
    id: 'trainer-placeholder-3',
    name: 'Coach Profile 03 (Placeholder)',
    role: 'Muscle Building & Nutrition · TBD',
    photoUrl: STITCH_IMAGES.trainerThree,
    specializations: ['Muscle Building', 'Nutrition'],
    experienceLabel: 'Experience: TBD (Placeholder)',
    bio: 'Placeholder trainer profile. Verified coach name, certifications, years of experience, and biography will be loaded once club details are finalized.',
  },
];

export const FACILITIES = [
  {
    id: 'zone-01',
    eyebrow: 'Zone 01',
    title: 'Strength & Free Weights',
    description:
      'Dedicated barbell racks, free weights, and structured lifting stations engineered for focused compound training.',
    imageUrl: STITCH_IMAGES.facilityStrength,
    imageAlt: 'Strength training floor with matte black barbells and benches',
  },
  {
    id: 'zone-02',
    eyebrow: 'Zone 02',
    title: 'Conditioning & Mobility',
    description:
      'Dedicated turf, ergometers, kettlebells, and recovery space designed to build work capacity and joint longevity.',
    imageUrl: STITCH_IMAGES.facilityConditioning,
    imageAlt: 'Conditioning studio with rowers, turf track, and kettlebells',
  },
];

export const WORKOUT_TRACKS = [
  {
    key: 'strength',
    trackLabel: 'Track 01',
    title: 'Strength Training',
    summary: 'Barbell compounds & force production',
    sessionSubtitle: 'Introductory Overview · Compound Focus',
    sessionTitle: 'Strength Training — Foundational Movement Pattern',
    meta: '60 min · Introductory Sample',
    description:
      'Focuses on multi-joint barbell and dumbbell movement patterns with controlled progressive overload and structured rest intervals.',
    exercises: [
      { name: 'Barbell Back Squat', setsReps: '4 × 5', rest: '180 sec' },
      { name: 'Romanian Deadlift', setsReps: '3 × 8', rest: '120 sec' },
      { name: 'Bulgarian Split Squat', setsReps: '3 × 10 / leg', rest: '90 sec' },
    ],
  },
  {
    key: 'weightloss',
    trackLabel: 'Track 02',
    title: 'Weight Loss',
    summary: 'Metabolic output & lean retention',
    sessionSubtitle: 'Introductory Overview · Energy Expenditure',
    sessionTitle: 'Weight Loss — Density & Resistance Circuit',
    meta: '45 min · Introductory Sample',
    description:
      'Combines full-body resistance exercises with sustained conditioning intervals to support caloric output while preserving muscle.',
    exercises: [
      { name: 'Goblet Squat', setsReps: '4 × 12', rest: '60 sec' },
      { name: 'Kettlebell Swing', setsReps: '4 × 15', rest: '60 sec' },
      { name: 'Rowing Ergometer', setsReps: '4 × 400m', rest: '90 sec' },
    ],
  },
  {
    key: 'muscle',
    trackLabel: 'Track 03',
    title: 'Muscle Building',
    summary: 'Controlled hypertrophy & volume',
    sessionSubtitle: 'Introductory Overview · Upper Hypertrophy',
    sessionTitle: 'Muscle Building — Push & Pull Volume',
    meta: '55 min · Introductory Sample',
    description:
      'Emphasizes mechanical tension, controlled eccentric tempo, and balanced push/pull training volume across major muscle groups.',
    exercises: [
      { name: 'Incline Dumbbell Press', setsReps: '4 × 10', rest: '90 sec' },
      { name: 'Chest-Supported Row', setsReps: '4 × 10', rest: '90 sec' },
      { name: 'Lateral Raise', setsReps: '3 × 15', rest: '60 sec' },
    ],
  },
  {
    key: 'conditioning',
    trackLabel: 'Track 04',
    title: 'Fitness & Conditioning',
    summary: 'Work capacity & aerobic engine',
    sessionSubtitle: 'Introductory Overview · Turf & Ergs',
    sessionTitle: 'Fitness & Conditioning — Aerobic Intervals',
    meta: '40 min · Introductory Sample',
    description:
      'Builds cardiovascular stamina, sled power, and repeatable recovery between high-effort intervals.',
    exercises: [
      { name: 'Turf Sled Push', setsReps: '6 × 25m', rest: '60 sec' },
      { name: 'Concept2 Row', setsReps: '6 × 250m', rest: '60 sec' },
      { name: 'Recovery Spin', setsReps: '6 × 60 sec', rest: 'Active' },
    ],
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'testimonial-1',
    quote:
      'The first gym where I never feel rushed and actually understand why every set is in my weekly program.',
    author: 'Member Story Placeholder 01 — Annual Member',
  },
  {
    id: 'testimonial-2',
    quote:
      'Clean, calm, and disciplined. Having my attendance, workouts, and renewal status in one place keeps me consistent.',
    author: 'Member Story Placeholder 02 — Half Yearly Member',
  },
];

export const GYM_CONTACT_PLACEHOLDERS = {
  address: 'TBD (Physical gym address to be updated)',
  openingHours: 'TBD (Opening hours to be confirmed)',
  email: 'TBD',
  phone: 'TBD',
  social: 'TBD (Social media links pending)',
};
