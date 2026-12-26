// The platform team's sales screens (G2, D-193): the same admin RPCs as the web admin
// (apps/web/src/app/admin/{leads,funnel,vendors}), so the two cannot drift. Every one of them starts
// with private.require_admin(); the app only decides what to show.
import type { DietType, Enums, KitchenStatus, MealSlot } from '@tiffin/db';
import { t } from '@/i18n';
import type { Flags } from './flags';

export type LeadStatus = Enums<'lead_status'>;
export type LeadSource = Enums<'lead_source'>;
export type VendorAppStatus = Enums<'vendor_app_status'>;

export const LEAD_STATUSES: readonly LeadStatus[] = ['new', 'qualifying', 'qualified', 'matched', 'trial', 'converted', 'renewed', 'waitlist', 'lost'];
export const LEAD_SOURCES: readonly LeadSource[] = ['whatsapp', 'website', 'google_ads', 'instagram', 'justdial', 'call', 'referral', 'sulekha', 'other'];
export const VENDOR_STATUSES: readonly VendorAppStatus[] = ['new', 'contacted', 'onboarding', 'live', 'rejected'];
/** Lead statuses after a kitchen took the lead: matching and placing stop there (as on the web). */
export const PLACED: readonly LeadStatus[] = ['trial', 'converted', 'renewed'];

export const statusLabel = (s: LeadStatus) => t(`lead.status.${s}`);
export const sourceLabel = (s: LeadSource | string) => t(`lead.source.${s}`);
export const vendorStatusLabel = (s: VendorAppStatus) => t(`vendor.status.${s}`);

export type Tone = 'gray' | 'green' | 'amber' | 'red' | 'blue';
export const LEAD_TONE: Record<LeadStatus, Tone> = {
  new: 'gray', qualifying: 'gray', qualified: 'blue', matched: 'blue', trial: 'amber', converted: 'green', renewed: 'green',
  waitlist: 'amber', lost: 'red',
};
export const VENDOR_TONE: Record<VendorAppStatus, Tone> = { new: 'blue', contacted: 'gray', onboarding: 'amber', live: 'green', rejected: 'red' };

/** Which platform screens a phase shows (same rules as the web admin menu, D-180). */
export const showLeads = (f: Flags) => f.marketplace || f.growth;
export const showVendors = (f: Flags) => f.growth;
export const showPosters = (f: Flags) => f.marketplace || f.growth;

export type AdminLeadRow = {
  id: string;
  name: string | null;
  phone: string; // masked; admin_reveal_lead_phone shows it (logged)
  source: LeadSource;
  campaign: string | null;
  status: LeadStatus;
  area: string | null;
  slots: MealSlot[] | null;
  diet: DietType | null;
  budget_per_meal_paise: number | null;
  start_date: string | null;
  whatsapp_opt_in: boolean;
  chosen_kitchen: string | null;
  matches: number;
  created_at: string;
  updated_at: string;
  notes: string | null;
  lost_reason: string | null;
};

export type NearbyKitchen = { kitchen_id: string; name: string; status: KitchenStatus; distance_km: number; radius_km: number };
export type ShortlistKitchen = {
  kitchen_id: string; name: string; area: string | null; distance_km: number; plan_name: string; price_per_meal_paise: number;
  rating: number | null; reviews: number;
};

export type AdminLeadDetail = AdminLeadRow & {
  language: string;
  address_text: string | null;
  lat: number | null;
  lng: number | null;
  consent_at: string | null;
  chosen_kitchen_id: string | null;
  customer_id: string | null;
  kitchens: ShortlistKitchen[];
  events: { event: string; detail: Record<string, unknown> | null; at: string }[];
  nearby: NearbyKitchen[];
};

/** What admin_assign_lead returns: the trial to send the customer. */
export type LeadChoice = {
  customer_id: string; kitchen_name: string; plan_name: string; trial_meals: number; trial_amount_paise: number; portal_token: string | null;
};

export type FunnelRow = {
  source: LeadSource; campaign: string; leads: number; qualified: number; matched: number; chose: number; trial: number;
  converted: number; renewed: number; waitlist: number; lost: number;
};
export type DemandGap = {
  area: string; waiting: number; lunch: number; dinner: number; nearest_kitchen: string | null; nearest_km: number | null;
  open_applications: number;
};

export type VendorApplication = {
  id: string; name: string; phone: string; kitchen_name: string | null; area: string | null; subscribers_estimate: number | null;
  fssai_no: string | null; source: LeadSource; campaign: string | null; status: VendorAppStatus; kitchen_id: string | null;
  kitchen_slug: string | null; notes: string | null; nudges: number; created_at: string; demand_nearby: number;
  checklist: { key: string; done: boolean }[] | null;
};

/** The parts of platform_metrics() the platform home shows. */
export type PlatformMetrics = {
  kitchens?: { total: number; active: number };
  last_7_days?: { leads: number; vendor_applications: number };
  open?: { escalated_complaints: number; vendor_applications: number; waitlisted_leads: number };
};

/** One timeline line, like the web lead page. */
export function eventText(e: { event: string; detail: Record<string, unknown> | null }): string {
  const key = `lead.event.${e.event}`;
  const named = t(key);
  const base = named !== key ? named : e.event.startsWith('status_')
    ? t('lead.event.status', { status: statusLabel(e.event.slice(7) as LeadStatus) })
    : e.event;
  const d = e.detail ?? {};
  const extra = [
    e.event === 'matched' && typeof d.kitchens === 'number' ? String(d.kitchens) : null,
    typeof d.meals === 'number' ? String(d.meals) : null,
    typeof d.reason === 'string' && d.reason ? `“${d.reason}”` : null,
    typeof d.channel === 'string' ? d.channel : null,
    e.event === 'created' && typeof d.source === 'string' ? `${sourceLabel(d.source)}${typeof d.campaign === 'string' && d.campaign ? ` / ${d.campaign}` : ''}` : null,
  ].filter(Boolean);
  return extra.length ? `${base} · ${extra.join(' · ')}` : base;
}

/** "62%" stage to stage, or a dash with nothing to divide. */
export const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : '—');
