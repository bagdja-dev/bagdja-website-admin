'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  fetchWebsiteAnalytics,
  fetchWebsiteRecentVisits,
  type AnalyticsTraffic,
  type WebsiteAnalyticsOverview,
  type WebsiteAnalyticsRecentVisits,
  type WebsiteAnalyticsVisit,
} from '@/studio/api/analytics';
import { errorMessage } from '@/studio/api/client';
import { hasMinRole } from '@/studio/lib/roles';
import { buildTenantWebUrl } from '@/studio/lib/template-preview';
import { useActiveRole, useActiveWebsite, useActiveWebsiteId } from '@/studio/stores/website-store';

const PERIODS = [7, 30, 90] as const;
type Period = (typeof PERIODS)[number];

const TRAFFIC_OPTIONS: Array<{ value: AnalyticsTraffic; label: string }> = [
  { value: 'organic', label: 'Organik' },
  { value: 'internal', label: 'Internal' },
  { value: 'all', label: 'Semua' },
];
/** Sama dengan TEAM_DEVICE_PARAM di renderer (components/website-analytics-tracker.tsx). */
const TEAM_DEVICE_PARAM = 'bagdja_team_device';
/** Pesan balasan dari popup penanda. Sama dengan TEAM_DEVICE_MESSAGE di renderer. */
const TEAM_DEVICE_MESSAGE = 'bagdja:team-device';
const TEAM_DEVICE_POPUP_FEATURES = 'popup,width=480,height=360';
const TIME_FORMAT = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const NUMBER_FORMAT = new Intl.NumberFormat('id-ID');
const DATE_FORMAT = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });

function SummaryCard({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <article className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-default-500">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">{NUMBER_FORMAT.format(value)}</p>
      <p className="mt-1 text-xs text-default-400">{note}</p>
    </article>
  );
}

