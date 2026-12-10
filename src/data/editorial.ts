export interface CareGuide {
  id: string
  category:
    | 'Nutrition'
    | 'Grooming'
    | 'Health'
    | 'Behaviour'
    | 'Training'
    | 'Kitten care'
    | 'Senior cats'
    | 'Home safety'
    | 'Exercise'
  title: string
  reviewedDate: string
  summary: string
  image: string
  fallbackImage: string
  steps: string[]
  quickTips: string[]
  warning: string
  references: string[]
}

export interface JournalArticle {
  id: string
  title: string
  subtitle: string
  collection: string
  author: string
  date: string
  readTime: string
  image: string
  fallbackImage: string
  toc: string[]
  sections: { heading: string; body: string }[]
}

export interface CommunityComment {
  id: string
  author: string
  text: string
  time: string
}

export interface CommunityPost {
  id: string
  author: string
  handle: string
  breedTag: string
  caption: string
  image: string
  fallbackImage: string
  likes: number
  liked?: boolean
  createdAt: string
  comments: CommunityComment[]
}

export const careGuides: CareGuide[] = [
  {
    id: 'nutrition-hydration',
    category: 'Nutrition',
    title: 'Balanced Feline Nutrition & Everyday Hydration',
    reviewedDate: 'October 2026',
    summary:
      'Cats are obligate carnivores whose bodies rely on animal-based protein, taurine, and steady moisture intake.',
    image: 'https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Choose a complete and balanced diet matched to life stage (kitten, adult, or senior).',
      'Include wet food daily to naturally boost water intake and support urinary health.',
      'Place wide ceramic or stainless-steel water bowls away from food and litter trays.',
      'Measure daily calories to keep a healthy waist—use puzzle feeders for dry kibble.',
    ],
    quickTips: [
      'Many cats drink noticeably more from a quiet ceramic water fountain.',
      'Transition to any new food slowly over 7–10 days to avoid stomach upset.',
    ],
    warning:
      'Never feed onions, garlic, grapes, raisins, chocolate, xylitol, or cooked bones. Sudden appetite loss lasting over 24 hours warrants a veterinary check.',
    references: [
      'WSAVA Global Nutrition Guidelines',
      'International Cat Care (iCatCare) Feeding Advice',
    ],
  },
  {
    id: 'grooming-rituals',
    category: 'Grooming',
    title: 'Calm Brushing, Coat Care & Nail Trims',
    reviewedDate: 'October 2026',
    summary:
      'Turning coat care into a five-minute, treat-paired ritual reduces hairballs, prevents matting, and helps you spot skin changes early.',
    image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Start when your cat is sleepy and relaxed, stroking the cheeks before introducing the brush.',
      'Use a rubber grooming glove for shorthairs and a wide-tooth metal comb for medium/long coats.',
      'Trim only the clear curved tip of each claw every 2–3 weeks, avoiding the pink quick.',
      'Finish every session with praise and a favourite lickable treat.',
    ],
    quickTips: [
      'Brush in the direction of fur growth and pause immediately if the tail flicks sharply.',
      'Check behind ears, armpits, and trousers—those areas mat first on longhaired breeds.',
    ],
    warning:
      'Never use scissors to cut tight mats close to a cat’s delicate skin—ask a veterinarian or feline groomer to safely clip them.',
    references: [
      'AAFP Feline-Friendly Handling Guidelines',
      'International Cat Care Coat Maintenance',
    ],
  },
  {
    id: 'preventive-health',
    category: 'Health',
    title: 'Preventive Checkups & Subtle Illness Signs',
    reviewedDate: 'October 2026',
    summary:
      'Cats instinctively hide discomfort. Knowing their normal habits helps you partner early with a veterinarian.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Schedule annual wellness exams (and twice-yearly visits for cats aged 10+).',
      'Keep vaccinations, microchip registration, and parasite prevention current.',
      'Track subtle baseline habits: daily water consumption, litter output, and jump height.',
      'Leave the carrier out as a cosy bed so vet travel feels far less stressful.',
    ],
    quickTips: [
      'A spritz of feline facial pheromone inside the carrier 15 minutes before departure helps calm nerves.',
      'Photograph unusual skin spots or episodes to show your vet clearly.',
    ],
    warning:
      'Open-mouth panting at rest, repeated straining in the litter box without urine, or sudden lethargy are urgent emergencies—contact an emergency vet right away.',
    references: [
      'AAHA / AAFP Feline Life Stage Guidelines',
      'Cornell Feline Health Center',
    ],
  },
  {
    id: 'behaviour-body-language',
    category: 'Behaviour',
    title: 'Reading Feline Body Language & Stress Signals',
    reviewedDate: 'October 2026',
    summary:
      'From tail posture to ear angles, cats constantly share how safe, playful, or overwhelmed they feel.',
    image: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Look for the "question-mark tail" upright greeting—a warm sign of friendly trust.',
      'Respect swishing tails, flattened "airplane ears", and skin ripples by pausing petting.',
      'Offer choice: hold a relaxed finger near nose level and let your cat initiate cheek rubs.',
      'Provide high retreats and hiding boxes so cats can decompress undisturbed.',
    ],
    quickTips: [
      'Most cats love gentle scratches around the cheeks, chin, and base of the ears—and dislike belly rubs.',
      'Slow blinking across the room lowers tension with shy cats.',
    ],
    warning:
      'Sudden litter avoidance or uncharacteristic hiding often points to medical pain rather than "spite"—always rule out health causes with a vet.',
    references: [
      'International Cat Care Behaviour Resources',
      'University of Sussex Feline Communication Studies',
    ],
  },
  {
    id: 'positive-training',
    category: 'Training',
    title: 'Gentle Clicker Training & Scratching Redirection',
    reviewedDate: 'October 2026',
    summary:
      'Yes, cats love learning! Short, reward-based sessions build confidence and redirect scratching onto posts you actually like.',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Keep sessions brief (2–3 minutes) using tiny, high-value treats right before a meal.',
      'Place tall, sturdy sisal scratching posts beside sofas and sleeping spots.',
      'Click or say "yes" the instant your cat touches the target or scratches the post, then reward.',
      'Redirect unwanted jumping calmly onto an approved nearby perch.',
    ],
    quickTips: [
      'Cats stretch fully while scratching—choose posts at least 80 cm tall that never wobble.',
      'Offer both vertical posts and horizontal cardboard scratchers to match preferences.',
    ],
    warning:
      'Avoid spray bottles or shouting—punishment damages trust and increases anxiety without teaching what to do instead.',
    references: [
      'IAABC Feline Training Principles',
      'AAFP Environmental Needs Guidelines',
    ],
  },
  {
    id: 'kitten-first-weeks',
    category: 'Kitten care',
    title: 'Welcoming a Kitten: The First Calm Weeks',
    reviewedDate: 'October 2026',
    summary:
      'Starting in one cosy sanctuary room helps kittens build litter confidence, social trust, and safe play habits.',
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Set up a quiet base room with a shallow, unscented litter tray, warm bed, water, and kitten food.',
      'Schedule an early vet visit for vaccines, deworming, and spay/neuter planning.',
      'Use wand toys—never bare fingers—for wrestling play so kittens learn gentle manners.',
      'Gradually introduce new rooms, calm sounds, and gentle paw handling.',
    ],
    quickTips: [
      'Feed 3 to 4 small kitten-formulated meals daily to match rapid growth.',
      'Secure blind cords, loose threads, and tiny choking hazards before exploring.',
    ],
    warning:
      'Never give cow’s milk to kittens—most are lactose intolerant and need proper kitten formula or balanced kitten food.',
    references: ['AAFP Kitten Care Guide', 'Kitten Lady / Veterinary Paediatric Guidance'],
  },
  {
    id: 'senior-cat-comfort',
    category: 'Senior cats',
    title: 'Caring for Senior Cats (10+ Years)',
    reviewedDate: 'October 2026',
    summary:
      'Thoughtful home tweaks—warm beds, low-entry trays, and joint-friendly steps—make golden years deeply comfortable.',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Switch to low-sided litter trays so stiff hips never have to climb high walls.',
      'Place plush steps or ottoman ramps beside favourite beds and sunny windowsills.',
      'Book senior vet checkups every 6 months including blood pressure and kidney panels.',
      'Slightly warm wet meals to boost aroma if appetite dips.',
    ],
    quickTips: [
      'Night-lights in hallways help older cats whose night vision is fading.',
      'Gentle brushing replaces grooming hard-to-reach lower backs.',
    ],
    warning:
      'Increased thirst, weight loss despite good appetite, or hesitating before jumping are common treatable senior conditions—never dismiss them as "just old age".',
    references: ['AAFP Senior Care Guidelines', 'International Cat Care Senior Checklist'],
  },
  {
    id: 'home-safety-plants',
    category: 'Home safety',
    title: 'Cat-Proofing Your Home & Toxic Plant Checklist',
    reviewedDate: 'October 2026',
    summary:
      'A quick room-by-room sweep eliminates the most common household hazards before curious paws investigate.',
    image: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Audit all houseplants and bouquets—keep spider plants, calatheas, and cat grass instead.',
      'Store human medications, essential oil diffusers, and cleaning sprays inside latched cabinets.',
      'Fit sturdy mesh screens on upper-floor windows and balconies.',
      'Tuck away ribbon, hair ties, yarn, and dental floss immediately after use.',
    ],
    quickTips: [
      'Always check inside washing machines and dryers before closing the door.',
      'Keep your vet’s number and local 24-hour emergency clinic saved in your phone.',
    ],
    warning:
      'True lilies (Easter, Asiatic, Tiger, Daylilies) are severely toxic to cat kidneys—even grooming a speck of pollen or drinking vase water is an emergency.',
    references: ['ASPCA Animal Poison Control Plant Database', 'Pet Poison Helpline'],
  },
  {
    id: 'indoor-exercise-enrichment',
    category: 'Exercise',
    title: 'Indoor Play & Hunting-Cycle Enrichment',
    reviewedDate: 'October 2026',
    summary:
      'Mirroring a cat’s natural stalk-chase-catch-eat-groom-sleep rhythm turns restless midnight zoomies into calm satisfaction.',
    image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1000&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    steps: [
      'Schedule two 10–15 minute wand-toy play sessions daily, especially before evening dinner.',
      'Move the wand like real prey—darting behind cushions and pausing—then let your cat catch it.',
      'Rotate 3–4 small toys each week so familiar objects feel freshly exciting.',
      'Offer vertical cat shelves and a clear window perch facing birds or trees.',
    ],
    quickTips: [
      'Serve dinner right after evening play to cue a peaceful overnight sleep.',
      'Cardboard boxes with paper crinkles make endlessly popular DIY foraging stations.',
    ],
    warning:
      'If using a laser pointer, always end the game by landing the dot on a physical toy your cat can catch so they avoid frustration.',
    references: ['AAFP Indoor Cat Initiative', 'Ohio State Indoor Pet Initiative'],
  },
]

