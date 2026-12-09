export type CareGuide = {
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
  summary: string
  image: string
  reviewedDate: string
  steps: string[]
  quickTips: string[]
  warning: string
  references: string[]
}

export type JournalArticle = {
  id: string
  collection:
    | 'Understanding your cat'
    | 'Kitten diaries'
    | 'Cat behaviour explained'
    | 'Nutrition and wellness'
    | 'Indoor cat enrichment'
    | 'Adoption and responsible ownership'
  title: string
  subtitle: string
  author: string
  date: string
  readTime: string
  image: string
  toc: string[]
  sections: { heading: string; body: string }[]
}

export type CommunityComment = {
  id: string
  author: string
  text: string
  time: string
}

export type CommunityPost = {
  id: string
  author: string
  handle: string
  breedTag: string
  image: string
  caption: string
  createdAt: string
  likes: number
  liked: boolean
  comments: CommunityComment[]
}

export const careGuides: CareGuide[] = [
  {
    id: 'nutrition-hydration',
    category: 'Nutrition',
    title: 'Balanced Meals & Daily Hydration',
    summary: 'How to structure species-appropriate feeding routines and encourage healthy water intake.',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Choose a complete and balanced cat food formulated for your cat’s life stage (kitten, adult, or senior).',
      'Measure daily portions rather than free-feeding endlessly to maintain an ideal body condition.',
      'Incorporate wet food or a stainless-steel/ceramic water fountain placed away from the litter tray.',
      'Transition between foods gradually over 7–10 days to avoid stomach upset.',
    ],
    quickTips: [
      'Wide, shallow ceramic bowls help prevent whisker fatigue.',
      'Place water stations in quiet spots separate from food bowls.',
    ],
    warning: 'Never feed onions, garlic, grapes, raisins, chocolate, xylitol, or cooked bones. Sudden appetite loss lasting over 24 hours warrants veterinary advice.',
    references: ['International Cat Care — Feeding Guides', 'WSAVA Global Nutrition Guidelines'],
  },
  {
    id: 'grooming-rituals',
    category: 'Grooming',
    title: 'Brushing, Nails & Dental Care',
    summary: 'Turn coat care and nail trims into calm, predictable bonding sessions.',
    image: 'https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Brush in the direction of hair growth for 3–5 minutes using a slicker brush or steel comb suited to coat length.',
      'Reward calm behaviour with treats so grooming builds positive associations.',
      'Trim only the clear sharp tip of each claw every 2–3 weeks, avoiding the pink quick.',
      'Introduce cat-safe enzymatic toothpaste slowly on a finger brush for dental wellness.',
    ],
    quickTips: [
      'Groom right after a play session or meal when your cat is naturally sleepy.',
      'Longhaired breeds benefit from checking behind ears and armpits for early knots.',
    ],
    warning: 'Never use scissors to cut tight mats close to the skin—cat skin is thin and easily nicked. Ask a vet or professional groomer for help.',
    references: ['AAFP Feline Grooming & Handling Resources'],
  },
  {
    id: 'preventive-health',
    category: 'Health',
    title: 'Preventive Care & Early Warning Signs',
    summary: 'Cats hide discomfort instinctively. Learn what routine checkups and subtle red flags look like.',
    image: 'https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Schedule annual wellness exams (or twice yearly for senior cats over 10).',
      'Keep core vaccinations, microchip details, and parasite prevention current with your veterinarian.',
      'Monitor daily litter box output, appetite, water intake, and grooming habits.',
      'Keep a calm carrier out in the living room so vet travel feels less stressful.',
    ],
    quickTips: [
      'Weigh your cat monthly at home to spot gradual weight changes early.',
      'Photograph unusual skin spots or posture changes to show your vet.',
    ],
    warning: 'Straining in the litter box with little or no urine, open-mouth panting, sudden collapse, or repeated vomiting are urgent veterinary emergencies.',
    references: ['AAFP / AAHA Feline Life Stage Guidelines'],
  },
  {
    id: 'behaviour-body-language',
    category: 'Behaviour',
    title: 'Understanding Scratching, Hiding & Vocalising',
    summary: 'Decode everyday feline behaviours as communication rather than "misbehaviour."',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900',
    reviewedDate: 'October 2026',
    steps: [
      'Place tall, sturdy sisal scratching posts near sleeping spots and entryways—not hidden in corners.',
      'Respect hiding spots as decompression zones; never drag a nervous cat out.',
      'Redirect play-biting immediately onto a long wand toy or kicker plush, never bare hands.',
      'Rule out pain or medical stress with a vet whenever behaviour shifts suddenly.',
    ],
    quickTips: [
      'A tail held high with a gentle question-mark curve signals a friendly greeting.',
      'Flattened ears and a rapidly lashing tail mean your cat needs space.',
    ],
    warning: 'Punishment or water sprays increase fear and can worsen scratching or litter avoidance.',
    references: ['International Cat Care — Feline Behaviour'],
  },
  {
    id: 'training-routines',
    category: 'Training',
    title: 'Litter Setup, Socialisation & Clicker Basics',
    summary: 'Set up your home for effortless litter habits and positive-reinforcement learning.',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900',
    reviewedDate: 'October 2026',
    steps: [
      'Follow the golden litter rule: one box per cat, plus one extra, in quiet accessible locations.',
      'Scoop daily and refresh unscented clumping litter regularly.',
      'Use short 3-minute clicker sessions with tiny high-value treats to teach carrier entry or "sit."',
      'Introduce new visitors or pets gradually using scent swapping before face-to-face meetings.',
    ],
    quickTips: [
      'Most cats prefer large, uncovered boxes at least 1.5× their body length.',
      'End every training session on a quick win.',
    ],
    warning: 'Sudden litter box avoidance should always be checked by a vet to rule out urinary tract discomfort.',
    references: ['AAFP House-Soiling Guidelines'],
  },
  {
    id: 'kitten-first-weeks',
    category: 'Kitten care',
    title: 'The First Weeks With a New Kitten',
    summary: 'Create a safe basecamp, build confidence, and support healthy early development.',
    image: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Start your kitten in one quiet, kitten-proofed room with bed, water, food, and low-sided litter tray.',
      'Book an initial veterinary checkup within the first week for vaccinations and deworming schedules.',
      'Offer frequent small meals of kitten-formulated food to support rapid growth.',
      'Handle paws, ears, and carrier gently every day so adult care feels effortless.',
    ],
    quickTips: [
      'Tuck away electrical cords, blind drawstrings, and small hair ties.',
      'Two kittens often entertain each other and learn gentle bite inhibition.',
    ],
    warning: 'Young kittens can become chilled or dehydrated quickly; consult a vet promptly if a kitten seems lethargic or refuses food.',
    references: ['International Cat Care — Kitten Care'],
  },
  {
    id: 'senior-comfort',
    category: 'Senior cats',
    title: 'Comfort & Mobility for Senior Cats',
    summary: 'Thoughtful home adjustments that keep older cats confident, warm, and engaged.',
    image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Add low-entry litter boxes so stiff joints do not have to climb high rims.',
      'Place padded steps or ramps beside favourite beds and sunny window ledges.',
      'Keep food, water, and warm orthopaedic beds on the main floor.',
      'Schedule bi-annual senior vet visits to monitor kidneys, thyroid, teeth, and blood pressure.',
    ],
    quickTips: [
      'Night-lights help older cats with dimming vision navigate hallways.',
      'Gentle daily brushing helps seniors who can no longer twist to reach their lower back.',
    ],
    warning: 'Hesitating before jumping is often a sign of treatable arthritis rather than "just slowing down"—talk to your veterinarian.',
    references: ['AAFP Senior Care Guidelines'],
  },
  {
    id: 'home-safety',
    category: 'Home safety',
    title: 'Toxic Plants & Everyday Household Hazards',
    summary: 'An essential room-by-room safety checklist for indoor cat homes.',
    image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Remove true lilies (Lilium and Hemerocallis species) completely—even pollen or vase water is hazardous.',
      'Store human medications, essential oils, cleaning sprays, and string/yarn in latched cupboards.',
      'Secure tilt-and-turn windows and balconies with pet-safe mesh screens.',
      'Choose cat-safe houseplants such as spider plants, parlour palms, or cat grass.',
    ],
    quickTips: [
      'Check bouquet labels before bringing cut flowers indoors.',
      'Keep laundry machine doors closed and always check inside before running a cycle.',
    ],
    warning: 'If you suspect your cat chewed a toxic plant or swallowed string or medication, contact a veterinarian or animal poison helpline immediately.',
    references: ['ASPCA Toxic and Non-Toxic Plants List'],
  },
  {
    id: 'indoor-exercise',
    category: 'Exercise',
    title: 'Play, Climbing & Indoor Enrichment',
    summary: 'Channel natural hunting instincts into joyful daily movement.',
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=900',
    reviewedDate: 'November 2026',
    steps: [
      'Run two 10–15 minute wand-toy sessions daily following the hunt–catch–eat–sleep cycle.',
      'Rotate toys weekly so familiar favourites feel new again.',
      'Use puzzle feeders or snuffle mats for a portion of dry kibble.',
      'Create vertical pathways with wall shelves, sturdy cat trees, and window hammocks.',
    ],
    quickTips: [
      'Move wand toys like prey—darting behind corners and pausing—rather than waving them in mid-air.',
      'Always let your cat catch the toy at the end of a laser session by tossing a plush mouse.',
    ],
    warning: 'Put away wand toys with strings or feathers after supervised play so they cannot be chewed and swallowed.',
    references: ['AAFP Environmental Needs Guidelines'],
  },
]

