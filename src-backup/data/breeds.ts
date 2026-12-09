
export type Breed = {
  id: string
  name: string
  country: string
  type: string
  description: string
  image: string
  size: string
  personality: string[]
  grooming: string
  activity: string
}

export const breeds: Breed[] = [
  {
    id: 'maine-coon',
    name: 'Maine Coon',
    country: 'United States',
    type: 'Fluffy',
    description:
      'A gentle giant with a big heart, tufted ears and a beautiful flowing coat.',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800',
    size: 'Large',
    personality: ['Gentle', 'Friendly', 'Playful'],
    grooming: 'High',
    activity: 'High',
  },
  {
    id: 'british-shorthair',
    name: 'British Shorthair',
    country: 'Great Britain',
    type: 'Calm',
    description:
      'A relaxed and loyal companion who enjoys peaceful afternoons and cozy spaces.',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800',
    size: 'Medium',
    personality: ['Calm', 'Independent', 'Affectionate'],
    grooming: 'Low',
    activity: 'Low',
  },
  {
    id: 'siamese',
    name: 'Siamese',
    country: 'Thailand',
    type: 'Social',
    description:
      'An intelligent, curious and chatty friend who loves being around people.',
    image:
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800',
    size: 'Medium',
    personality: ['Social', 'Intelligent', 'Vocal'],
    grooming: 'Low',
    activity: 'High',
  },
  {
    id: 'persian',
    name: 'Persian',
    country: 'Iran',
    type: 'Fluffy',
    description:
      'A luxurious long-haired cat with a sweet nature and a love for relaxing.',
    image:
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=800',
    size: 'Medium',
    personality: ['Gentle', 'Quiet', 'Affectionate'],
    grooming: 'High',
    activity: 'Low',
  },
  {
    id: 'ragdoll',
    name: 'Ragdoll',
    country: 'United States',
    type: 'Calm',
    description:
      'A beautiful, affectionate companion known for its relaxed personality.',
    image:
      'https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=800',
    size: 'Large',
    personality: ['Gentle', 'Friendly', 'Relaxed'],
    grooming: 'Medium',
    activity: 'Medium',
  },
  {
    id: 'bengal',
    name: 'Bengal',
    country: 'United States',
    type: 'Social',
    description:
      'An energetic and adventurous cat with a striking wild-inspired appearance.',
    image:
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800',
    size: 'Medium',
    personality: ['Active', 'Curious', 'Intelligent'],
    grooming: 'Low',
    activity: 'High',
  },
]
