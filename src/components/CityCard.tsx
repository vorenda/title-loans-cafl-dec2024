import Link from 'next/link'

type CityCardProps = {
  cityName: string
  stateSlug: string
  citySlug: string
}

export default function CityCard({ cityName, stateSlug, citySlug }: CityCardProps) {
  return (
    <Link href={`/locations/${stateSlug}/${citySlug}`} className="city-card">
      <span className="city-name">{cityName}</span>
      <span className="city-arrow">→</span>
    </Link>
  )
}