export const journalArticles: JournalArticle[] = [
  {
    id: 'art-of-slow-blink',
    collection: 'Cat behaviour explained',
    title: 'The Quiet Grammar of the Slow Blink',
    subtitle: 'Why softened eyes, relaxed ears, and unhurried pauses are the surest way to earn a cat’s trust.',
    author: 'Clara Bennett',
    date: 'December 2, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1100',
    toc: ['Why cats watch our eyes', 'How to offer a slow blink', 'Reading the full body'],
    sections: [
      {
        heading: 'Why cats watch our eyes',
        body: 'In feline social language, an unbroken stare can feel confrontational. By contrast, narrowing the eyes and gently closing them signals that you feel safe and mean no harm.',
      },
      {
        heading: 'How to offer a slow blink',
        body: 'Sit comfortably at a relaxed distance, wait until your cat glances your way, soften your gaze, and close your eyes for a slow count of two before opening them again. Many cats answer with a blink of their own.',
      },
      {
        heading: 'Reading the full body',
        body: 'Pair eye cues with posture: loose whiskers, forward-facing ears, and a gently tucked tail confirm your cat is relaxed and open to quiet company.',
      },
    ],
  },
  {
    id: 'designing-vertical-apartment',
    collection: 'Indoor cat enrichment',
    title: 'Designing a Calm, Vertical Apartment for Indoor Cats',
    subtitle: 'How wall shelves, sunlit window perches, and clever hiding nooks double your cat’s world without cluttering yours.',
    author: 'Nikhil Rao',
    date: 'November 24, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1100',
    toc: ['Think in layers, not square metres', 'The window-theatre rule', 'Blending cat furniture with warm interiors'],
    sections: [
      {
        heading: 'Think in layers, not square metres',
        body: 'Cats experience a room in three dimensions. A single sturdy bookshelf cleared on the top tier or two staggered wall ledges instantly creates a highway above foot traffic.',
      },
      {
        heading: 'The window-theatre rule',
        body: 'A cushioned perch beside a safe, screened window provides hours of low-stress mental stimulation—birds, drifting leaves, and afternoon sunbeams.',
      },
      {
        heading: 'Blending cat furniture with warm interiors',
        body: 'Natural sisal rope, bentwood trees, and washable linen cushions age gracefully and invite your cat to scratch where they are supposed to.',
      },
    ],
  },
  {
    id: 'sleep-positions-decoded',
    collection: 'Understanding your cat',
    title: 'Loaf, Croissant, or Belly-Up: What Cat Sleep Poses Tell Us',
    subtitle: 'A light-hearted field guide to feline nap architecture and room temperature comfort.',
    author: 'Maya Lin',
    date: 'November 15, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=1100',
    toc: ['The tucked loaf', 'The curled croissant', 'The sprawled sunbeam'],
    sections: [
      {
        heading: 'The tucked loaf',
        body: 'Paws folded neatly underneath means your cat is relaxed and conserving warmth while staying ready to spring up if a treat bag rustles.',
      },
      {
        heading: 'The curled croissant',
        body: 'Tail wrapped around the nose is classic heat conservation—often a gentle hint that the room is a touch cool or draughty.',
      },
      {
        heading: 'The sprawled sunbeam',
        body: 'Sleeping belly-up shows deep trust in the surrounding environment—though remember, an exposed belly is usually a compliment, not always an invitation for a belly rub.',
      },
    ],
  },
  {
    id: 'responsible-adoption-checklist',
    collection: 'Adoption and responsible ownership',
    title: 'Before You Bring a Cat Home: The Honest 10-Minute Checklist',
    subtitle: 'From rescue shelters to ethical breeders, how to prepare your schedule, budget, and home for a 15-year friendship.',
    author: 'Whisker Editorial',
    date: 'November 4, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=1100',
    toc: ['Match energy, not just aesthetics', 'Budgeting for preventive vet care', 'Setting up a calm arrival room'],
    sections: [
      {
        heading: 'Match energy, not just aesthetics',
        body: 'A striking coat catches the eye, but daily energy and grooming needs shape everyday happiness. Consider how much time you truly have for play and brushing.',
      },
      {
        heading: 'Budgeting for preventive vet care',
        body: 'Beyond food and litter, plan ahead for annual checkups, vaccinations, dental hygiene, and an emergency veterinary buffer.',
      },
      {
        heading: 'Setting up a calm arrival room',
        body: 'Give your new companion a quiet starter room for the first few days so they can explore the rest of your home at their own confident pace.',
      },
    ],
  },
]

export const initialCommunityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Hannah & Miso',
    handle: '@miso_the_ragdoll',
    breedTag: 'Ragdoll',
    image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=900',
    caption: 'Sunday morning sunbeam inspection officially approved by Miso.',
    createdAt: '2 hours ago',
    likes: 42,
    liked: false,
    comments: [
      { id: 'c1', author: 'Aarav', text: 'Those blue eyes are unreal!', time: '1h ago' },
    ],
  },
  {
    id: 'post-2',
    author: 'Leo & Juniper',
    handle: '@juniper_coon',
    breedTag: 'Maine Coon',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900',
    caption: 'Bought a giant cat tree; Juniper still prefers the linen chair by the window.',
    createdAt: 'Yesterday',
    likes: 68,
    liked: false,
    comments: [
      { id: 'c2', author: 'Elena', text: 'Classic Maine Coon energy.', time: '18h ago' },
    ],
  },
  {
    id: 'post-3',
    author: 'Priya & Pippin',
    handle: '@pippin_paws',
    breedTag: 'British Shorthair',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=900',
    caption: 'Supervised my entire afternoon reading session from exactly 30 cm away.',
    createdAt: '3 days ago',
    likes: 51,
    liked: false,
    comments: [],
  },
]
