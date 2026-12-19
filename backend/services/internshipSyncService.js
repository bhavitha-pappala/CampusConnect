
const Opportunity = require('../models/Opportunity')

async function fetchJobicyInternships() {
  const listings = []
  let cursor = null
  let pages = 0
  const maxPages = 5

  do {
    const params = new URLSearchParams({
      count: '100',
      type: 'internship'
    })

    if (cursor) {
      params.set('cursor', cursor)
    }

    const response = await fetch(
      `https://jobicy.com/api/jobs?${params.toString()}`
    )

    if (!response.ok) {
      throw new Error(`Jobicy API error: ${response.status}`)
    }

    const data = await response.json()

    if (!data.success || !Array.isArray(data.jobs)) {
      throw new Error('Invalid Jobicy API response')
    }

    listings.push(...data.jobs)

    cursor = data.hasMore ? data.nextCursor : null
    pages++

  } while (cursor && pages < maxPages)

  return listings
}

function cleanDescription(html) {
  if (!html) return 'Check the original listing for details.'

  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

async function syncJobicyInternships() {
  const listings = await fetchJobicyInternships()

  let imported = 0
  let updated = 0
  let skipped = 0

  for (const item of listings) {
    try {
      if (
        !item.id ||
        !item.jobTitle ||
        !item.companyName ||
        !item.url
      ) {
        skipped++
        continue
      }

      const jobTypes = Array.isArray(item.jobType)
        ? item.jobType
        : [item.jobType]

      if (!jobTypes.some(
        type => String(type).toLowerCase() === 'internship'
      )) {
        skipped++
        continue
      }

      let deadline

      if (item.expiryDate) {
        const parsedDate = new Date(item.expiryDate)

        if (!Number.isNaN(parsedDate.getTime())) {
          deadline = parsedDate
        }
      }

      if (deadline && deadline <= new Date()) {
        skipped++
        continue
      }

      const salary =
        item.salaryMin || item.salaryMax
          ? `${item.salaryMin || ''} - ${item.salaryMax || ''} ${item.salaryCurrency || ''}`.trim()
          : 'Not specified'

      const description = cleanDescription(
        item.jobDescription || item.jobExcerpt
      )

      const opportunityData = {
        title: item.jobTitle,
        company: item.companyName,
        description: [
          description,
          '',
          `Location: ${item.jobGeo || 'Not specified'}`,
          `Experience level: ${item.jobLevel || 'Not specified'}`,
          `Employment type: Internship`,
          `Salary: ${salary}`,
          `Source: Jobicy`,
          'This listing is provided for discovery. Verify availability and eligibility with the employer.'
        ].join('\n'),

        type: 'Internship',
        location: item.jobGeo || 'Remote',
        mode: 'Online',
        stipend: salary,
        duration: 'Not specified',
        ...(deadline ? { deadline } : {}),
        eligibility: item.jobLevel || 'Check employer listing',
        skillsRequired: [],

        applicationLink: item.url,
        source: 'Jobicy',
        sourceUrl: item.url,
        externalId: String(item.id),
        isExternal: true,
        status: 'Active'
      }

      const result = await Opportunity.updateOne(
        {
          source: 'Jobicy',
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
        `Failed to import Jobicy listing ${item.id}:`,
        error.message
      )
      skipped++
    }
  }

  return {
    source: 'Jobicy',
    fetched: listings.length,
    imported,
    updated,
    skipped
  }
}

module.exports = {
  syncJobicyInternships
}
