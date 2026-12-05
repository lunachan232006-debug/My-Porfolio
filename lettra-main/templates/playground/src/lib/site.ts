/** Identity of the published site, shared by metadata, structured data, and
 * the machine-readable representations (Markdown, llms.txt, robots, sitemap). */

/** Public origin for absolute URLs: explicit env first, then the Vercel
 * production domain, localhost only for local dev. Only the NEXT_PUBLIC_ branch
 * survives into a client bundle, so set it if a client component ever needs an
 * absolute URL. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')

export const absolute = (path: string) => new URL(path, siteUrl).toString()

export const SITE_NAME = 'Santoshi Hajare'
export const PACKAGE_NAME = 'lettra'
export const SITE_TITLE = 'Santoshi Hajare · Developer & Creative Technologist'

export const SITE_DESCRIPTION =
  'Portfolio of Santoshi Hajare — developer & creative technologist building AI-powered applications, agentic systems, interactive experiences and IoT projects.'

export const REPO_URL = 'https://github.com/santoshi-hajare'
export const README_URL = `${REPO_URL}#readme`
export const ISSUES_URL = `${REPO_URL}/issues`
export const NPM_URL = 'https://www.npmjs.com/package/lettra'
export const ORG_NAME = 'Santoshi Hajare'
export const ORG_URL = 'https://github.com/santoshi-hajare'
export const LICENSE = 'MIT'
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`
