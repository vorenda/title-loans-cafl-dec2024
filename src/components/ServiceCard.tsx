import Link from 'next/link'

type ServiceCardProps = {
  name: string
  slug: string
  description?: string
}

export default function ServiceCard({ name, slug, description }: ServiceCardProps) {
  return (
    <div className="service-card">
      <div className="service-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
      <h3>{name}</h3>
      {description && <p>{description.substring(0, 150)}</p>}
      <Link href={`/services/${slug}`} className="service-link">
        Learn More →
      </Link>
    </div>
  )
}
