
import { Link } from 'react-router-dom'

const careTopics = [
  {
    number: '01',
    icon: '🥣',
    title: 'Food & Nutrition',
    description:
      'Learn about balanced meals, fresh water and healthy feeding routines.',
    category: 'Nutrition',
  },
  {
    number: '02',
    icon: '🧶',
    title: 'Play & Exercise',
    description:
      'Discover toys, activities and ways to keep your cat active.',
    category: 'Lifestyle',
  },
  {
    number: '03',
    icon: '🪮',
    title: 'Grooming & Hygiene',
    description:
      'Explore brushing, bathing, nail care and litter box habits.',
    category: 'Grooming',
  },
  {
    number: '04',
    icon: '🩺',
    title: 'Health Checkups',
    description:
      'Understand vaccinations, preventive care and veterinary visits.',
    category: 'Health',
  },
  {
    number: '05',
    icon: '🏡',
    title: 'A Happy Home',
    description:
      'Create a comfortable, safe and enriching space for your feline friend.',
    category: 'Lifestyle',
  },
]

function Care() {
  return (
    <section className="section care-page">
      <div className="section-heading">
        <div>
          <span className="eyebrow">A HAPPY CAT IS A HEALTHY CAT</span>
          <h2>
            Little things. <em>Big love.</em>
          </h2>
        </div>

        <p>
          Everything you need to give your furry friend a
          comfortable, healthy and happy life.
        </p>
      </div>

      <div className="care-grid">
        {careTopics.map((topic) => (
          <article className="care-card" key={topic.number}>
            <span className="care-number">{topic.number}</span>

            <span className="care-card-icon">{topic.icon}</span>

            <span className="care-category">{topic.category}</span>

            <h3>{topic.title}</h3>
            <p>{topic.description}</p>

            <Link to="/care" className="card-link">
              Learn more <span>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Care
