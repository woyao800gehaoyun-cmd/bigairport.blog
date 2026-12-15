export interface AirportPackage {
  name: string;
  price: string;
  traffic: string;
  period: string;
  billing: string;
  recommended?: boolean;
}

export interface AirportBrand {
  slug: string;
  name: string;
  archive_code: string;
  logo: string;
  tagline: string;
  description: string;
  official_url: string;
  register_url: string;
  promo_code?: string;
  pricing: string;
  featured_plan: string;
  packages: AirportPackage[];
  traffic: string;
  traffic_period: string;
  billing_type: string[];
  route_type: string[];
  protocols: string[];
  clients: string[];
  ip_type: string[];
  advantages: string[];
  limitations: string[];
  audience: string[];
  evidence_sources: string[];
  verification_status: string;
  last_verified: string;
  updated_at: string;
  display_order: number;
  promotion_status: string;
  ranking_reason?: string;
  cta_enabled: boolean;
  review_slug?: string;
}

const airportModules = import.meta.glob<AirportBrand>('../data/airports/*.json', {
  eager: true,
  import: 'default',
});

export function getAllAirports(): AirportBrand[] {
  return Object.values(airportModules).sort((a, b) => a.display_order - b.display_order);
}

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return getAllAirports().find((item) => item.slug === slug);
}

export function getAirportsByBilling(billing: string): AirportBrand[] {
  return getAllAirports().filter((item) => item.billing_type.includes(billing));
}