export const journalArticles: JournalArticle[] = [
  {
    id: 'art-slow-blink',
    title: 'The Quiet Architecture of Trust: Why Slow Blinking Works',
    subtitle:
      'How softening your gaze, respecting personal space, and listening to subtle ear angles builds an unshakeable bond.',
    collection: 'Behaviour & Bonding',
    author: 'Clara Whitfield',
    date: 'October 14, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1000&q=85',
    toc: [
      'The gaze that disarms',
      'Listening to the micro-signals',
      'Creating a ritual of consent',
    ],
    sections: [
      {
        heading: 'The gaze that disarms',
        body: 'In the feline world, a fixed, unblinking stare feels intrusive—even predatory. When a cat narrows its eyes into gentle crescents and slowly closes them while facing you, it is offering one of the clearest signals of relaxation in nature. Behavioural researchers have confirmed that cats are noticeably more likely to approach an unfamiliar person who offers slow blinks first.',
      },
      {
        heading: 'Listening to the micro-signals',
        body: 'Cats rarely escalate without whispering first. A subtle twitch at the tip of the tail, a slight pivot of the ears sideways, or a quick lip lick tells you the sensory bucket is nearly full. Honouring those tiny cues teaches your cat that you are a trustworthy reader—and ironically encourages them to stay on your lap far longer.',
      },
      {
        heading: 'Creating a ritual of consent',
        body: 'Next time your cat curls up beside you, try the three-second pause: offer a few gentle cheek strokes, pause your hand, and see whether they lean back in for more. That simple check-in transforms everyday affection into a warm two-way conversation.',
      },
    ],
  },
  {
    id: 'art-indoor-sanctuary',
    title: 'Designing a Calm, Cat-Friendly Apartment Without Losing Your Style',
    subtitle:
      'Thoughtful vertical highways, sunbeam perches, and discreet litter placement that look serene to human eyes too.',
    collection: 'Living With Cats',
    author: 'Hana Takahashi',
    date: 'September 29, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=1200&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1000&q=85',
    toc: ['Think vertically, not just square footage', 'The three-zone rule', 'Textures cats adore'],
    sections: [
      {
        heading: 'Think vertically, not just square footage',
        body: 'To a cat, a cosy one-bedroom apartment doubles in size the moment wall shelves, top-of-bookcase cushions, and window hammocks enter the picture. Elevated perches satisfy an innate desire to survey territory safely while leaving floor space uncluttered.',
      },
      {
        heading: 'The three-zone rule',
        body: 'Cats instinctively separate eating, drinking, and bathroom zones. Keep water stations in a quiet hallway or sunny living corner, food bowls in the kitchen, and open, airy litter trays in low-traffic spots with two clear exit routes.',
      },
      {
        heading: 'Textures cats adore',
        body: 'Swap synthetic plush towers for natural woven sisal, raw timber shelves topped with wool felt pads, and washable cotton throws. Your home feels cohesive and warm—while giving your cat plenty of approved places to knead, stretch, and nap.',
      },
    ],
  },
  {
    id: 'art-first-time-guide',
    title: 'Adopting Your First Cat: What Actually Matters in Week One',
    subtitle:
      'Skip the impulse gadgets and focus on the quiet essentials that help a newly adopted cat exhale and settle in.',
    collection: 'Adoption & Care',
    author: 'Dr. Priya Nair, BVSc',
    date: 'September 12, 2026',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1200&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=85',
    toc: ['Start small with a base camp', 'The 3-3-3 rhythm', 'When to book your first vet hello'],
    sections: [
      {
        heading: 'Start small with a base camp',
        body: 'Giving a shy new cat an entire house on day one can feel overwhelming. Begin with one serene room stocked with food, water, litter, a scratching post, and a cosy hideaway box. Sit nearby reading quietly so your cat learns your voice and scent at their own pace.',
      },
      {
        heading: 'The 3-3-3 rhythm',
        body: 'Many rescue cats follow an approximate rhythm: three days to decompress from the move, three weeks to learn household routines, and three months to feel fully rooted at home. Patience is the finest gift you can offer.',
      },
      {
        heading: 'When to book your first vet hello',
        body: 'Arrange a calm wellness visit within the first week or two to establish a health baseline, confirm microchip details, and review nutrition tailored to your cat’s age and coat.',
      },
    ],
  },
  {
    id: 'art-twilight-zoomies',
    title: 'Why Cats Come Alive at Dusk—and How to Sleep Through the Night',
    subtitle:
      'Understanding crepuscular rhythms so 3 a.m. hallway sprints become peaceful pre-bedtime rituals.',
    collection: 'Feline Science',
    author: 'Marcus Lindholm',
    date: 'August 27, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=85',
    fallbackImage: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=1000&q=85',
    toc: ['Built for twilight', 'Aligning the dinner clock', 'Gentle morning boundaries'],
    sections: [
      {
        heading: 'Built for twilight',
        body: 'Cats are crepuscular rather than strictly nocturnal—their eyesight and prey instincts evolved to peak at dawn and dusk. When an indoor cat naps all afternoon, all that stored spring-loaded energy bursts out right when humans turn off the lamps.',
      },
      {
        heading: 'Aligning the dinner clock',
        body: 'Ten minutes of energetic wand play followed immediately by your cat’s main evening meal mimics the wild hunt-eat-groom-sleep cycle. Most cats wash their paws and curl up right on schedule.',
      },
      {
        heading: 'Gentle morning boundaries',
        body: 'If your cat taps your nose at 5 a.m., an automatic timed feeder for breakfast breaks the link between waking you up and getting fed—preserving everyone’s beauty sleep.',
      },
    ],
  },
]

