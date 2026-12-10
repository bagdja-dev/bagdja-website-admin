import { studioRequest, websitePath } from './client';

export interface WebsiteAnalyticsOverview {
  days: 7 | 30 | 90;
  summary: {
    pageViews: number;
    uniqueVisitors: number;
    ctaClicks: number;
  };
  daily: Array<{
    date: string;
    pageViews: number;
    uniqueVisitors: number;
    ctaClicks: number;
  }>;
  topPages: Array<{ label: string; count: number }>;
  topSources: Array<{ label: string; count: number }>;
  topCtas: Array<{ label: string; count: number }>;
  /** Jenis trafik yang dihitung di summary/daily/top*. */
  traffic: AnalyticsTraffic;
  /** Rincian kunjungan halaman per jenis (selalu dari semua trafik). */
  trafficSplit: {
    organic: number;
    internalDevice: number;
    internalNetwork: number;
  };
  viewer: AnalyticsViewer;
}

/** Semua, organik (bukan tim), atau internal (perangkat tim / jaringan Anda saat ini). */
export type AnalyticsTraffic = 'all' | 'organic' | 'internal';

export interface AnalyticsViewer {
  /** IP tersamar pengguna Studio saat ini, mis. `103.21.xxx.xxx`. */
  ipMasked: string | null;
  /** false bila server belum mengatur kunci pencocokan jaringan. */
  networkMatching: boolean;
}

export interface WebsiteAnalyticsVisit {
  createdAt: string;
  pagePath: string;
  source: string;
  ipMasked: string | null;
  internalDevice: boolean;
  yourNetwork: boolean;
}

export interface WebsiteAnalyticsRecentVisits {
  viewer: AnalyticsViewer;
  visits: WebsiteAnalyticsVisit[];
}

export function fetchWebsiteAnalytics(websiteId: string, days: 7 | 30 | 90, traffic: AnalyticsTraffic = 'all'): Promise<WebsiteAnalyticsOverview> {
  return studioRequest<WebsiteAnalyticsOverview>(`${websitePath(websiteId, '/analytics')}?days=${days}&traffic=${traffic}`);
}

/** 50 kunjungan terbaru dengan IP tersamar & penanda internal (admin+). */
export function fetchWebsiteRecentVisits(websiteId: string): Promise<WebsiteAnalyticsRecentVisits> {
  return studioRequest<WebsiteAnalyticsRecentVisits>(websitePath(websiteId, '/analytics/visits'));
}
