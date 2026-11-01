// All program content lives here. The Home page cards and the
// ProgramDetail page (/programs/:slug) both read from this one array,
// so adding a program means adding one object — no new page file.

export const programs = [
  {
    slug: "strength-training",
    title: "STRENGTH TRAINING",
    name: "Strength Training",
    contactValue: "strength", // value used by the Contact form dropdown
    // Home page card
    description:
      "Build muscle, improve posture, and boost confidence with structured resistance sessions.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXCEBm7Xm6UWTqIeiuWKtcVrRhaYoz0M3bOJZfB2ZiIOOfrfcT63BrCfo&s=10",
    alt: "Strength training",
    // Detail page
    heroClass: "strength-bg",
    badge: "POWER & HYPERTROPHY",
    tagline:
      "Build lean muscle, increase bone density, and develop raw physical power with precision barbell, dumbbell, and compound movement programming.",
    stats: [
      { label: "Intensity", value: "High (85%)" },
      { label: "Duration", value: "60 Mins" },
      { label: "Frequency", value: "4 Days / Wk" },
      { label: "Skill Level", value: "All Levels" },
    ],
    overview:
      "Our Strength Training curriculum combines progressive overload methodologies with biomechanically sound exercise mechanics. Whether your goal is breaking personal records in the big three lifts (Squat, Bench, Deadlift) or building a sculpted, functional physique, our program delivers measurable results.",
    benefits: [
      "Maximizes lean muscle mass & metabolic rate",
      "Enhances joint integrity and core stability",
      "Individualized weight progression & tracking metrics",
    ],
    equipment: {
      title: "Equipment & Focus",
      text: "Olympic Barbells, Bumper Plates, Power Racks, Dumbbells up to 50kg, Cable Stations, and Hammer Strength Iso-Lateral machines.",
      label: "Primary Muscle Target",
      value: "Full Body Hypertrophy & CNS Strength",
    },
    scheduleTitle: "Weekly Training Routine",
    schedule: [
      {
        day: "Day 1 - Monday",
        title: "Upper Body Power",
        text: "Heavy bench press, barbell rows, overhead press, and pull-up overload sets.",
      },
      {
        day: "Day 2 - Tuesday",
        title: "Lower Body Strength",
        text: "Back squats, Romanian deadlifts, Bulgarian split squats, and calf work.",
      },
      {
        day: "Day 3 - Thursday",
        title: "Hypertrophy Push & Pull",
        text: "Incline dumbbell press, chest-supported rows, lateral raises, and arm isolation.",
      },
      {
        day: "Day 4 - Friday",
        title: "Posterior Chain & Core",
        text: "Conventional deadlifts, hip thrusts, hamstring curls, and weighted ab work.",
      },
    ],
    coach: {
      name: "Marcus Vance",
      title: "Head Strength Coach • CSCS Certified",
      photo:
        "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=300&auto=format&fit=crop&q=80",
      bio: "With over 12 years of coaching collegiate powerlifters and physique athletes, Marcus emphasizes immaculate technique, injury prevention, and periodized strength progressions.",
    },
    plans: [
      {
        name: "Drop-In Session",
        price: "$25",
        period: "/ day",
        features: [
          "1 Guided Strength Session",
          "Full Locker Room Access",
          "Post-Workout Shake Included",
        ],
      },
      {
        name: "Monthly Unlimited",
        price: "$99",
        period: "/ mo",
        featured: true,
        features: [
          "Unlimited Strength Classes",
          "Open Gym Access 24/7",
          "Monthly InBody Body Scan",
          "Personalized Workout App",
        ],
      },
      {
        name: "1-on-1 VIP Coaching",
        price: "$249",
        period: "/ mo",
        features: [
          "8 Private Personal Training Sessions",
          "Custom Periodized Macro Plan",
          "Weekly Video Form Analysis",
          "Priority Facility Booking",
        ],
      },
    ],
    cta: {
      title: "Ready To Build Real Strength?",
      text: "Book your complimentary initial assessment session and tour our championship equipment.",
      button: "GET STARTED TODAY",
    },
  },
  {
    slug: "cardio-fitness",
    title: "CARDIO FITNESS",
    name: "Cardio Fitness",
    contactValue: "cardio",
    description:
      "Increase endurance and burn calories with high-energy cardio routines for all levels.",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/cardio-equipment1-6908cb9a0ec0e.jpg?crop=0.8666666666666667xw:1xh;center,top&resize=1200:*",
    alt: "Cardio workout",
    heroClass: "cardio-bg",
    badge: "STAMINA & ENDURANCE",
    tagline:
      "Ignite your metabolism, elevate cardiovascular conditioning, and boost lung capacity through high-octane HIIT, rowing, sprint intervals, and tempo conditioning.",
    stats: [
      { label: "Intensity", value: "Dynamic (75-90%)" },
      { label: "Duration", value: "45 Mins" },
      { label: "Calorie Burn", value: "600+ kcal" },
      { label: "Format", value: "HIIT & Zones" },
    ],
    overview:
      "The VYBE Cardio Fitness architecture integrates heart-rate zone training (Zones 2 through 5) with high-intensity interval conditioning. Our science-backed pacing strategies help you shred body fat, improve VO2 max, and build boundless athletic stamina.",
    benefits: [
      "Dramatically elevates VO2 max and stamina",
      "Promotes excess post-exercise oxygen consumption (EPOC calorie burn)",
      "Heart-rate monitor display telemetry in all studio rooms",
    ],
    equipment: {
      title: "Equipment & Technology",
      text: "Skillmill curved treadmills, Concept2 Rowers, Assault AirBikes, SkiErgs, Plyo boxes, and heart-rate telemetry tracking.",
      label: "Core Benefit",
      value: "Cardiovascular Health & High Energy",
    },
    scheduleTitle: "Weekly Cardio Schedule",
    schedule: [
      {
        day: "Monday",
        title: "HIIT Velocity Surge",
        text: "Sprint intervals on Skillmills alternating with box jumps and battle ropes.",
      },
      {
        day: "Wednesday",
        title: "Row & Erg Endurance",
        text: "Pyramid distance pacing on Concept2 Rowers and SkiErgs targeting aerobic threshold.",
      },
      {
        day: "Friday",
        title: "Metabolic Inferno",
        text: "Full-body kettlebell swings, burpees, sled pushes, and Assault Bike sprints.",
      },
      {
        day: "Saturday",
        title: "Zone 2 Aerobic Base",
        text: "Steady-state fat oxidation run and spin sessions for deep cellular recovery.",
      },
    ],
    coach: {
      name: "Elena Rostova",
      title: "Master Endurance Coach • Triathlete & NASM-CPT",
      photo:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      bio: "Elena has trained marathon runners, ironman athletes, and everyday fitness enthusiasts to unlock next-level endurance with strategic pacing and heart-rate zone periodization.",
    },
    plans: [
      {
        name: "Cardio Pass",
        price: "$20",
        period: "/ day",
        features: [
          "1 Cardio Studio Class",
          "Heart Rate Strap Rental",
          "Electrolyte Hydration Drink",
        ],
      },
      {
        name: "Endurance Pro",
        price: "$89",
        period: "/ mo",
        featured: true,
        features: [
          "Unlimited Cardio & HIIT Classes",
          "Free Heart Rate Telemetry Strap",
          "Bi-Weekly VO2 Max Testing",
          "Open Cardio Deck Access 24/7",
        ],
      },
      {
        name: "Hybrid Athlete",
        price: "$149",
        period: "/ mo",
        features: [
          "All Strength & Cardio Classes",
          "Personal Pacing Strategy Plan",
          "Nutrition Macro Consultation",
          "Recovery Lounge Access",
        ],
      },
    ],
    cta: {
      title: "Ready To Elevate Your Endurance?",
      text: "Join an energetic studio workout today and feel the surge in your daily stamina.",
      button: "START YOUR FREE TRIAL",
    },
  },
  {
    slug: "flexibility-mobility",
    title: "FLEXIBILITY & MOBILITY",
    name: "Flexibility & Mobility",
    contactValue: "flexibility",
    description:
      "Improve your range of motion and recover faster with guided stretching practices.",
    image:
      "https://hips.hearstapps.com/hmg-prod/images/mobility-flexibility-1626794520.jpg?crop=0.671xw:1.00xh;0.166xw,0&resize=1200:*",
    alt: "Flexibility and mobility session",
    heroClass: "flexibility-bg",
    badge: "RECOVERY & MOTION",
    tagline:
      "Unlock joint freedom, release muscular tension, improve postural alignment, and accelerate recovery with guided dynamic stretching, yoga flow, and myofascial release.",
    stats: [
      { label: "Intensity", value: "Low-Moderate" },
      { label: "Duration", value: "50 Mins" },
      { label: "Focus", value: "Joint Health" },
      { label: "Suitability", value: "All Ages" },
    ],
    overview:
      "Modern lifestyle and intense lifting routines often cause muscular stiffness, tight hip flexors, and rounded shoulders. Our Flexibility & Mobility sessions combine Functional Range Conditioning (FRC), gentle active flows, and breathing methodologies to restore natural posture and athletic fluidity.",
    benefits: [
      "Relieves lower back, neck, and shoulder tightness",
      "Expands active range of motion for deeper squats and lifts",
      "Decreases injury risk through tendon and ligament resilience",
    ],
    equipment: {
      title: "Tools & Modalities",
      text: "Theragun Percussive Massagers, Foam Rollers, Mobility Bands, Yoga Blocks, Inversion Tables, and Infrared Heating Mats.",
      label: "Target Benefit",
      value: "Postural Alignment & Deep Muscle Recovery",
    },
    scheduleTitle: "Weekly Session Flow",
    schedule: [
      {
        day: "Tuesday",
        title: "Hip & Pelvis Unlocking",
        text: "90/90 mobility drills, frog stretch, active pigeon, and glute activation.",
      },
      {
        day: "Thursday",
        title: "Spine & Shoulder Restoration",
        text: "Thoracic spine rotations, cat-cow variations, wall angels, and lat openers.",
      },
      {
        day: "Saturday",
        title: "Vinyasa Recovery Flow",
        text: "Flowing dynamic yoga sequences designed to stretch tired connective tissues.",
      },
      {
        day: "Sunday",
        title: "Breathwork & Fascia Release",
        text: "Guided myofascial roller techniques paired with parasympathetic down-regulation.",
      },
    ],
    coach: {
      name: "Sarah Lin",
      title: "Mobility Specialist • FRCms & E-RYT 500 Certified",
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
      bio: "Sarah specializes in biomechanics and restorative movement. She helps athletes and desk professionals regain pain-free movement, spinal health, and graceful joint mechanics.",
    },
    plans: [
      {
        name: "Single Flow",
        price: "$20",
        period: "/ class",
        features: [
          "1 Mobility & Stretch Class",
          "Theragun Lounge Access",
          "Aromatherapy Towel",
        ],
      },
      {
        name: "Restore Unlimited",
        price: "$79",
        period: "/ mo",
        featured: true,
        features: [
          "Unlimited Mobility & Yoga Classes",
          "Infrared Sauna & Cold Plunge",
          "Monthly Postural Assessment",
          "Free Premium Yoga Mat",
        ],
      },
      {
        name: "Total Recovery Club",
        price: "$139",
        period: "/ mo",
        features: [
          "All Strength, Cardio & Stretch",
          "Weekly Assisted Stretch (30 min)",
          "Sauna & Ice Bath Unlimited",
          "Custom Mobility Protocol App",
        ],
      },
    ],
    cta: {
      title: "Move Freely. Live Pain-Free.",
      text: "Book a restorative mobility session this week and feel the transformative difference in your body.",
      button: "BOOK YOUR SESSION",
    },
  },
  {
    slug: "nutrition-coaching",
    title: "NUTRITION COACHING",
    name: "Nutrition Coaching",
    contactValue: "nutrition",
    description:
      "Support your progress with meal planning, guidance, and wellness tips tailored to you.",
    image: "https://blog.nasm.org/hubfs/nutrition-coach-questions.jpg",
    alt: "Nutrition coaching",
    heroClass: "nutrition-bg",
    badge: "FUEL & WELLNESS",
    tagline:
      "Optimize your body composition, boost daily energy, and achieve sustainable wellness with science-based macronutrient planning and 1-on-1 registered dietitian guidance.",
    stats: [
      { label: "Approach", value: "Flexible Macro" },
      { label: "Consultations", value: "Bi-Weekly" },
      { label: "Biomarkers", value: "InBody Scans" },
      { label: "Format", value: "App + 1-on-1" },
    ],
    overview:
      "You cannot out-train a poor diet. At THE VYBE, our registered sports nutritionists craft customized meal strategies that fuel muscle recovery, balance hormones, and eliminate confusing diet fads. We focus on long-term sustainability rather than extreme restriction.",
    benefits: [
      "Customized caloric & macronutrient targets tailored to your goals",
      "Weekly accountability check-ins and meal adjustments",
      "Supplement protocols and hydration optimization",
    ],
    equipment: {
      title: "Tools & Deliverables",
      text: "InBody 770 Body Composition Analysis, Digital Recipe Book, Grocery Shopping Guides, and 24/7 Coach Chat via our App.",
      label: "Target Focus",
      value: "Metabolic Health & Sustainable Fat Loss",
    },
    scheduleTitle: "Coaching Roadmap",
    schedule: [
      {
        day: "Phase 1 - Week 1-2",
        title: "Metabolic Assessment",
        text: "Full InBody composition scan, dietary habit audit, and baseline caloric calculation.",
      },
      {
        day: "Phase 2 - Week 3-6",
        title: "Macro Calibration",
        text: "Structured protein, carb, and fat distributions with tailored meal prep blueprints.",
      },
      {
        day: "Phase 3 - Week 7-10",
        title: "Performance Fueling",
        text: "Pre and post-workout nutrient timing, hydration targets, and micronutrient balancing.",
      },
      {
        day: "Phase 4 - Week 11+",
        title: "Lifestyle Maintenance",
        text: "Intuitive eating protocols and behavioral frameworks for lifetime adherence.",
      },
    ],
    coach: {
      name: "Dr. David Thorne",
      title: "Head of Sports Nutrition • RD, PhD in Exercise Metabolism",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      bio: "Dr. Thorne has served as nutrition advisor for Olympic squads and professional sports franchises. He empowers clients with evidence-based nutrition science simplified for daily life.",
    },
    plans: [
      {
        name: "Starter Blueprint",
        price: "$49",
        period: "/ one-time",
        features: [
          "1 Full InBody Scan",
          "Custom Macro Calculation",
          "7-Day Sample Meal Plan",
        ],
      },
      {
        name: "Complete Coaching",
        price: "$119",
        period: "/ mo",
        featured: true,
        features: [
          "Bi-Weekly 1-on-1 Video Calls",
          "Unlimited InBody Body Scans",
          "24/7 In-App Coach Messaging",
          "Adaptive Macro Adjustments",
        ],
      },
      {
        name: "Total Transformation",
        price: "$199",
        period: "/ mo",
        features: [
          "Weekly 1-on-1 Consultations",
          "Full Gym & Class Access",
          "Personalized Grocery Delivery List",
          "Supplement Package Included",
        ],
      },
    ],
    cta: {
      title: "Transform Your Relationship With Food.",
      text: "Schedule your initial nutrition consultation and unlock the fuel your body deserves.",
      button: "CONSULT A NUTRITIONIST",
    },
  },
];

export function findProgram(slug) {
  return programs.find((program) => program.slug === slug);
}

// Choices for the "Interested Program" dropdown on the Contact page.
export const programOptions = [
  ...programs.map((program) => ({
    value: program.contactValue,
    label: program.name,
  })),
  { value: "general", label: "General Membership" },
];