function RankingList({ title, empty, rows }: { title: string; empty: string; rows: Array<{ label: string; count: number }> }) {
  return (
    <section className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      {rows.length ? (
        <ol className="mt-4 divide-y divide-default-100">
          {rows.map((row, index) => (
            <li key={`${row.label}-${index}`} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <span className="min-w-0 break-all text-sm text-default-700">{row.label}</span>
              <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{NUMBER_FORMAT.format(row.count)}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 text-sm text-default-500">{empty}</p>
      )}
    </section>
  );
}

function teamDeviceUrl(origin: string, mark: boolean): string {
  const url = new URL(origin);
  url.searchParams.set(TEAM_DEVICE_PARAM, mark ? '1' : '0');
  return url.toString();
}

function VisitBadge({ visit }: { visit: WebsiteAnalyticsVisit }) {
  if (visit.internalDevice) {
    return <span className="rounded-full bg-warning-100 px-2 py-0.5 text-xs font-semibold text-warning-700">Perangkat tim</span>;
  }
  if (visit.yourNetwork) {
    return <span className="rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-semibold text-secondary-700">Jaringan Anda</span>;
  }
  return <span className="rounded-full bg-success-100 px-2 py-0.5 text-xs font-semibold text-success-700">Organik</span>;
}

type TeamDeviceStatus = 'pending' | 'marked' | 'unmarked' | 'blocked';

const TEAM_DEVICE_STATUS_TEXT: Record<TeamDeviceStatus, string> = {
  pending: 'Menunggu jendela website…',
  marked: 'Perangkat ini ditandai ✓',
  unmarked: 'Tanda dihapus ✓',
  blocked: 'Browser memblokir penyimpanan lokal di website ini.',
};

function isTeamDeviceMessage(value: unknown): value is { type: string; value: '1' | '0'; ok: boolean } {
  if (!value || typeof value !== 'object') return false;
  const message = value as Record<string, unknown>;
  return message.type === TEAM_DEVICE_MESSAGE && (message.value === '1' || message.value === '0') && typeof message.ok === 'boolean';
}

/**
 * Penanda disimpan di localStorage domain website, jadi website harus dibuka di browser ini. Dibuka sebagai
 * popup kecil yang menutup sendiri setelah mengabari Studio lewat postMessage.
 */
function useTeamDeviceMarker(origins: Array<{ label: string; url: string }>) {
  const [statuses, setStatuses] = useState<Record<string, TeamDeviceStatus>>({});
  const originKeys = origins.map((origin) => new URL(origin.url).origin).join('|');

  useEffect(() => {
    const allowed = new Set(originKeys.split('|').filter(Boolean));
    const onMessage = (event: MessageEvent) => {
      if (!allowed.has(event.origin) || !isTeamDeviceMessage(event.data)) return;
      const status: TeamDeviceStatus = !event.data.ok ? 'blocked' : event.data.value === '1' ? 'marked' : 'unmarked';
      setStatuses((current) => ({ ...current, [event.origin]: status }));
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [originKeys]);

  const open = useCallback((originUrl: string, mark: boolean) => {
    const url = teamDeviceUrl(originUrl, mark);
    const popup = window.open(url, 'bagdja-team-device', TEAM_DEVICE_POPUP_FEATURES);
    if (!popup) {
      // Popup diblokir: tetap bisa lewat tab baru, website menampilkan pemberitahuannya sendiri.
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setStatuses((current) => ({ ...current, [new URL(originUrl).origin]: 'pending' }));
  }, []);

  return { statuses, open };
}

/** Penanda perangkat tim + rincian trafik internal/organik. */
function InternalTrafficPanel({ data, origins }: { data: WebsiteAnalyticsOverview | null; origins: Array<{ label: string; url: string }> }) {
  const split = data?.trafficSplit;
  const { statuses, open: openTeamDevice } = useTeamDeviceMarker(origins);
  return (
    <section className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-base font-bold text-foreground">Kunjungan tim vs organik</h2>
          <p className="mt-1 text-sm text-default-500">
            Kunjungan dihitung <strong>internal</strong> bila datang dari perangkat yang ditandai sebagai perangkat tim, atau dari jaringan yang sama
            dengan yang Anda pakai sekarang{data?.viewer.ipMasked ? ` (${data.viewer.ipMasked})` : ''}. Sisanya <strong>organik</strong>.
          </p>
          {data && !data.viewer.networkMatching && (
            <p className="mt-2 rounded-lg bg-warning-50 px-3 py-2 text-xs text-warning-700">
              Pencocokan jaringan belum aktif di server. Saat ini hanya penanda perangkat tim yang dipakai.
            </p>
          )}
        </div>
        {split && (
          <dl className="grid shrink-0 grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-success-50 px-3 py-2">
              <dt className="text-xs text-success-700">Organik</dt>
              <dd className="text-lg font-bold tabular-nums text-success-800">{NUMBER_FORMAT.format(split.organic)}</dd>
            </div>
            <div className="rounded-xl bg-warning-50 px-3 py-2">
              <dt className="text-xs text-warning-700">Perangkat tim</dt>
              <dd className="text-lg font-bold tabular-nums text-warning-800">{NUMBER_FORMAT.format(split.internalDevice)}</dd>
            </div>
            <div className="rounded-xl bg-secondary-50 px-3 py-2">
              <dt className="text-xs text-secondary-700">Jaringan Anda</dt>
              <dd className="text-lg font-bold tabular-nums text-secondary-800">{NUMBER_FORMAT.format(split.internalNetwork)}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="mt-5 border-t border-default-100 pt-4">
        <p className="text-sm font-semibold text-default-700">Tandai perangkat ini sebagai perangkat tim</p>
        <p className="mt-1 text-xs text-default-500">
          Klik sekali di setiap HP, laptop, dan browser yang Anda pakai untuk membuka website. Jendela kecil website akan terbuka sebentar
          lalu menutup sendiri. Kunjungan dari browser itu akan selalu dihitung internal, di jaringan mana pun. Penanda disimpan per alamat
          website.
        </p>
        <div className="mt-3 flex flex-col gap-2">
          {origins.map((origin) => {
            const status = statuses[new URL(origin.url).origin];
            return (
              <div key={origin.url} className="flex flex-wrap items-center gap-2">
                <span className="min-w-0 truncate text-xs text-default-600">{origin.label}</span>
                <button
                  type="button"
                  onClick={() => openTeamDevice(origin.url, true)}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                >
                  Tandai perangkat ini
                </button>
                <button
                  type="button"
                  onClick={() => openTeamDevice(origin.url, false)}
                  className="rounded-lg border border-default-200 px-3 py-1.5 text-xs font-semibold text-default-600 hover:bg-default-100"
                >
                  Hapus tanda
                </button>
                {status && (
                  <span
                    role="status"
                    className={`text-xs ${status === 'blocked' ? 'text-danger-600' : status === 'pending' ? 'text-default-400' : 'text-success-700'}`}
                  >
                    {TEAM_DEVICE_STATUS_TEXT[status]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RecentVisits({ data, loading, error }: { data: WebsiteAnalyticsRecentVisits | null; loading: boolean; error: string | null }) {
  return (
    <section className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm">
      <h2 className="text-base font-bold text-foreground">Kunjungan terbaru</h2>
      <p className="mt-1 text-xs text-default-500">
        50 kunjungan halaman terakhir. IP ditampilkan tersamar. Kunjungan sebelum fitur ini aktif tidak punya data IP.
      </p>
      {error ? (
        <p className="mt-4 text-sm text-danger-600">{error}</p>
      ) : loading ? (
        <p className="py-8 text-center text-sm text-default-500">Memuat kunjungan…</p>
      ) : data?.visits.length ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-default-500">
              <tr>
                <th className="py-2 pr-3 font-semibold">Waktu</th>
                <th className="py-2 pr-3 font-semibold">Halaman</th>
                <th className="py-2 pr-3 font-semibold">Sumber</th>
                <th className="py-2 pr-3 font-semibold">IP</th>
                <th className="py-2 font-semibold">Jenis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-default-100">
              {data.visits.map((visit, index) => (
                <tr key={`${visit.createdAt}-${index}`}>
                  <td className="whitespace-nowrap py-2 pr-3 tabular-nums text-default-600">{TIME_FORMAT.format(new Date(visit.createdAt))}</td>
                  <td className="max-w-[220px] truncate py-2 pr-3 text-default-700" title={visit.pagePath}>{visit.pagePath}</td>
                  <td className="py-2 pr-3 text-default-600">{visit.source}</td>
                  <td className="whitespace-nowrap py-2 pr-3 font-mono text-xs text-default-600">{visit.ipMasked ?? '—'}</td>
                  <td className="py-2"><VisitBadge visit={visit} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-default-500">Belum ada kunjungan yang tercatat.</p>
      )}
    </section>
  );
}

export default function AnalyticsPage() {
  const websiteId = useActiveWebsiteId();
  const website = useActiveWebsite()?.website ?? null;
  const canSeeVisits = hasMinRole(useActiveRole(), 'admin');
  const [period, setPeriod] = useState<Period>(7);
  const [traffic, setTraffic] = useState<AnalyticsTraffic>('organic');
  const [visits, setVisits] = useState<WebsiteAnalyticsRecentVisits | null>(null);
  const [visitsLoading, setVisitsLoading] = useState(false);
  const [visitsError, setVisitsError] = useState<string | null>(null);
  const [data, setData] = useState<WebsiteAnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestSequence = useRef(0);

  const load = useCallback(async () => {
    const sequence = ++requestSequence.current;
    if (!websiteId) {
      setData(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const overview = await fetchWebsiteAnalytics(websiteId, period, traffic);
      if (sequence === requestSequence.current) setData(overview);
    } catch (loadError) {
      if (sequence === requestSequence.current) {
        setError(errorMessage(loadError, 'Gagal memuat statistik website.'));
      }
    } finally {
      if (sequence === requestSequence.current) setLoading(false);
    }
  }, [period, traffic, websiteId]);

  const loadVisits = useCallback(async () => {
    if (!websiteId || !canSeeVisits) {
      setVisits(null);
      return;
    }
    setVisitsLoading(true);
    setVisitsError(null);
    try {
      setVisits(await fetchWebsiteRecentVisits(websiteId));
    } catch (loadError) {
      setVisitsError(errorMessage(loadError, 'Gagal memuat kunjungan terbaru.'));
    } finally {
      setVisitsLoading(false);
    }
  }, [canSeeVisits, websiteId]);

  useEffect(() => {
    void loadVisits();
  }, [loadVisits]);

  const origins: Array<{ label: string; url: string }> = [];
  if (website) {
    const platformUrl = buildTenantWebUrl(website.slug);
    origins.push({ label: platformUrl.replace(/^https?:\/\//, ''), url: platformUrl });
    if (website.domain && website.domain_verified_at) {
      const domain = website.domain.trim().toLowerCase();
      origins.push({ label: domain, url: `https://${domain}` });
    }
  }

  useEffect(() => {
    void load();
    return () => {
      requestSequence.current += 1;
    };
  }, [load]);

  const maxPageViews = Math.max(1, ...(data?.daily.map((day) => day.pageViews) ?? []));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Statistik Website</h1>
          <p className="mt-1 max-w-2xl text-sm text-default-500">
            Pantau kunjungan, halaman populer, sumber trafik, dan klik tombol penting. Kunjungan tim dipisahkan dari pengunjung organik.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 self-start">
          <div className="flex rounded-xl border border-default-200 bg-white p-1" aria-label="Jenis trafik">
            {TRAFFIC_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setTraffic(option.value)}
                aria-pressed={traffic === option.value}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${traffic === option.value ? 'bg-primary text-white' : 'text-default-600 hover:bg-default-100'}`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-xl border border-default-200 bg-white p-1" aria-label="Rentang statistik">
            {PERIODS.map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => setPeriod(days)}
                aria-pressed={period === days}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${period === days ? 'bg-primary text-white' : 'text-default-600 hover:bg-default-100'}`}
              >
                {days} hari
              </button>
            ))}
          </div>
        </div>
      </header>

      {error ? (
        <section role="alert" className="rounded-xl border border-danger-200 bg-danger-50 p-4 text-sm text-danger-700">
          <p>{error}</p>
          <button type="button" onClick={() => void load()} className="mt-3 font-semibold underline">Coba lagi</button>
        </section>
      ) : (
        <>
          <InternalTrafficPanel data={data} origins={origins} />

          <section className="grid gap-3 sm:grid-cols-3">
            <SummaryCard label="Kunjungan halaman" value={data?.summary.pageViews ?? 0} note={`Total ${period} hari terakhir`} />
            <SummaryCard label="Pengunjung unik (perkiraan)" value={data?.summary.uniqueVisitors ?? 0} note="Dihitung dari ID sesi sementara" />
            <SummaryCard label="Klik tombol penting" value={data?.summary.ctaClicks ?? 0} note="Pesan, WhatsApp, booking, dan CTA lain" />
          </section>

          <section className="rounded-2xl border border-default-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-base font-bold text-foreground">Tren kunjungan</h2>
              <p className="text-xs text-default-400">Tanggal menggunakan zona waktu UTC</p>
            </div>
            {loading ? (
              <p className="py-12 text-center text-sm text-default-500">Memuat statistik…</p>
            ) : data?.daily.some((day) => day.pageViews > 0) ? (
              <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2">
                {data.daily.map((day) => (
                  <div key={day.date} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[10px] tabular-nums text-default-500">
                      {day.pageViews ? NUMBER_FORMAT.format(day.pageViews) : ''}
                    </span>
                    <div className="flex h-32 w-full items-end rounded-t-md bg-primary-50">
                      <div
                        className="w-full rounded-t-md bg-primary transition-[height]"
                        style={{ height: `${Math.max(day.pageViews > 0 ? 5 : 0, (day.pageViews / maxPageViews) * 100)}%` }}
                        title={`${day.date}: ${day.pageViews} kunjungan`}
                      />
                    </div>
                    <time dateTime={day.date} className="text-[10px] text-default-500 sm:text-xs">
                      {DATE_FORMAT.format(new Date(`${day.date}T00:00:00Z`))}
                    </time>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-default-500">
                Belum ada data kunjungan untuk rentang ini. Statistik akan muncul setelah website menerima kunjungan.
              </p>
            )}
          </section>

          <section className="grid gap-4 lg:grid-cols-3">
            <RankingList title="Halaman populer" empty="Belum ada halaman yang tercatat." rows={data?.topPages ?? []} />
            <RankingList title="Sumber kunjungan" empty="Belum ada sumber kunjungan yang tercatat." rows={data?.topSources ?? []} />
            <RankingList title="Klik CTA terbanyak" empty="Belum ada klik CTA yang tercatat." rows={data?.topCtas ?? []} />
          </section>

          {canSeeVisits && <RecentVisits data={visits} loading={visitsLoading} error={visitsError} />}

          <p className="text-xs leading-relaxed text-default-400">
            Statistik memakai ID sesi acak sementara. Alamat IP lengkap dan user-agent tidak disimpan: yang disimpan hanya IP tersamar (mis. 103.21.xxx.xxx)
            dan sidik jaringan terenkripsi untuk memisahkan kunjungan tim dari organik. Data dihapus otomatis setelah 180 hari. Pengunjung yang memblokir
            penyimpanan browser mungkin dihitung sebagai beberapa sesi.
          </p>
        </>
      )}
    </main>
  );
}
