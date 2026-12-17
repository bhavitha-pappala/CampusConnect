
const Opportunity = require('../models/Opportunity')

async function fetchBrabbleListings() {
  const apiKey = process.env.BRABBLE_API_KEY

  if (!apiKey) {
    throw new Error('BRABBLE_API_KEY is missing')
  }

  const listings = []
  const limit = 200
  let offset = 0
  let total = 0

  do {
    const url = `https://brabble.ai/api/listings?hub=hackathons&limit=${limit}&offset=${offset}`

    const response = await fetch(url, {
      headers: {
        'x-api-key': apiKey
      }
    })

    if (!response.ok) {
      throw new Error(`Brabble API error: ${response.status}`)
    }

    const data = await response.json()

    if (!Array.isArray(data.listings)) {
      throw new Error('Invalid Brabble API response')
    }

    listings.push(...data.listings)
    total = data.total || listings.length
    offset += limit

  } while (offset < total && offset <= 10000)

  return listings
}

async function syncBrabbleHackathons() {
  const listings = await fetchBrabbleListings()

  let imported = 0
  let updated = 0
  let skipped = 0

  for (const item of listings) {
    try {
      if (!item.id || !item.title || !item.url || !item.deadline) {
        skipped++
        continue
      }

      const deadline = new Date(item.deadline)

      if (Number.isNaN(deadline.getTime()) || deadline <= new Date()) {
        skipped++
        continue
      }

      const validModes = {
        ONLINE: 'Online',
        OFFLINE: 'Offline',
        HYBRID: 'Hybrid'
      }

      const location =
        item.city && item.city !== 'See listing'
          ? item.city
          : 'Not specified'

      const eligibility = Array.isArray(item.eligibility)
        ? item.eligibility.join(', ')
        : 'Check organiser website'

      const opportunityData = {
        title: item.title,

        company: item.organiser || item.platform || 'External Organiser',

        description: [
          `Organiser: ${item.organiser || 'Not specified'}`,
          `Platform: ${item.platform || 'Not specified'}`,
          `Format: ${item.mode || 'Not specified'}`,
          `Prize: ${item.prize?.label || 'Not specified'}`,
          `Team size: ${item.team || 'Not specified'}`,
          `Entry fee: ${item.fee || 'Not specified'}`,
          `Eligibility: ${eligibility}`,
          `Date information: ${
            item.kind === 'contest'
              ? 'The listed date is the contest start date.'
              : 'The listed date is the registration deadline.'
          }`,
          'Data source: Brabble.ai. Listings are provided for discovery; verify details with the organiser.',
          'Brabble attribution: Free to use, including commercially. Please credit Brabble.ai and link back where a reader can see it.'
        ].join('\n'),

        type: 'Hackathon',
        location,
        mode: validModes[item.mode] || 'Online',
        stipend: item.prize?.label || 'Not specified',
        duration: 'Not specified',
        deadline,
        eligibility,
        skillsRequired: [],

        applicationLink: item.url,
        source: 'Brabble',
        sourceUrl: item.shareUrl || 'https://brabble.ai/',
        externalId: String(item.id),
        isExternal: true,
        status: 'Active'
      }

      const result = await Opportunity.updateOne(
        {
          source: 'Brabble',
          externalId: String(item.id),
          isExternal: true
        },
        {
          $set: opportunityData
        },
        {
          upsert: true,
          runValidators: true
        }
      )

      if (result.upsertedCount > 0) {
        imported++
      } else {
        updated++
      }

    } catch (error) {
      console.error(
        `Failed to import ${item.title}:`,
        error.message
      )
      skipped++
    }
  }

  return {
    source: 'Brabble',
    fetched: listings.length,
    imported,
    updated,
    skipped
  }
}

module.exports = {
  syncBrabbleHackathons
}
