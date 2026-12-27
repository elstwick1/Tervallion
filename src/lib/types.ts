export const CATEGORIES = [
  'VENTURE', 'IP', 'PRODUCT', 'APPLICATION', 'PUBLISHING', 'CREATIVE', 'EDUCATION', 'OTHER'
] as const
export type Category = typeof CATEGORIES[number]

export const STAGES = [
  'IDEA', 'RESEARCH', 'VALIDATION', 'BUILD', 'BETA', 'LIVE', 'PAUSED', 'ARCHIVED'
] as const
export type Stage = typeof STAGES[number]

export const VISIBILITIES = ['PUBLIC', 'PRIVATE'] as const
export type Visibility = typeof VISIBILITIES[number]

export const RISK_LEVELS = ['LOW', 'MEDIUM', 'HIGH'] as const
export type RiskLevel = typeof RISK_LEVELS[number]

export const OWNERSHIP_STATUSES = [
  'UNVERIFIED', 'OWNERSHIP_REVIEW', 'DOCUMENTED', 'LICENSED', 'REGISTERED', 'BLOCKED'
] as const
export type OwnershipStatus = typeof OWNERSHIP_STATUSES[number]

export const DISCLOSURE_LEVELS = ['PUBLIC', 'INTERNAL', 'RESTRICTED'] as const
export type DisclosureLevel = typeof DISCLOSURE_LEVELS[number]

export const MILESTONE_STATUSES = ['OPEN', 'IN_PROGRESS', 'DONE', 'BLOCKED', 'CANCELLED'] as const
export type MilestoneStatus = typeof MILESTONE_STATUSES[number]

export const PRIORITIES = ['LOW', 'MEDIUM', 'HIGH'] as const

export const EVIDENCE_TYPES = [
  'CUSTOMER_INTERVIEW', 'MARKET_RESEARCH', 'COMPETITOR_ANALYSIS', 'USER_FEEDBACK',
  'PROTOTYPE_TEST', 'REVENUE_EVIDENCE', 'USAGE_DATA', 'PRODUCT_TEST', 'IP_DOCUMENTATION', 'OTHER'
] as const
export type EvidenceType = typeof EVIDENCE_TYPES[number]

export const EVIDENCE_CLASSES = ['FACT', 'OBSERVATION', 'HYPOTHESIS', 'UNVERIFIED', 'BLOCKED'] as const
export type EvidenceClass = typeof EVIDENCE_CLASSES[number]

export const INQUIRY_CATEGORIES = [
  'GENERAL', 'PARTNERSHIP', 'PRODUCT', 'LICENSING', 'COLLABORATION', 'SUPPORT', 'PRESS'
] as const

export const INQUIRY_STATUSES = ['NEW', 'REVIEWED', 'RESPONDED', 'CLOSED', 'SPAM'] as const

export type Venture = {
  id: number
  slug: string
  name: string
  category: Category
  summary: string
  problem: string | null
  target_audience: string | null
  value_proposition: string | null
  business_model: string | null
  offer: string | null
  stage: Stage
  visibility: Visibility
  owner: string | null
  current_milestone: string | null
  next_action: string | null
  main_blocker: string | null
  risk_level: RiskLevel
  external_link: string | null
  disclaimer: string | null
  archived: number
  created_at: string
  updated_at: string
}

export type Product = {
  id: number
  venture_id: number | null
  slug: string
  name: string
  summary: string
  problem: string | null
  solution: string | null
  benefits: string | null
  features: string | null
  audience: string | null
  use_cases: string | null
  access_link: string | null
  pricing_note: string | null
  faq: string | null
  status: Stage
  visibility: Visibility
  created_at: string
  updated_at: string
}

export type IpAsset = {
  id: number
  venture_id: number | null
  title: string
  asset_type: string
  creator: string | null
  ownership_status: OwnershipStatus
  rights_status: string | null
  source: string | null
  license_status: string | null
  registration_status: string | null
  disclosure_level: DisclosureLevel
  documentation_ref: string | null
  notes: string | null
  review_date: string | null
  created_at: string
  updated_at: string
}

export type Milestone = {
  id: number
  venture_id: number
  title: string
  priority: string
  target_date: string | null
  status: MilestoneStatus
  blocker: string | null
  completion_criteria: string | null
  owner: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type Evidence = {
  id: number
  venture_id: number | null
  type: EvidenceType
  title: string
  summary: string | null
  classification: EvidenceClass
  source_ref: string | null
  created_at: string
}

export type Inquiry = {
  id: number
  category: string
  name: string | null
  email: string
  message: string
  consent: number
  status: string
  created_at: string
}

export type Bindings = {
  DB: D1Database
  ADMIN_PASSWORD?: string
  SESSION_SECRET?: string
  ENVIRONMENT?: string
}
