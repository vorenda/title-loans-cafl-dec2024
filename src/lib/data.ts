import { getPayload } from 'payload'
import config from '@payload-config'
import type { Service, Location, StatePage, CityPage, Setting } from '@/payload-types'

export async function getServices() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'services',
    limit: 100,
  })
  return result.docs as Service[]
}

export async function getServiceBySlug(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'services',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })
  return result.docs[0] as Service | undefined
}

export async function getLocations() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'locations',
    limit: 1000,
  })
  return result.docs as Location[]
}

export async function getCityPages() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'city-pages',
    limit: 1000,
    depth: 2, // Populate statePage relationship
  })
  return result.docs as CityPage[]
}

export async function getCityPageBySlug(stateSlug: string, citySlug: string) {
  const payload = await getPayload({ config })

  // First get the state page to get its ID
  const stateResult = await payload.find({
    collection: 'state-pages',
    where: {
      slug: {
        equals: stateSlug,
      },
    },
    limit: 1,
  })

  if (!stateResult.docs[0]) return undefined

  const statePageId = stateResult.docs[0].id

  // Now find the city page with matching state and city slug
  const result = await payload.find({
    collection: 'city-pages',
    where: {
      and: [
        {
          statePage: {
            equals: statePageId,
          },
        },
        {
          slug: {
            equals: citySlug,
          },
        },
      ],
    },
    depth: 2,
    limit: 1,
  })
  return result.docs[0] as CityPage | undefined
}

export async function getStatePages() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'state-pages',
    limit: 100,
  })
  return result.docs as StatePage[]
}

export async function getStatePageBySlug(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'state-pages',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })
  return result.docs[0] as StatePage | undefined
}

export async function getSettings() {
  const payload = await getPayload({ config })
  const result = await payload.findGlobal({
    slug: 'settings',
  })
  return result as Setting
}

export async function getCitiesByState(stateSlug: string) {
  const payload = await getPayload({ config })

  // First get the state page to get its ID
  const stateResult = await payload.find({
    collection: 'state-pages',
    where: {
      slug: {
        equals: stateSlug,
      },
    },
    limit: 1,
  })

  if (!stateResult.docs[0]) return []

  const statePageId = stateResult.docs[0].id

  const result = await payload.find({
    collection: 'city-pages',
    where: {
      statePage: {
        equals: statePageId,
      },
    },
    depth: 2,
    limit: 1000,
  })
  return result.docs as CityPage[]
}

export async function getStates() {
  const statePages = await getStatePages()
  return statePages.map((state) => ({
    slug: state.slug,
    name: state.stateName,
    code: state.stateCode,
  }))
}
