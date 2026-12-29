import { describe, expect, it } from 'vitest'
import { CATALOG } from './catalog'
import { SITE } from './site'

/** The characters a search engine shows of a title and of a description before cutting them. */
const TITLE = 60
const DESCRIPTION = 160

describe('what search engines show of the site', () => {
  it.each(CATALOG)('titles the page of $name within what a result shows, naming PHP', ({ headline }) => {
    // Given the headline of a library
    // When it titles the page, followed by the name of the site
    const title = `${headline} · ${SITE.name}`

    // Then it is not cut and says which language the library is for
    expect(title.length).toBeLessThanOrEqual(TITLE)
    expect(headline).toContain('PHP')
  })

  it('gives every library a headline of its own', () => {
    // Given the headlines of the catalog
    const headlines = CATALOG.map((entry) => entry.headline)

    // When the repeated ones are dropped
    const distinct = new Set(headlines)

    // Then none is lost
    expect(distinct.size).toBe(CATALOG.length)
  })

  it('describes the home within what a result shows', () => {
    // Given the description of the site
    const { description } = SITE.meta

    // When it is measured
    const length = description.length

    // Then it is not cut
    expect(length).toBeLessThanOrEqual(DESCRIPTION)
  })
})
