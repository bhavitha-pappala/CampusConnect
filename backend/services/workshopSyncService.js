
const Opportunity = require('../models/Opportunity')

const FEED_URL = 'https://techsnap.in/events/feed.json?topic=workshops'

async function fetchTechsnapWorkshops() {
  const response = await fetch(FEED_URL)

  if (!response.ok) {
    throw new Error(`Techsnap API error: ${response.status}`)
  }

  const data = await response.json()

  // Accept common feed response structures.
  const listings = Array.isArray(data)
    ? data
    : data.events || data.items || data.listings || data.data

  if (!Array.isArray(listings)) {
    throw new Error('Unexpected Techsnap feed structure')
  }

  return listings
}

function getMode(mode) {
  if (mode === 'online') return 'Online'
  if (mode === 'in_person') return 'Offline'
  if (mode === 'hybrid') return 'Hybrid'
  return 'Online'
}

function getDuration(item) {
  const dates = [item.start_date, item.end_date]
    .filter(Boolean)
    .join(' to ')

  const times = [item.start_time_ist, item.end_time_ist]
    .filter(Boolean)
    .join(' - ')

  return [dates, times ? `${times} IST` : ''].filter(Boolean).join(' | ')
}

async function syncTechsnapWorkshops() {
  const listings = await fetchTechsnapWorkshops()

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date())

  let imported = 0
  let updated = 0
  let skipped = 0

  for (const item of listings) {
    try {
      if (
        item.type?.toLowerCase() !== 'workshop' ||
        !item.title ||
        !item.url ||
        !item.start_date
      ) {
        skipped++
        continue
      }

      const lastDate = item.end_date || item.start_date

      // Skip workshops that have already ended.
      if (lastDate < today) {
        skipped++
        continue
      }

      const mode = getMode(item.mode)

      const location =
        item.mode === 'online'
          ? 'Online'
          : [
              item.venue,
              item.city,
              item.country
            ].filter(Boolean).join(', ') || item.address || 'Not specified'

      const registrationLink = item.register_url || item.url

      const description = [
        `Organiser: ${item.organiser || 'Not specified'}`,
        `Date: ${item.start_date}${item.end_date ? ` to ${item.end_date}` : ''}`,
        `Time: ${item.start_time_ist || 'Not specified'}${item.end_time_ist ? ` to ${item.end_time_ist}` : ''} IST`,
        `Mode: ${mode}`,
        `Location: ${location}`,
        `Fee: ${item.free ? 'Free' : 'Paid'}`,
        `Topics: ${(item.topics || []).join(', ') || 'Not specified'}`,
        `Techsnap event page: ${item.url}`,
        'Source: Techsnap (CC BY 4.0).'
      ].join('\n')

      const opportunityData = {
        title: item.title,
        company: item.organiser || 'Techsnap Listed Event',
        description,
        type: 'Workshop',
        location,
        mode,
        stipend: item.free ? 'Free' : 'Paid',
        duration: getDuration(item) || 'Not specified',
        deadline: new Date(`${lastDate}T23:59:59+05:30`),
        eligibility: 'Check the original workshop registration page',
        skillsRequired: [],
        applicationLink: registrationLink,
        source: 'Techsnap',
        sourceUrl: item.url,
        externalId: item.url,
        isExternal: true,
        status: 'Active'
      }

      const result = await Opportunity.updateOne(
        {
          source: 'Techsnap',
          externalId: item.url,
          isExternal: true
        },
        { $set: opportunityData },
        { upsert: true, runValidators: true }
      )

      if (result.upsertedCount > 0) {
        imported++
      } else {
        updated++
      }
    } catch (error) {
      console.error(
        `Failed to import workshop ${item.title || 'Unknown'}:`,
        error.message
      )
      skipped++
    }
  }

  return {
    source: 'Techsnap',
    fetched: listings.length,
    imported,
    updated,
    skipped
  }
}

module.exports = { syncTechsnapWorkshops }
