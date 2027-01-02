/**
 * The libraries the site documents and the areas the home groups them in. Everything else about a
 * library (its description, its documentation, its version, what it depends on) is read from its own
 * repository and from Packagist when the site is built, so adding a library to the site takes one line
 * here.
 */

export const ORGANIZATION = 'tiny-blocks'

/** The repository every library is read from, on GitHub, and the branch it is read on. */
export const BRANCH = 'main'

export const AREAS = ['domain', 'http', 'data', 'infrastructure'] as const

export type Area = (typeof AREAS)[number]

export interface CatalogEntry {
  /** The name of the repository, which is also the name of the Composer package after the vendor. */
  readonly name: string
  readonly area: Area
  /** What the library is in the words people search for, which titles its page on search engines. */
  readonly headline: string
}

export const CATALOG: readonly CatalogEntry[] = [
  { name: 'building-blocks', area: 'domain', headline: 'DDD aggregates and domain events for PHP' },
  { name: 'value-object', area: 'domain', headline: 'Value objects with structural equality for PHP' },
  { name: 'outbox', area: 'domain', headline: 'Transactional Outbox for PHP and Doctrine DBAL' },
  { name: 'http', area: 'http', headline: 'PSR-7 responses and PSR-18 client for PHP' },
  { name: 'http-correlation-id', area: 'http', headline: 'Correlation ID middleware for PHP' },
  { name: 'http-error-handler', area: 'http', headline: 'PSR-15 error handler middleware for PHP' },
  { name: 'http-health-check', area: 'http', headline: 'Liveness and readiness checks for PHP' },
  { name: 'http-logging', area: 'http', headline: 'HTTP request logging middleware for PHP' },
  { name: 'http-query', area: 'http', headline: 'RSQL filtering and pagination for PHP' },
  { name: 'collection', area: 'data', headline: 'Type-safe and lazy collections for PHP' },
  { name: 'mapper', area: 'data', headline: 'Object to array and JSON mapper for PHP' },
  { name: 'time', area: 'data', headline: 'Immutable date and time library for PHP' },
  { name: 'math', area: 'data', headline: 'Arbitrary-precision decimal math for PHP' },
  { name: 'money', area: 'data', headline: 'Immutable money with exact arithmetic for PHP' },
  { name: 'currency', area: 'data', headline: 'ISO 4217 currency enum for PHP' },
  { name: 'country', area: 'data', headline: 'ISO 3166 countries and subdivisions for PHP' },
  { name: 'uuid', area: 'data', headline: 'RFC 9562 UUID value objects for PHP' },
  { name: 'ksuid', area: 'data', headline: 'KSUID, time-sortable unique IDs for PHP' },
  { name: 'bsuid', area: 'data', headline: 'WhatsApp business-scoped user ID for PHP' },
  { name: 'id-number', area: 'data', headline: 'CPF, CNPJ and ID number validation for PHP' },
  { name: 'phone', area: 'data', headline: 'Phone number validation and formatting for PHP' },
  { name: 'encoder', area: 'data', headline: 'Base62 encoder and decoder for PHP' },
  { name: 'logger', area: 'infrastructure', headline: 'PSR-3 structured logger for PHP' },
  { name: 'environment-variable', area: 'infrastructure', headline: 'Type-safe environment variables for PHP' },
  { name: 'docker-container', area: 'infrastructure', headline: 'Docker containers for PHP integration tests' },
]

export const AREA_TEXT: Readonly<Record<Area, { readonly title: string; readonly lede: string }>> = {
  domain: {
    title: 'Domain modeling',
    lede: 'The tactical building blocks of Domain Driven Design, value objects and the Transactional Outbox.',
  },
  http: {
    title: 'HTTP',
    lede: 'Requests, responses and a client on PSR-7 and PSR-18, and PSR-15 middleware for logs, errors and correlation.',
  },
  data: {
    title: 'Data and values',
    lede: 'Collections, mapping, time, exact numbers, currencies, countries and identifiers.',
  },
  infrastructure: {
    title: 'Infrastructure',
    lede: 'Structured logging, environment configuration and disposable containers for tests.',
  },
}

/** The address of a library on GitHub. */
export function repositoryUrl(name: string): string {
  return `https://github.com/${ORGANIZATION}/${name}`
}

/** The address of a library on Packagist. */
export function packagistUrl(name: string): string {
  return `https://packagist.org/packages/${ORGANIZATION}/${name}`
}

/** The address a file of a library is served from as it is, which is where images are read from. */
export function rawUrl(name: string, path: string): string {
  return `https://raw.githubusercontent.com/${ORGANIZATION}/${name}/${BRANCH}/${path}`
}
