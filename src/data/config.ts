export const businessConfig = {
  name: 'AlmoTrust',
  legalName: '[ALMO TRUST LEGAL NAME]',
  phone: '[ALMO TRUST PHONE]',
  email: '[ALMO TRUST EMAIL]',
  address: '[ALMO TRUST ADDRESS]',
  supportHours: '[VERIFIED SUPPORT HOURS]',
  partnerInformation: '[VERIFIED PARTNER INFORMATION]',
  website: 'https://www.almotrust.ca',
  quoteEndpoint: '', // Connect the production form API here.
} as const

export const claimsToVerify = [
  'Exact legal company name and Canadian jurisdiction',
  'Contact phone, email and office address',
  'Support availability and response-time commitments',
  'Processor, acquiring-bank and technology partnerships',
  'Exact terminal models currently offered and their specifications',
  'Security certifications that AlmoTrust is permitted to claim',
]
