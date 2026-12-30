// Single source of truth for plans, pricing and trial rules.
// No other file may hardcode a price number.

export const PLANS = [
  {
    id: "basic",
    name: "Basic",
    stripePriceIdMonthly: process.env.STRIPE_PRICE_BASIC_MONTHLY,
    stripePriceIdYearly: process.env.STRIPE_PRICE_BASIC_YEARLY,
    monthly: 49,
    yearly: 39,
    maxUsers: 2,
    maxClients: 500,
    description: "Pentru tehnicieni independenți și saloane de 1–2 persoane",
    features: [
      "Până la 2 utilizatori",
      "Calendar și programare online",
      "Fișe cliente (până la 500)",
      "Confirmări și reamintiri pe email",
      "Rapoarte de bază",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    stripePriceIdMonthly: process.env.STRIPE_PRICE_PRO_MONTHLY,
    stripePriceIdYearly: process.env.STRIPE_PRICE_PRO_YEARLY,
    monthly: 99,
    yearly: 79,
    maxUsers: 10,
    maxClients: null,
    highlighted: true,
    description: "Pentru saloane cu echipă care vor control complet",
    features: [
      "Până la 10 utilizatori",
      "Tot din Basic",
      "Stocuri cu consum automat pe servicii",
      "Încasări, cheltuieli și închiderea zilei",
      "Comisioane calculate automat",
      "Program de loialitate și recenzii",
      "Cliente nelimitate",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    stripePriceIdMonthly: process.env.STRIPE_PRICE_PREMIUM_MONTHLY,
    stripePriceIdYearly: process.env.STRIPE_PRICE_PREMIUM_YEARLY,
    monthly: 199,
    yearly: 159,
    // P20: preț pe cerere pe site-ul public; monthly/yearly rămân pentru
    // Stripe și aplicație, dar nu se afișează în cardurile de marketing.
    priceOnRequest: true,
    maxUsers: null,
    maxClients: null,
    description: "Pentru saloane mari și lanțuri în creștere",
    features: [
      "Utilizatori nelimitați",
      "Tot din Pro",
      "Export pentru contabilitate",
      "Configurare asistată de echipa ASESOR",
      "Suport prioritar telefonic",
    ],
    comingSoon: ["Mai multe locații", "Mesaje SMS și WhatsApp"],
  },
] as const

export type PlanId = (typeof PLANS)[number]["id"]

export type BillingInterval = "month" | "year"

export function isPlanId(value: unknown): value is PlanId {
  return PLANS.some((p) => p.id === value)
}

export function getPlan(id: string | null | undefined) {
  return PLANS.find((p) => p.id === id) ?? PLANS[0]
}

// Modules that are not part of every plan. The minimum plan per module is the
// single source for page gates, action gates and the upgrade screen copy.
export type FeatureKey = "stocuri" | "financiar" | "loialitate"

export const FEATURE_MIN_PLAN: Record<FeatureKey, PlanId> = {
  stocuri: "pro",
  financiar: "pro",
  loialitate: "pro",
}

export const FEATURE_LABEL: Record<FeatureKey, string> = {
  stocuri: "Stocuri",
  financiar: "Financiar",
  loialitate: "Loialitate și recenzii",
}

const PLAN_RANK: Record<PlanId, number> = { basic: 0, pro: 1, premium: 2 }

export function planAllows(plan: string | null | undefined, feature: FeatureKey): boolean {
  return PLAN_RANK[getPlan(plan).id] >= PLAN_RANK[FEATURE_MIN_PLAN[feature]]
}

/** Stripe price id for a plan/interval, read from env at call time. */
export function getStripePriceId(plan: PlanId, interval: BillingInterval): string | null {
  const p = getPlan(plan)
  const id = interval === "year" ? p.stripePriceIdYearly : p.stripePriceIdMonthly
  return id && id.trim().length > 0 ? id : null
}

/** Reverse lookup used by the webhook: price id → plan + interval. */
export function planFromStripePriceId(priceId: string | null | undefined): { plan: PlanId; interval: BillingInterval } | null {
  if (!priceId) return null
  for (const p of PLANS) {
    if (p.stripePriceIdMonthly === priceId) return { plan: p.id, interval: "month" }
    if (p.stripePriceIdYearly === priceId) return { plan: p.id, interval: "year" }
  }
  return null
}

export const TRIAL_DAYS = 14
export const TRIAL_REQUIRES_CARD = true
export const SHOW_YEARLY = false

export function formatPlanPrice(n: number): string {
  return `${n} lei`
}

type MatrixCell = "inclus" | "—" | (string & {})

export interface FeatureMatrixRow {
  feature: string
  basic: MatrixCell
  pro: MatrixCell
  premium: MatrixCell
}

export const FEATURE_MATRIX: FeatureMatrixRow[] = [
  { feature: "Utilizatori", basic: "2", pro: "10", premium: "nelimitați" },
  { feature: "Fișe cliente", basic: "500", pro: "nelimitat", premium: "nelimitat" },
  { feature: "Calendar și programare online", basic: "inclus", pro: "inclus", premium: "inclus" },
  { feature: "Confirmări și reamintiri pe email", basic: "inclus", pro: "inclus", premium: "inclus" },
  { feature: "Stocuri cu consum automat", basic: "—", pro: "inclus", premium: "inclus" },
  { feature: "Încasări, cheltuieli și închiderea zilei", basic: "—", pro: "inclus", premium: "inclus" },
  { feature: "Comisioane", basic: "—", pro: "inclus", premium: "inclus" },
  { feature: "Loialitate și recenzii", basic: "—", pro: "inclus", premium: "inclus" },
  { feature: "Export pentru contabilitate", basic: "—", pro: "—", premium: "inclus" },
  { feature: "Configurare asistată", basic: "—", pro: "—", premium: "inclus" },
  { feature: "Suport", basic: "email", pro: "email prioritar", premium: "telefonic prioritar" },
]