export const initialCommunityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Maya Lin',
    handle: '@mayalin',
    breedTag: 'Maine Coon',
    caption: 'Bramble discovered the new sunlit shelf and immediately claimed editorial oversight of the living room.',
    image: 'https://unsplash.com/photos/YqcVdYpjgLo/download?w=900',
    fallbackImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=85',
    likes: 42,
    createdAt: '2 hours ago',
    comments: [
      { id: 'c1', author: 'Theo', text: 'Those ear tufts are pure royalty!', time: '1h ago' },
    ],
  },
  {
    id: 'post-2',
    author: 'Oliver Bennett',
    handle: '@oliverb',
    breedTag: 'British Shorthair',
    caption: 'Earl Grey supervising Sunday morning pour-over coffee with maximum roundness.',
    image: 'https://unsplash.com/photos/y_DuRtp4MTo/download?w=900',
    fallbackImage: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85',
    likes: 68,
    createdAt: '5 hours ago',
    comments: [
      { id: 'c2', author: 'Aisha', text: 'Perfect name for a British Blue!', time: '3h ago' },
    ],
  },
  {
    id: 'post-3',
    author: 'Nadia Patel',
    handle: '@nadiap',
    breedTag: 'Ragdoll',
    caption: 'Mochi heard the treat jar open from two rooms away and teleported instantly.',
    image: 'https://unsplash.com/photos/RY4-3jJV_So/download?w=900',
    fallbackImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85',
    likes: 54,
    createdAt: 'Yesterday',
    comments: [],
  },
]
