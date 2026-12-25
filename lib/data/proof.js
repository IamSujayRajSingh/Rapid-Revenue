// Client proof used inside articles. Nothing here renders until the owner completes the checks in
// PORTFOLIO_APPROVAL_CHECKLIST.md (matched reports, client permission, approved wording).
//
// The brief refers to this client by name; the site deliberately does not. Do not add the client's
// name here unless the client has given written permission to be named.
//
// To publish: verify the figures against original reports, record the approval in
// docs/seo/content-inventory.csv, then set CASE_STUDY_APPROVED = true and rebuild.
export const CASE_STUDY_APPROVED = false

export const FEATURED_CASE = {
  label: 'Featured case (anonymised D2C fashion brand)',
  period: 'About 60 days',
  before: { rto: 'about 28–29%', roas: '1.5x' },
  after: { rto: 'about 15%', roas: '3.7x' },
  interventions: [
    'Restructured Meta Ads campaigns',
    'Improved advertising creatives',
    'Introduced COD verification',
    'Optimised courier allocation',
    'Modified the checkout process',
  ],
  qualification:
    'Founder-reported figures for one anonymised brand over roughly 60 days. They are not independently audited, the interventions ran together so their individual effects are not isolated, and they are not a prediction or guarantee of results for any other brand.',
}
