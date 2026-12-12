'use client';

import { useEffect, useState } from 'react';

import { fetchAiDailyUsage, type AiAssistantStatus, type AiDailyUsageItem } from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';

import { Card, formatBytes } from './parts';

const PERIODS = [7, 30, 90] as const;
type Period = (typeof PERIODS)[number];
const DATE_FORMAT = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const NUMBER_FORMAT = new Intl.NumberFormat('id-ID');

function UsageMeter({ label, used, limit, display }: { label: string; used: number; limit: number; display: string }) {
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const tone = percent >= 100 ? 'bg-danger' : percent >= 80 ? 'bg-warning' : 'bg-primary';
  return (
    <div className="rounded-[14px] border border-default-200 bg-white p-4">
      <p className="text-sm text-default-600">{label}</p>
      <p className="mt-1 text-xl font-bold tabular-nums text-foreground">{display}</p>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-default-100"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-default-500">{percent}% terpakai</p>
    </div>
  );
}

export function UsageTab({ websiteId, status }: { websiteId: string; status: AiAssistantStatus }) {
  const [period, setPeriod] = useState<Period>(30);
  const [items, setItems] = useState<AiDailyUsageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchAiDailyUsage(websiteId, period)
      .then((result) => {
        if (cancelled) return;
        setItems(result.items);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(errorMessage(err, 'Gagal memuat pemakaian harian.'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [websiteId, period]);

  const { limits, usage } = status;
  const maxAsks = Math.max(1, ...items.map((item) => item.asks));
  const totalAsks = items.reduce((sum, item) => sum + item.asks, 0);

  return (
    <div className="flex flex-col gap-4">
      {usage ? (
        <section className="grid gap-3 sm:grid-cols-3">
          <UsageMeter
            label="Dokumen"
            used={usage.document_count}
            limit={limits.max_documents}
            display={`${NUMBER_FORMAT.format(usage.document_count)} / ${NUMBER_FORMAT.format(limits.max_documents)}`}
          />
          <UsageMeter
            label="Penyimpanan"
            used={usage.storage_bytes}
            limit={limits.max_storage_mb * 1024 * 1024}
            display={`${formatBytes(usage.storage_bytes)} / ${limits.max_storage_mb} MB`}
          />
          <UsageMeter
            label="Pertanyaan pengunjung hari ini"
            used={usage.asks_today}
            limit={limits.max_asks_per_day}
            display={`${NUMBER_FORMAT.format(usage.asks_today)} / ${NUMBER_FORMAT.format(limits.max_asks_per_day)}`}
          />
        </section>
      ) : (
        <Card>
          <p className="text-sm text-default-600">Data pemakaian sedang tidak tersedia. Coba muat ulang halaman sebentar lagi.</p>
        </Card>
      )}
      <p className="text-xs text-default-500">
        Batas mengikuti paket langganan pemilik website. Saat kuota pertanyaan harian habis, pengunjung menerima pesan fallback sampai
        besok. Perlu lebih banyak?{' '}
        <a href="/studio/subscription" className="font-semibold text-primary underline">
          Lihat paket
        </a>
      </p>

      <Card
        title="Pertanyaan pengunjung per hari"
        description={loading ? undefined : `${NUMBER_FORMAT.format(totalAsks)} pertanyaan dalam ${period} hari terakhir · tanggal UTC`}
        action={
          <div className="flex rounded-xl border border-default-200 bg-white p-1" aria-label="Rentang pemakaian">
            {PERIODS.map((days) => (
              <button
                key={days}
                type="button"
                onClick={() => setPeriod(days)}
                aria-pressed={period === days}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                  period === days ? 'bg-primary text-white' : 'text-default-600 hover:bg-default-100'
                }`}
              >
                {days} hari
              </button>
            ))}
          </div>
        }
      >
        {error ? (
          <p role="alert" className="py-8 text-center text-sm text-danger">
            {error}
          </p>
        ) : loading ? (
          <p className="py-12 text-center text-sm text-default-500">Memuat pemakaian…</p>
        ) : totalAsks === 0 ? (
          <p className="py-12 text-center text-sm text-default-500">Belum ada pertanyaan dari pengunjung pada rentang ini.</p>
        ) : (
          <div className="flex h-48 items-end gap-0.5 overflow-x-auto sm:gap-1">
            {items.map((item) => (
              <div key={item.date} className="flex h-full min-w-[6px] flex-1 flex-col items-center justify-end gap-1">
                <div className="flex h-36 w-full items-end rounded-t-sm bg-primary-50">
                  <div
                    className="w-full rounded-t-sm bg-primary"
                    style={{ height: `${Math.max(item.asks > 0 ? 4 : 0, (item.asks / maxAsks) * 100)}%` }}
                    title={`${item.date}: ${item.asks} pertanyaan`}
                  />
                </div>
                {period === 7 && (
                  <time dateTime={item.date} className="text-[10px] text-default-500 sm:text-xs">
                    {DATE_FORMAT.format(new Date(`${item.date}T00:00:00Z`))}
                  </time>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
