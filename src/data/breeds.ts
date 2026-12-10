export interface BreedTraits {
  affection: number // 1-5
  playfulness: number // 1-5
  vocality: number // 1-5
  shedding: number // 1-5
  kidFriendly: number // 1-5
}

export interface Breed {
  id: string
  name: string
  origin: string
  tagline: string
  image: string
  fallbackImage: string
  photoCredit: string
  size: 'Small' | 'Medium' | 'Large'
  coat: 'Hairless' | 'Short' | 'Medium' | 'Long'
  grooming: 'Low' | 'Moderate' | 'High'
  activity: 'Low' | 'Moderate' | 'High'
  lifespan: string
  weightRange: string
  temperament: string[]
  traits: BreedTraits
  apartmentFriendly: boolean
  familyFriendly: boolean
  summary: string
  history: string
  appearance: string
  personality: string
  groomingNotes: string
  exerciseNotes: string
  dietNotes: string
  compatibility: string
  livingEnvironment: string
  healthNotes: string
  fact: string
  faqs: { q: string; a: string }[]
  similarIds: string[]
}

export const breeds: Breed[] = [
  {
    id: 'maine-coon',
    name: 'Maine Coon',
    origin: 'United States',
    tagline: 'The gentle, tufted giant of the feline world',
    image: 'https://unsplash.com/photos/YqcVdYpjgLo/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/CjOS7xAM8tM/download?w=1000',
    photoCredit: 'Mikhail Volkov � Unsplash',
    size: 'Large',
    coat: 'Long',
    grooming: 'Moderate',
    activity: 'Moderate',
    lifespan: '12–15 years',
    weightRange: '5–9 kg (11–20 lb)',
    temperament: ['Gentle', 'Sociable', 'Intelligent', 'Playful'],
    traits: { affection: 5, playfulness: 4, vocality: 3, shedding: 4, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Known for lynx-tipped ears, plumed tails, and musical trills, Maine Coons combine impressive size with an easygoing, companionable nature.',
    history:
      'Developed naturally along the rugged coast of Maine, this hardy breed thrived as a beloved farm and ship mouser before becoming one of the first show cats in North America.',
    appearance:
      'Rectangular muscular body, shaggy water-resistant coat, full neck ruff, tufted paws made for snow, and large expressive eyes.',
    personality:
      'Often called "dog-like" for greeting family members at the door and following routines room to room—affectionate without being overly clingy.',
    groomingNotes:
      'Comb two to three times a week with a wide-tooth steel comb to prevent mats behind the ears, chest ruff, and hindquarters.',
    exerciseNotes:
      'Sturdy multi-level cat trees, puzzle feeders, and interactive wand toys satisfy their curiosity and agile jumping.',
    dietNotes:
      'High-protein meals tailored to large frames support healthy joints and steady growth—Maine Coons mature slowly until age 3 to 4.',
    compatibility:
      'Wonderful with respectful children, other cats, and cat-savvy dogs when introduced calmly.',
    livingEnvironment:
      'Adapts well to spacious apartments or houses as long as climbing perches and scratching posts are scaled for a large cat.',
    healthNotes:
      'Routine veterinary checkups should monitor heart health (hypertrophic cardiomyopathy screening), hips, and dental care.',
    fact: 'Maine Coons rarely meow loudly—instead they chirp, trill, and warble to converse with their humans.',
    faqs: [
      {
        q: 'Do Maine Coons like water?',
        a: 'Many are fascinated by running taps and water fountains thanks to their dense, water-resistant coat.',
      },
      {
        q: 'How long do they take to reach full size?',
        a: 'Unlike most cats, Maine Coons continue filling out until three or four years of age.',
      },
    ],
    similarIds: ['ragdoll', 'norwegian-forest', 'siberian'],
  },
  {
    id: 'british-shorthair',
    name: 'British Shorthair',
    origin: 'United Kingdom',
    tagline: 'Plush coat, round cheeks, unhurried charm',
    image: 'https://unsplash.com/photos/y_DuRtp4MTo/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/AByqmbVJ1NI/download?w=1000',
    photoCredit: 'Luk� Parnican � Unsplash',
    size: 'Large',
    coat: 'Short',
    grooming: 'Low',
    activity: 'Low',
    lifespan: '12–17 years',
    weightRange: '4–8 kg (9–18 lb)',
    temperament: ['Calm', 'Loyal', 'Independent', 'Dignified'],
    traits: { affection: 4, playfulness: 2, vocality: 2, shedding: 3, kidFriendly: 4 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'With a dense teddy-bear coat and copper eyes, the British Shorthair brings steady, quiet affection to busy and peaceful homes alike.',
    history:
      'Descended from cats brought to Britain during Roman times, the breed was refined in Victorian London and inspired the iconic Cheshire Cat.',
    appearance:
      'Broad chest, rounded head, full jowls, short plush double coat famously seen in British Blue as well as tabby, lilac, cream, and silver.',
    personality:
      'Devoted yet self-possessed. Prefers sitting beside you on the sofa rather than being carried around.',
    groomingNotes:
      'Weekly brushing keeps the crisp, dense coat tidy; step up to twice weekly during spring and autumn shedding seasons.',
    exerciseNotes:
      'Encourage daily 10-minute chase games to maintain a healthy waistline, as this breed enjoys lounging.',
    dietNotes:
      'Measured portions of balanced high-protein food help prevent gradual weight gain in adult indoor cats.',
    compatibility:
      'Patient and unbothered, making them dependable companions for calm households, older children, and other mellow pets.',
    livingEnvironment:
      'An ideal apartment cat that handles quiet workday hours gracefully.',
    healthNotes:
      'Watch weight closely and keep up with annual heart and kidney wellness screenings with your vet.',
    fact: 'Their thick, springy coat feels like plush velvet and does not mat easily.',
    faqs: [
      {
        q: 'Are British Shorthairs lap cats?',
        a: 'Most prefer leaning warmly beside you rather than sitting directly on your lap, though every cat has its own quirks.',
      },
      {
        q: 'Do they come only in blue-grey?',
        a: 'No—British Shorthairs come in dozens of colours and patterns, including golden shaded, silver tabby, and cream.',
      },
    ],
    similarIds: ['scottish-fold', 'russian-blue', 'ragdoll'],
  },
  {
    id: 'siamese',
    name: 'Siamese',
    origin: 'Thailand',
    tagline: 'Sapphire eyes, sleek lines, endless conversation',
    image: 'https://unsplash.com/photos/KGiQFgF7dkc/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/V0OjnlrR9qM/download?w=1000',
    photoCredit: 'Alex Meier � Unsplash',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'High',
    lifespan: '14–20 years',
    weightRange: '3.5–5.5 kg (8–12 lb)',
    temperament: ['Vocal', 'Affectionate', 'Clever', 'Social'],
    traits: { affection: 5, playfulness: 5, vocality: 5, shedding: 2, kidFriendly: 4 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Deeply bonded to their people, Siamese cats are expressive, curious, and always ready to narrate the day’s events.',
    history:
      'Treasured for centuries in ancient Siam (modern Thailand) as temple and royal companions, they were first exhibited in London in 1871.',
    appearance:
      'Slender, athletic build with striking blue almond eyes and temperature-sensitive colour points on the face, ears, paws, and tail.',
    personality:
      'Intensely social and quick-witted. Siamese cats thrive on interaction, puzzle toys, and warm snuggles under blankets.',
    groomingNotes:
      'Minimal shedding—a quick weekly rub with a soft brush or chamois keeps the glossy coat sleek.',
    exerciseNotes:
      'High mental and physical drive; teach clicker tricks, fetch, or rotate climbing and foraging activities.',
    dietNotes:
      'Lean, moisture-rich diets fuel their agile metabolism; dental chews or brushing help protect gum health.',
    compatibility:
      'Flourishes with attentive humans or a second feline friend if the home is empty during workdays.',
    livingEnvironment:
      'Great for apartments with warm sunny spots and vertical perches—just be ready for lively vocal chats.',
    healthNotes:
      'Regular veterinary checks should keep an eye on dental hygiene, respiratory sensitivity, and eye health.',
    fact: 'Siamese kittens are born almost pure white—their darker points develop where the body is slightly cooler.',
    faqs: [
      {
        q: 'Are Siamese cats really loud?',
        a: 'They are famously communicative and enjoy back-and-forth chatter with their favourite people.',
      },
      {
        q: 'Do they dislike being left alone?',
        a: 'Yes—if you work long hours away, consider adopting a bonded pair for company.',
      },
    ],
    similarIds: ['oriental-shorthair', 'burmese', 'abyssinian'],
  },
  {
    id: 'ragdoll',
    name: 'Ragdoll',
    origin: 'United States',
    tagline: 'Silky clouds with serene blue eyes',
    image: 'https://unsplash.com/photos/RY4-3jJV_So/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/XYP0EYF_PGs/download?w=1000',
    photoCredit: 'runningchild � Unsplash',
    size: 'Large',
    coat: 'Long',
    grooming: 'Moderate',
    activity: 'Low',
    lifespan: '12–17 years',
    weightRange: '4.5–9 kg (10–20 lb)',
    temperament: ['Docile', 'Affectionate', 'Gentle', 'Relaxed'],
    traits: { affection: 5, playfulness: 3, vocality: 2, shedding: 4, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Named for their habit of melting calmly into trusted arms, Ragdolls are sweet-natured indoor companions with rabbit-soft coats.',
    history:
      'Bred in California during the 1960s by Ann Baker, Ragdolls quickly earned a worldwide following for their sweet disposition and dazzling blue eyes.',
    appearance:
      'Large frame, plush semi-long coat with minimal undercoat, vivid blue eyes, and soft colourpoint, mitted, or bicolour markings.',
    personality:
      'Warm, trusting, and people-oriented. They greet visitors gracefully and love staying near their family.',
    groomingNotes:
      'Because they lack a dense undercoat, Ragdolls mat less than Persians—brushing twice weekly keeps fur silky.',
    exerciseNotes:
      'Gentle wand play, soft plush mice, and low-to-medium window perches suit their floor-loving tendencies.',
    dietNotes:
      'Quality protein and measured portions support their substantial frame without stressing joints.',
    compatibility:
      'One of the gentlest breeds for families with children who know how to handle cats kindly.',
    livingEnvironment:
      'Strictly indoor living is strongly recommended because their trusting temperament leaves them vulnerable outdoors.',
    healthNotes:
      'Ask breeders or vets about HCM screening and urinary tract hydration through wet food and fountains.',
    fact: 'Ragdolls are slow-maturing too—their full coat colour and plush ruff arrive around age two to three.',
    faqs: [
      {
        q: 'Do Ragdolls shed a lot?',
        a: 'They shed moderately, especially in spring, but regular combing greatly reduces loose fur on furniture.',
      },
      {
        q: 'Should Ragdolls stay indoors?',
        a: 'Yes—their calm, trusting nature makes indoor life (or a safe catio) much safer for them.',
      },
    ],
    similarIds: ['birman', 'maine-coon', 'persian'],
  },
  {
    id: 'bengal',
    name: 'Bengal',
    origin: 'United States',
    tagline: 'Wild leopard rosettes, bright athletic spirit',
    image: 'https://unsplash.com/photos/7B54M0LXNrE/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/MLqAQhWQhFU/download?w=1000',
    photoCredit: 'Joey Yu � Unsplash',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'High',
    lifespan: '12–16 years',
    weightRange: '4–7 kg (8–15 lb)',
    temperament: ['Energetic', 'Curious', 'Athletic', 'Confident'],
    traits: { affection: 4, playfulness: 5, vocality: 4, shedding: 2, kidFriendly: 4 },
    apartmentFriendly: false,
    familyFriendly: true,
    summary:
      'Shimmering with marbled or rosetted coats, Bengals bring boundless curiosity, climbing prowess, and playful intelligence into active homes.',
    history:
      'Originated in the late 20th century by crossing domestic cats with the Asian leopard cat, then selectively bred over many generations for domestic temperament.',
    appearance:
      'Sleek, muscular torso, striking leopard-like rosettes or swirling marble patterns, and a pelt-like coat that can carry a metallic "glitter" sheen.',
    personality:
      'Inventive problem-solvers who open drawers, explore high shelves, and thrive on interactive training and play.',
    groomingNotes:
      'Very low maintenance—their fine, glossy coat needs only an occasional soft brush.',
    exerciseNotes:
      'Essential daily enrichment: tall vertical shelves, cat exercise wheels, harness walks, and rotating puzzle feeders.',
    dietNotes:
      'High-animal-protein diets match their lean muscle mass and energetic lifestyle.',
    compatibility:
      'Best with active households ready for daily play; can overwhelm very timid older cats.',
    livingEnvironment:
      'Thrives in homes with vertical climbing highways, secure balconies/catios, and plenty of interactive stimulation.',
    healthNotes:
      'Schedule routine vet exams with attention to heart health (HCM) and eye wellness.',
    fact: 'Many Bengals love dipping paws in water bowls—and some happily join their owners near the shower.',
    faqs: [
      {
        q: 'Are Bengals good for first-time cat owners?',
        a: 'They can be wonderful if you genuinely enjoy high-energy play, training, and cat-proofing shelves.',
      },
      {
        q: 'What is Bengal glitter?',
        a: 'A translucent hair shaft trait that makes certain Bengal coats shimmer softly in sunlight.',
      },
    ],
    similarIds: ['abyssinian', 'siamese', 'oriental-shorthair'],
  },
  {
    id: 'persian',
    name: 'Persian',
    origin: 'Iran (Historical Persia)',
    tagline: 'Velvet poise and timeless storybook elegance',
    image: 'https://unsplash.com/photos/OdTuEXaEDr0/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/YCFuuw08-uA/download?w=1000',
    photoCredit: 'Alex Chambers � Unsplash',
    size: 'Medium',
    coat: 'Long',
    grooming: 'High',
    activity: 'Low',
    lifespan: '12–17 years',
    weightRange: '3.5–5.5 kg (7–12 lb)',
    temperament: ['Serene', 'Sweet', 'Quiet', 'Affectionate'],
    traits: { affection: 4, playfulness: 2, vocality: 1, shedding: 5, kidFriendly: 3 },
    apartmentFriendly: true,
    familyFriendly: false,
    summary:
      'Calm, plush, and devoted to sunlit cushions, Persians reward dedicated daily grooming with soft voices and serene companionship.',
    history:
      'Long-haired cats from Persia and Mesopotamia charmed European travellers as early as the 1600s and became icons of the earliest modern cat shows.',
    appearance:
      'Flowing double coat, round expressive eyes, small rounded ears, and either a classic doll-face or flatter peke-face profile.',
    personality:
      'Gentle and predictable. Persians prefer quiet routines over loud surprises and adore peaceful lap sessions.',
    groomingNotes:
      'Daily combing down to the skin and gentle eye-corner wiping with a warm damp cloth are essential to prevent tangles and tear staining.',
    exerciseNotes:
      'Short, ground-level play with feathered wands and soft plush balls suits their relaxed tempo.',
    dietNotes:
      'Shallow wide ceramic dishes make eating easier for flat-faced cats; hairball-supporting fibre can help.',
    compatibility:
      'Happiest in tranquil homes with adults or gentle, calm children.',
    livingEnvironment:
      'Exclusively indoor—long fur picks up debris quickly and flat-faced cats are sensitive to heat and humidity.',
    healthNotes:
      'Partner with a vet on polycystic kidney disease (PKD) awareness, breathing comfort, tear ducts, and dental health.',
    fact: 'Persians have graced fine art, royal courts, and cinema for more than a century.',
    faqs: [
      {
        q: 'How much grooming does a Persian really need?',
        a: 'Plan for 10 minutes of gentle combing every day, plus occasional warm baths.',
      },
      {
        q: 'Are Persians vocal?',
        a: 'Not usually—they communicate with soft chirps and expressive glances.',
      },
    ],
    similarIds: ['ragdoll', 'birman', 'scottish-fold'],
  },
  {
    id: 'sphynx',
    name: 'Sphynx',
    origin: 'Canada',
    tagline: 'Suede-warm skin, big ears, huge heart',
    image: 'https://unsplash.com/photos/6IUDA0mxEYU/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/6OBbm-e8tvw/download?w=1000',
    photoCredit: 'Dan Wayman � Unsplash',
    size: 'Medium',
    coat: 'Hairless',
    grooming: 'High',
    activity: 'High',
    lifespan: '12–15 years',
    weightRange: '3.5–5.5 kg (8–12 lb)',
    temperament: ['Extroverted', 'Cuddly', 'Mischievous', 'Warm'],
    traits: { affection: 5, playfulness: 5, vocality: 4, shedding: 1, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Like a living hot-water bottle wrapped in peach fuzz, the Sphynx is theatrical, endlessly affectionate, and happiest tucked under your jumper.',
    history:
      'Began in Toronto in 1966 with a naturally occurring hairless kitten named Prune, carefully outcrossed to build genetic vigour.',
    appearance:
      'Fine downy suede texture, wrinkled brow, prominent cheekbones, large bat-like ears, and lemon-shaped eyes.',
    personality:
      'Acrobatic, sociable, and devoted. Sphynx cats greet every guest and seek out warm laptops, sunbeams, and shoulders.',
    groomingNotes:
      'Without fur to absorb natural skin oils, Sphynx cats need a gentle weekly warm bath and regular ear and nail-bed cleaning.',
    exerciseNotes:
      'Loves lively interactive play, climbing warm cat trees, and burrowing into soft blankets.',
    dietNotes:
      'Fast metabolism to stay warm means slightly higher-calorie, nutrient-dense meals spread across the day.',
    compatibility:
      'Adored by affectionate families, singles, and other friendly pets who welcome a cuddle buddy.',
    livingEnvironment:
      'Strictly indoor with cosy blankets, heated beds in winter, and sun protection near bright windows.',
    healthNotes:
      'Regular vet care should include heart health checks (HCM) and monitoring skin hygiene.',
    fact: 'Sphynx cats are not truly hypoallergenic—allergies are usually triggered by a protein in cat saliva and skin dander.',
    faqs: [
      {
        q: 'Do Sphynx cats get cold easily?',
        a: 'Yes—provide cosy blankets, warm rooms, and breathable soft sweaters in chilly weather.',
      },
      {
        q: 'Why do they need baths if they have no fur?',
        a: 'Natural body oils stay on the skin rather than spreading along fur, so gentle baths keep them fresh.',
      },
    ],
    similarIds: ['devon-rex', 'oriental-shorthair', 'siamese'],
  },
  {
    id: 'scottish-fold',
    name: 'Scottish Fold',
    origin: 'Scotland',
    tagline: 'Owl-like charm with a gentle, sweet soul',
    image: 'https://unsplash.com/photos/13WO7iX78QA/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/TNyzM4lr-Vw/download?w=1000',
    photoCredit: 'Terra Raponi � Unsplash',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'Low',
    lifespan: '11–15 years',
    weightRange: '3–6 kg (6–13 lb)',
    temperament: ['Sweet', 'Quiet', 'Adaptable', 'Affectionate'],
    traits: { affection: 5, playfulness: 3, vocality: 2, shedding: 3, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Recognised by soft folded ears and wide, expressive eyes, Scottish Folds are calm, affectionate companions that bond deeply with their homes.',
    history:
      'All Scottish Folds trace back to Susie, a white barn cat with folded ears discovered in Perthshire, Scotland in 1961.',
    appearance:
      'Rounded head, large round eyes, plush short or long coat, and signature forward-folding ears (some littermates have straight ears).',
    personality:
      'Quietly devoted, playful in soft bursts, and famously prone to relaxing upright in the quirky "Buddha sit".',
    groomingNotes:
      'Brush weekly for shorthairs (twice weekly for Highland Fold longhairs) and check folded ears gently for wax buildup.',
    exerciseNotes:
      'Low-impact play, soft wand chasing, and easy-to-reach perches keep joints comfortable.',
    dietNotes:
      'Balanced nutrition and slim body condition are especially important to protect joint comfort.',
    compatibility:
      'Sweet with gentle families and calm pets.',
    livingEnvironment:
      'Well-suited to peaceful apartments with soft bedding and ramps or low steps to favourite windows.',
    healthNotes:
      'Important: the gene causing folded ears affects cartilage (osteochondrodysplasia). Ethical care requires regular vet joint monitoring and avoiding fold-to-fold breeding.',
    fact: 'Scottish Fold kittens are all born with straight ears—the fold begins appearing around three to four weeks old.',
    faqs: [
      {
        q: 'Why do Scottish Folds sit like little humans?',
        a: 'The "Buddha pose" can simply be a quirk, though vets advise monitoring stiff posture as it can sometimes relate to joint comfort.',
      },
      {
        q: 'Are straight-eared Scottish cats healthier?',
        a: 'Scottish Straights carry the same sweet temperament without the folded-cartilage gene.',
      },
    ],
    similarIds: ['british-shorthair', 'persian', 'ragdoll'],
  },
  {
    id: 'abyssinian',
    name: 'Abyssinian',
    origin: 'Indian Ocean / Southeast Asia',
    tagline: 'Sunlit ticked coat and tireless curiosity',
    image: 'https://unsplash.com/photos/KgpAwKEBBBI/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/XJIdBmXcrrw/download?w=1000',
    photoCredit: 'Galina Bogdanova � Unsplash',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'High',
    lifespan: '12–16 years',
    weightRange: '3.5–5.5 kg (7–12 lb)',
    temperament: ['Curious', 'Active', 'Intelligent', 'Loyal'],
    traits: { affection: 4, playfulness: 5, vocality: 3, shedding: 2, kidFriendly: 4 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Lit like miniature cougars with warm ticked coats, Abyssinians are joyful climbers who treat every bookshelf as an adventure.',
    history:
      'One of the oldest recognised show breeds; genetic studies trace their roots to coastal Southeast Asia and the Indian Ocean trade routes.',
    appearance:
      'Lithe, graceful frame, cupped alert ears, almond green or gold eyes, and agouti-ticked fur banded in ruddy, cinnamon, blue, or fawn tones.',
    personality:
      'Always involved in whatever you are doing—not typically a motionless lap cat, but endlessly affectionate and interactive.',
    groomingNotes:
      'Easy weekly brushing keeps their silky short coat glowing.',
    exerciseNotes:
      'Provide tall cat trees, window hammocks, puzzle boxes, and daily chase sessions.',
    dietNotes:
      'Protein-rich meals support their lean athletic frame; routine tooth brushing helps prevent gingivitis.',
    compatibility:
      'Thrives with lively families and another playful cat companion.',
    livingEnvironment:
      'Great in apartments if vertical space is celebrated with secure shelves and climbing towers.',
    healthNotes:
      'Keep up with annual veterinary dental checks, eye screenings, and kidney wellness panels.',
    fact: 'Each individual Abyssinian hair displays multiple bands of colour, creating a warm shimmering glow.',
    faqs: [
      {
        q: 'Do Abyssinians like to climb?',
        a: 'They adore high vantage points—clearing fragile decor off tall bookcases is a smart move.',
      },
      {
        q: 'Are they vocal like Siamese cats?',
        a: 'No, they usually have soft, bell-like voices and express themselves mostly through action.',
      },
    ],
    similarIds: ['bengal', 'siamese', 'burmese'],
  },
  {
    id: 'russian-blue',
    name: 'Russian Blue',
    origin: 'Russia (Arkhangelsk)',
    tagline: 'Silver-tipped plush velvet and emerald poise',
    image: 'https://unsplash.com/photos/RV3x-jpp2QM/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/3ax-f-X2nHk/download?w=1000',
    photoCredit: 'Oleg Moroz � Unsplash',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'Moderate',
    lifespan: '15–20 years',
    weightRange: '3.5–5.5 kg (7–12 lb)',
    temperament: ['Gentle', 'Reserved', 'Devoted', 'Clever'],
    traits: { affection: 4, playfulness: 3, vocality: 2, shedding: 2, kidFriendly: 3 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Poised, silver-sheened, and quietly affectionate, Russian Blues bond deeply with their inner circle and cherish calm daily routines.',
    history:
      'Believed to have travelled with sailors from the northern port of Arkhangelsk to Britain and Northern Europe in the 1860s.',
    appearance:
      'Fine-boned elegance, vivid emerald-green eyes, subtle upturned "smile", and a plush silver-tipped blue double coat.',
    personality:
      'Polite and observant with newcomers, yet deeply warm, playful, and even fetch-loving with their trusted humans.',
    groomingNotes:
      'Low shedding; a gentle weekly comb removes loose undercoat and enhances their silver sheen.',
    exerciseNotes:
      'Enjoys clever puzzle toys, quiet stalking games, and sunny perches.',
    dietNotes:
      'Russian Blues appreciate punctual mealtimes and measured portions—they can be enthusiastic eaters!',
    compatibility:
      'Best in peaceful homes with respectful children and predictable routines.',
    livingEnvironment:
      'Exceptionally well-suited to calm indoor apartments and tidy living spaces.',
    healthNotes:
      'Generally sturdy and long-lived; keep up with routine annual veterinary wellness visits.',
    fact: 'Their emerald eyes start out yellow-green in kittenhood before maturing into luminous green.',
    faqs: [
      {
        q: 'Are Russian Blues shy?',
        a: 'They may watch guests quietly at first, then warm up graciously once comfortable.',
      },
      {
        q: 'Do they shed very much?',
        a: 'They shed lightly compared with many breeds, making coat upkeep refreshingly easy.',
      },
    ],
    similarIds: ['british-shorthair', 'burmese', 'siamese'],
  },
  {
    id: 'norwegian-forest',
    name: 'Norwegian Forest Cat',
    origin: 'Norway',
    tagline: 'Mythic woodland floof built for northern winters',
    image: 'https://unsplash.com/photos/jnNsLAD-xtg/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/PIg_WmlPU2A/download?w=1000',
    photoCredit: 'Maarten Zuidhoorn � Unsplash',
    size: 'Large',
    coat: 'Long',
    grooming: 'Moderate',
    activity: 'Moderate',
    lifespan: '14–16 years',
    weightRange: '4.5–8.5 kg (10–19 lb)',
    temperament: ['Calm', 'Independent', 'Friendly', 'Agile'],
    traits: { affection: 4, playfulness: 4, vocality: 2, shedding: 5, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Known in Norway as the Skogkatt, this majestic climber pairs a weatherproof double coat with a steady, friendly heart.',
    history:
      'Featured in Norse folklore and valued on Scandinavian farms for centuries before formal breed preservation began in the 1930s.',
    appearance:
      'Triangular face with a straight profile, almond eyes, tufted ears, bushy tail, and a lush winter ruff that lightens in summer.',
    personality:
      'Sweet, composed, and self-reliant—happy to supervise household life from the highest perch in the room.',
    groomingNotes:
      'Comb twice weekly, and daily during the dramatic spring coat blow, to keep the dense undercoat tangle-free.',
    exerciseNotes:
      'Exceptional climbers who adore sturdy cat trees, scratching poles, and interactive hunting toys.',
    dietNotes:
      'High-quality protein with omega fatty acids helps keep their heavy coat glossy and healthy.',
    compatibility:
      'Warm and tolerant with families, visitors, and other considerate pets.',
    livingEnvironment:
      'Adapts nicely indoors when given tall climbing structures and cool resting spots in warm summers.',
    healthNotes:
      'Routine vet screenings should consider heart health (HCM) and inherited metabolic screening in pedigree lines.',
    fact: 'Thanks to strong claws, Norwegian Forest Cats are famous for climbing down trees headfirst.',
    faqs: [
      {
        q: 'How do they differ from Maine Coons?',
        a: 'Norwegian Forest Cats have a triangular head and straight nose profile, while Maine Coons have a squarer muzzle.',
      },
      {
        q: 'Do their coats change seasonally?',
        a: 'Yes! Their luxurious winter ruff thins noticeably during warmer months.',
      },
    ],
    similarIds: ['maine-coon', 'siberian', 'ragdoll'],
  },
  {
    id: 'birman',
    name: 'Birman',
    origin: 'Myanmar / France',
    tagline: 'Sapphire gaze and four neat white gloves',
    image: 'https://unsplash.com/photos/1uqpMOmiLnY/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/HrcMe6cuUfA/download?w=1000',
    photoCredit: 'Alin Andersen � Unsplash',
    size: 'Medium',
    coat: 'Long',
    grooming: 'Moderate',
    activity: 'Moderate',
    lifespan: '13–16 years',
    weightRange: '3.5–6 kg (8–13 lb)',
    temperament: ['Gentle', 'Sociable', 'Quiet', 'Loving'],
    traits: { affection: 5, playfulness: 3, vocality: 2, shedding: 3, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Dressed in creamy colourpoint fur and crisp white paws, Birmans offer gentle curiosity and calm, affectionate company.',
    history:
      'Steeped in temple legends of Burma, the modern Birman was established in France in the 1920s and treasured across Europe.',
    appearance:
      'Medium-long silky single coat that resists matting, deep sapphire eyes, Roman nose profile, and symmetrical white "gloves" on all four feet.',
    personality:
      'Sweetly inquisitive, soft-voiced, and diplomatic—happily following you around the house without demanding constant drama.',
    groomingNotes:
      'A pleasant twice-weekly brushing keeps the silky coat smooth and shiny.',
    exerciseNotes:
      'Moderate play with wands, track balls, and sunny window lounges.',
    dietNotes:
      'Balanced indoor nutrition with plenty of fresh water keeps coat and kidneys happy.',
    compatibility:
      'Ideal for families, seniors, and gentle multi-pet homes.',
    livingEnvironment:
      'Thrives indoors in apartments or houses with soft resting nooks.',
    healthNotes:
      'Annual vet visits help monitor kidney health, heart wellness, and healthy body weight.',
    fact: 'Every show-standard Birman wears white "gloves" on the front paws and pointed white "laces" up the back heels.',
    faqs: [
      {
        q: 'How is a Birman different from a Ragdoll?',
        a: 'Birmans are slightly smaller with a silky single coat, rounded golden-cream hues, and signature white paws.',
      },
      {
        q: 'Are Birmans easy to groom?',
        a: 'Yes—their coat has minimal undercoat, so it rarely develops stubborn mats.',
      },
    ],
    similarIds: ['ragdoll', 'persian', 'siberian'],
  },
  {
    id: 'devon-rex',
    name: 'Devon Rex',
    origin: 'United Kingdom',
    tagline: 'Pixie ears, wavy velvet curls, joyful mischief',
    image: 'https://unsplash.com/photos/bugmAZ5czrQ/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/-W4Hk8JQQGc/download?w=1000',
    photoCredit: 'Quan-You Zhang � Unsplash',
    size: 'Small',
    coat: 'Short',
    grooming: 'Low',
    activity: 'High',
    lifespan: '12–16 years',
    weightRange: '2.5–4.5 kg (5–10 lb)',
    temperament: ['Playful', 'Cuddly', 'Elfin', 'Clever'],
    traits: { affection: 5, playfulness: 5, vocality: 3, shedding: 1, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'With huge butterfly ears and soft wavy fur, the Devon Rex is equal parts acrobat, comedian, and devoted shoulder-perched cuddler.',
    history:
      'Discovered in Devonshire, England in 1960 when a curly-coated tomcat named Kirlee passed his unique rippled coat to future generations.',
    appearance:
      'Wedge-shaped elfin face, very large low-set ears, expressive wide eyes, and a soft, short rippled or suede-like coat.',
    personality:
      'Endlessly affectionate and cheeky—loves learning tricks, curling up near your neck at bedtime, and supervising dinner prep.',
    groomingNotes:
      'Very delicate coat—use only a gentle hand stroke or soft damp cloth instead of stiff brushes, and keep big ears gently clean.',
    exerciseNotes:
      'Loves agile leaping, fetch, puzzle toys, and warm climbing perches.',
    dietNotes:
      'Small, protein-rich meals fuel their lively energy and help them stay warm.',
    compatibility:
      'Brilliant with active families, singles working from home, and sociable pets.',
    livingEnvironment:
      'Warm indoor homes with soft throws and sunny windowsills.',
    healthNotes:
      'Routine vet care should check ear hygiene, skin oils, heart health, and patellar (knee) stability.',
    fact: 'Many Devon Rex cats wag their tails like happy puppies when excited to see you.',
    faqs: [
      {
        q: 'Do Devon Rex cats shed?',
        a: 'They shed very lightly, though they still produce normal feline dander.',
      },
      {
        q: 'Do they enjoy human company?',
        a: 'Immensely—they love perching on shoulders and sharing cosy blankets.',
      },
    ],
    similarIds: ['sphynx', 'oriental-shorthair', 'abyssinian'],
  },
  {
    id: 'siberian',
    name: 'Siberian',
    origin: 'Russia',
    tagline: 'Triple-coated forest athlete with a warm heart',
    image: 'https://unsplash.com/photos/gkO4wFAkNCw/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/HsY51zdSwoU/download?w=1000',
    photoCredit: 'Moderne Attraction � Unsplash',
    size: 'Large',
    coat: 'Long',
    grooming: 'Moderate',
    activity: 'Moderate',
    lifespan: '12–16 years',
    weightRange: '4.5–8 kg (10–18 lb)',
    temperament: ['Affectionate', 'Playful', 'Steady', 'Clever'],
    traits: { affection: 5, playfulness: 4, vocality: 3, shedding: 5, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Built for snowy Russian forests yet remarkably sweet indoors, Siberians combine powerful leaps with soft trills and loyal affection.',
    history:
      'Russia’s cherished national cat developed naturally over centuries in cold climates before gaining international recognition in the 1990s.',
    appearance:
      'Barrel-chested strength, rounded eyes, tufted paws, and a dense water-repellent triple coat.',
    personality:
      'Warm, fearless, and problem-solving—enjoys interactive play, water ripples, and comforting family members after a long day.',
    groomingNotes:
      'Brush twice a week year-round and daily during spring and autumn shedding peaks.',
    exerciseNotes:
      'Loves tall cat trees, puzzle feeders, and interactive wand chases.',
    dietNotes:
      'High-protein meals support their sturdy muscular frame and healthy coat.',
    compatibility:
      'Outstanding family cats that get along wonderfully with children and friendly dogs.',
    livingEnvironment:
      'Happy indoors with sturdy perches, cool sleeping spots, and plenty of mental enrichment.',
    healthNotes:
      'Generally hearty; schedule annual vet checkups including heart wellness (HCM) monitoring.',
    fact: 'Some Siberians naturally produce lower levels of the Fel d 1 allergen protein—though allergy-prone visitors should always spend time with an individual cat first.',
    faqs: [
      {
        q: 'Are Siberians guaranteed hypoallergenic?',
        a: 'No cat is 100% hypoallergenic, though some Siberians produce less Fel d 1 protein than average.',
      },
      {
        q: 'Are they affectionate?',
        a: 'Very—they are renowned for greeting family members and staying lovingly close.',
      },
    ],
    similarIds: ['norwegian-forest', 'maine-coon', 'birman'],
  },
  {
    id: 'burmese',
    name: 'Burmese',
    origin: 'Myanmar / Thailand',
    tagline: 'Satin coat, golden eyes, lifelong kitten spirit',
    image: 'https://unsplash.com/photos/xPksRdTg2vQ/download?w=1000',
    fallbackImage: 'https://unsplash.com/photos/4xIUqaeuCPY/download?w=1000',
    photoCredit: 'Unsplash � Burmese Portrait',
    size: 'Medium',
    coat: 'Short',
    grooming: 'Low',
    activity: 'Moderate',
    lifespan: '14–18 years',
    weightRange: '3.5–5.5 kg (8–12 lb)',
    temperament: ['People-loving', 'Playful', 'Warm', 'Trusting'],
    traits: { affection: 5, playfulness: 4, vocality: 3, shedding: 2, kidFriendly: 5 },
    apartmentFriendly: true,
    familyFriendly: true,
    summary:
      'Surprisingly muscular for their compact size, Burmese cats wear glossy satin coats and stay playfully devoted well into their senior years.',
    history:
      'Modern Burmese descend largely from Wong Mau, a walnut-brown cat brought from Burma to San Francisco in 1930.',
    appearance:
      'Compact, solid build ("a brick wrapped in silk"), expressive golden-amber eyes, and a sleek short coat in sable, champagne, blue, or platinum.',
    personality:
      'Intensely people-focused, witty, and affectionate. They curl into warm laps and chat in softer tones than Siamese cats.',
    groomingNotes:
      'Effortless—a quick weekly pet with a grooming glove polishes their glossy satin fur.',
    exerciseNotes:
      'Enjoys fetch, interactive wand games, and sunny window watching.',
    dietNotes:
      'Balanced, portion-controlled meals keep their compact muscular body trim.',
    compatibility:
      'Adored by families and anyone who wants a deeply interactive companion.',
    livingEnvironment:
      'Wonderful indoor apartment cat—does best when people or a friendly feline buddy are home regularly.',
    healthNotes:
      'Keep up with regular vet dental checks and senior wellness screenings.',
    fact: 'Picking up a Burmese often surprises newcomers—they feel noticeably heavier and more solid than they look.',
    faqs: [
      {
        q: 'Do Burmese cats stay playful as adults?',
        a: 'Yes! Many keep their kittenish charm and love of games right into old age.',
      },
      {
        q: 'How vocal are Burmese cats?',
        a: 'They love soft conversation, usually in a gentler, raspier purr-voice than Siamese.',
      },
    ],
    similarIds: ['siamese', 'russian-blue', 'abyssinian'],
  },
]

export const catFacts: string[] = [
  'A cat’s slow blink is a genuine gesture of trust—blink slowly back to say "I feel safe with you too."',
  'Every cat’s nose pad has a unique ridge pattern, much like a human fingerprint.',
  'Adult cats rarely meow at one another—they largely developed meowing to communicate with humans.',
  'Whiskers are roughly as wide as a cat’s body, acting as sensitive spatial guides in dim light.',
  'Cats spend 12 to 16 hours a day resting so they stay ready for twilight bursts of play.',
  'Purring vibrates mostly between 25 and 150 Hz, a range linked with soothing calm and tissue support.',
  'A cat’s collarbone is not rigidly attached to other bones, helping them squeeze through narrow gaps.',
  'Cats have scent glands along their cheeks and chin—head-bunting marks you as part of their safe family.',
]

export function getBreedOfTheDay(): Breed {
  const daySeed = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return breeds[daySeed % breeds.length]
}
