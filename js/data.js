/**
 * Infinity Gym — Structured Data Loader (classic deferred script)
 * Single source of truth: loads data/content.json + asset-manifest.json over HTTP(S).
 * Provides an exact inline fallback only when opened directly via file:// or if fetch fails.
 */
(function () {
  var INR = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  window.INFINITY_FORMAT_INR = function (amount) {
    return typeof amount === 'number' ? INR.format(amount) : '';
  };

  var FALLBACK_CONTENT = {
    brand: 'Infinity Gym',
    fictionalDemo: true,
    contact: { phone: '', email: '', whatsapp: '', address: '', hours: '', mapsUrl: '' },
    marquee: [
      'STRENGTH TRAINING',
      'BOXING',
      'CONDITIONING',
      'MOBILITY',
      'PERSONAL COACHING',
    ],
    membershipPricing: {
      currency: 'INR',
      billingPeriod: 'month',
      isDemo: true,
      disclosure: 'Illustrative demo prices across billing cycles. No payments or memberships are processed.',
      billingCycles: [
        { id: 'monthly', label: 'Monthly', shortPeriod: '/month', months: 1 },
        { id: 'quarterly', label: 'Quarterly', shortPeriod: '/3 months', months: 3 },
        { id: 'halfyearly', label: 'Half-Yearly', shortPeriod: '/6 months', months: 6 },
        { id: 'annual', label: 'Annual', shortPeriod: '/year', months: 12 },
      ],
    },
    intro: {
      statement: 'Whether it is your first week in a gym or your fifth year under the bar, Infinity Gym brings clear coaching, calm floor space, and durable equipment together under one roof.',
      highlights: [
        { label: 'Strength & Barbell', detail: 'Dedicated racks & platforms' },
        { label: 'Conditioning', detail: 'Intervals & engine work' },
        { label: 'Boxing Studio', detail: 'Heavy bags & training ring' },
        { label: 'Mobility & Recovery', detail: 'Range & active reset' },
      ],
    },
    training: [
      {
        id: 'strength',
        title: 'Strength Training',
        subtitle: 'Compound barbell lifting',
        image: 'Assets/02_Training/strength.webp',
        alt: 'Athlete performing a loaded barbell back squat inside a black and red power rack',
        description: 'Guided and independent strength sessions centered on foundational squats, presses, hinges, and steady progression on dedicated lifting platforms.',
        suitableFor: 'First-time lifters learning safe form as well as experienced members following structured strength blocks.',
        benefits: ['Build practical, full-body strength at your pace', 'Consistent rack access without waiting in long queues', 'Clear, trackable progression from week to week'],
        equipment: 'Power racks, Olympic barbells, calibrated bumper plates, flat and adjustable benches.',
      },
      {
        id: 'conditioning',
        title: 'Conditioning',
        subtitle: 'Cardio endurance and pacing',
        image: 'Assets/02_Training/conditioning.webp',
        alt: 'Athlete riding an air bike during a conditioning interval inside a charcoal gym',
        description: 'Scalable interval sessions pairing air bikes, kettlebells, and timed rounds to improve everyday stamina and energy without exhausting your joints.',
        suitableFor: 'Beginners building base fitness and members balancing cardio endurance alongside strength days.',
        benefits: ['Improve everyday stamina and heart-rate recovery', 'Easily scale pace and resistance to your comfort level', 'Pairs smoothly with strength training'],
        equipment: 'Air bikes, treadmills, upright cardio units, kettlebells, and medicine balls.',
      },
      {
        id: 'boxing',
        title: 'Boxing',
        subtitle: 'Technique, footwork and bag rounds',
        image: 'Assets/02_Training/boxing.webp',
        alt: 'Boxer wearing crimson hand wraps striking a heavy bag',
        description: 'Focused non-intimidating bag rounds covering basic stance, guard, coordination, and footwork inside a dedicated boxing room.',
        suitableFor: 'Anyone curious about boxing for fitness and stress relief — no prior sparring or fighting experience needed.',
        benefits: ['Learn clean fundamentals, balance, and rhythm', 'Sharpen coordination and focus during guided rounds', 'Engaging full-body workout away from treadmills'],
        equipment: 'Suspended leather heavy bags, rigid steel rig framing, and a red-roped training ring.',
      },
      {
        id: 'mobility',
        title: 'Mobility & Recovery',
        subtitle: 'Joint comfort and reset',
        image: 'Assets/02_Training/mobility.webp',
        alt: 'Athlete stretching on a gym floor mat next to a foam roller',
        description: 'Calm floor-based work keeping hips, shoulders, ankles, and your back moving freely so regular training stays comfortable week after week.',
        suitableFor: 'Desk workers, beginners easing into movement, and lifters wanting smoother warm-ups and post-session recovery.',
        benefits: ['Support comfortable squat, hinge, and overhead movement', 'Ease everyday stiffness after work or training', 'Quiet dedicated space away from heavy lifting lanes'],
        equipment: 'High-density floor mats, foam rollers, kettlebells, and open recovery floor.',
      },
    ],
    facilities: [
      {
        id: 'free-weights',
        title: 'Free-Weights Zone',
        conceptLabel: 'Illustrative zone concept',
        image: 'Assets/03_Facilities/free-weights.webp',
        alt: 'Rows of black steel power racks across dark rubber gym flooring',
        description: 'Heavy-duty racks arranged along shock-absorbing rubber flooring with clear lifting lanes and restrained architectural lighting.',
      },
      {
        id: 'cardio',
        title: 'Cardio Floor',
        conceptLabel: 'Illustrative zone concept',
        image: 'Assets/03_Facilities/cardio.webp',
        alt: 'Row of treadmills and cardio bikes beside tall industrial windows',
        description: 'Daylight endurance bay beside tall steel-framed windows with comfortable spacing between treadmills and upright cardio units.',
      },
      {
        id: 'boxing-studio',
        title: 'Boxing Studio',
        conceptLabel: 'Illustrative zone concept',
        image: 'Assets/03_Facilities/boxing-studio.webp',
        alt: 'Suspended leather heavy bags beside a boxing ring with red ropes',
        description: 'Dedicated striking zone combining leather heavy bags on rigid black steel framing with a full red-roped training ring.',
      },
      {
        id: 'equipment-area',
        title: 'Equipment Area',
        conceptLabel: 'Illustrative zone concept',
        image: 'Assets/03_Facilities/equipment-detail.webp',
        alt: 'Racks of matte hex dumbbells and black and red cast-iron kettlebells',
        description: 'Matte hex dumbbells and cast-iron kettlebells staged cleanly on heavy steel racks against textured concrete.',
      },
      {
        id: 'reception',
        title: 'Reception & Lockers',
        conceptLabel: 'Illustrative amenity concept',
        image: 'Assets/03_Facilities/reception-concept.webp',
        alt: 'Warm oak and concrete gym reception desk with dark steel lockers, hydration station, and daylight windows',
        description: 'A calm entry lounge pairing a warm oak reception desk, matte steel lockers, bench seating, and a minimalist hydration station.',
      },
    ],
    coaches: [
      {
        id: 'strength-coach',
        role: 'Strength Coach',
        specialty: 'Barbell mechanics',
        image: 'Assets/04_Coaches/strength-coach.webp',
        alt: 'Illustrative strength coach wearing a black shirt with folded arms',
        description: 'Helps members build confident bracing, safe bar path, and steady progression across foundational lifts.',
      },
      {
        id: 'conditioning-coach',
        role: 'Conditioning Coach',
        specialty: 'Stamina & pacing',
        image: 'Assets/04_Coaches/conditioning-coach.webp',
        alt: 'Illustrative conditioning coach holding a red gym towel',
        description: 'Structures approachable interval pacing and aerobic conditioning tailored to your starting fitness level.',
      },
      {
        id: 'boxing-coach',
        role: 'Boxing Coach',
        specialty: 'Striking & footwork',
        image: 'Assets/04_Coaches/boxing-coach.webp',
        alt: 'Illustrative boxing coach holding black and red boxing gloves',
        description: 'Guides stance fundamentals, footwork balance, bag technique, and composed round control.',
      },
      {
        id: 'mobility-coach',
        role: 'Mobility Coach',
        specialty: 'Movement quality',
        image: 'Assets/04_Coaches/mobility-coach.webp',
        alt: 'Illustrative mobility coach wearing a charcoal zip jacket',
        description: 'Builds joint control, practical warm-ups, and calm floor recovery matched to everyday movement needs.',
      },
    ],
    experience: [
      {
        id: 'onboarding',
        title: 'Guidance on day one',
        image: 'Assets/07_Experience/beginner-onboarding.webp',
        alt: 'Coach demonstrating a dumbbell goblet squat cue to a smiling first-time beginner in a sunlit gym',
        description: 'Starting out can feel overwhelming. Patient one-on-one posture cues and clear explanations help first-time members feel at home quickly.',
      },
      {
        id: 'community',
        title: 'Approachable group energy',
        image: 'Assets/07_Experience/group-community.webp',
        alt: 'Small diverse group of everyday adults smiling during a guided kettlebell and mobility session',
        description: 'Everyday adults training side by side at their own pace — encouraging, focused, and free from ego or intimidation.',
      },
      {
        id: 'recovery',
        title: 'Calm space to reset',
        image: 'Assets/07_Experience/recovery-mobility.webp',
        alt: 'Two adult members stretching and foam rolling on black mats in a bright concrete corner with plants',
        description: 'A sunlit floor corner set aside for stretching, foam rolling, and winding down cleanly before heading back into your day.',
      },
    ],
    membership: [
      {
        id: 'foundation',
        name: 'Foundation',
        price: 1499,
        prices: { monthly: 1499, quarterly: 4199, halfyearly: 7999, annual: 14999 },
        tagline: 'Independent training',
        bestFor: 'Independent training and general fitness.',
        description: 'Strength, cardio and mobility access for consistent self-guided workouts.',
        featured: false,
        features: ['Independent open-floor training', 'Strength floor & power racks', 'Cardio floor access', 'Mobility & recovery area'],
        cta: 'Enquire about Foundation',
      },
      {
        id: 'performance',
        name: 'Performance',
        price: 2299,
        prices: { monthly: 2299, quarterly: 6499, halfyearly: 12299, annual: 22999 },
        tagline: 'Complete training experience',
        bestFor: 'Members wanting extra training disciplines and structure.',
        description: 'Foundation access plus conditioning zones, boxing studio and structured training support.',
        featured: true,
        features: ['Everything in Foundation', 'Conditioning zone & intervals', 'Boxing studio & heavy bags', 'Structured training support'],
        cta: 'Enquire about Performance',
      },
      {
        id: 'coaching',
        name: 'Coaching',
        price: 3999,
        prices: { monthly: 3999, quarterly: 11299, halfyearly: 21499, annual: 39999 },
        tagline: 'Dedicated guidance',
        bestFor: 'Beginners or goal-focused members wanting 1-on-1 guidance.',
        description: 'Complete club access paired with individual coaching and personal training structure.',
        featured: false,
        features: ['Full club access', 'Individual 1-on-1 coaching', 'Personal training structure', 'Dedicated ongoing guidance'],
        cta: 'Enquire about Coaching',
      },
    ],
    comparison: [
      { feature: 'Strength floor & power racks', foundation: true, performance: true, coaching: true },
      { feature: 'Cardio floor & endurance bay', foundation: true, performance: true, coaching: true },
      { feature: 'Mobility & recovery area', foundation: true, performance: true, coaching: true },
      { feature: 'Conditioning interval zones', foundation: false, performance: true, coaching: true },
      { feature: 'Boxing studio & heavy bags', foundation: false, performance: true, coaching: true },
      { feature: 'Structured training support', foundation: false, performance: true, coaching: true },
      { feature: '1-on-1 personal training structure', foundation: false, performance: false, coaching: true },
      { feature: 'Dedicated ongoing coaching', foundation: false, performance: false, coaching: true },
    ],
    faqs: [
      {
        q: 'Is Infinity Gym suitable for complete beginners?',
        a: 'Yes. Every training discipline — including strength, conditioning, boxing, and mobility — is designed to scale to your starting point. First-time members who want extra confidence can choose Coaching for individual guidance.',
      },
      {
        q: 'What is the difference between Foundation, Performance, and Coaching?',
        a: 'Foundation covers independent open-floor training across strength, cardio, and mobility. Performance adds conditioning zones, boxing studio access, and structured training support. Coaching includes full club access with dedicated 1-on-1 guidance.',
      },
      {
        q: 'Do I need prior experience for the boxing studio?',
        a: 'No. Boxing sessions are structured around fundamentals, stance, footwork, and controlled bag work — built for fitness and coordination without requiring sparring.',
      },
      {
        q: 'Which facilities are included during a visit?',
        a: 'Illustrative club zones include the free-weights floor, daylight cardio bay, boxing studio, dumbbell and kettlebell area, and a concept reception and locker lounge.',
      },
      {
        q: 'How does the enquiry process work?',
        a: 'Click any membership button to open the enquiry dialog with your chosen plan and demo monthly rate pre-selected. On this portfolio preview, the form validates locally in your browser without sending data to a server.',
      },
      {
        q: 'Are the listed rates final quotes?',
        a: 'No. The displayed Monthly, Quarterly (3-month), Half-Yearly (6-month), and Annual rates are illustrative demo prices for presentation purposes only. No payments, contracts, or real memberships are processed on this site.',
      },
    ],
  };

  function loadJson(url) {
    return fetch(url, { cache: 'default' }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  window.INFINITY_GYM_DATA = {
    fallbackContent: FALLBACK_CONTENT,
    load: function () {
      if (location.protocol === 'file:') {
        return Promise.resolve({ content: FALLBACK_CONTENT, manifest: null, source: 'fallback' });
      }
      return Promise.all([
        loadJson('data/content.json').catch(function () { return FALLBACK_CONTENT; }),
        loadJson('asset-manifest.json').catch(function () { return null; }),
      ]).then(function (results) {
        return { content: results[0], manifest: results[1], source: 'json' };
      });
    },
  };
})();
