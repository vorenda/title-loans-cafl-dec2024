import Link from 'next/link'

type CityCardProps = {
  cityName: string
  stateSlug: string
  citySlug: string
}

export default function CityCard({ cityName, stateSlug, citySlug }: CityCardProps) {
  // Strip state code suffix from slug (e.g., "miami-fl" -> "miami")
  const urlSlug = citySlug.replace(/-[a-z]{2}$/, '')

  return (
    <Link href={`/locations/${stateSlug}/${urlSlug}`} className="city-card">
      <span className="city-name">{cityName}</span>
      <span className="city-arrow">→</span>
    </Link>
  )
}
