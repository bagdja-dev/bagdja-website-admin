'use client';

import { Button } from '@heroui/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { fetchAiAssistant, updateAiAssistantSettings, type AiAssistantStatus } from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';
import { StatusPill } from '@/studio/features/settings/parts';
import { hasMinRole } from '@/studio/lib/roles';
import { useActiveRole, useActiveWebsite } from '@/studio/stores/website-store';
import { PageHeader } from '@/studio/ui/primitives/PageHeader';
import { StatusScreen } from '@/studio/ui/primitives/StatusScreen';
import { notify } from '@/studio/ui/primitives/Toast';
import { NavIcon } from '@/studio/ui/shell/nav-icons';

import { AskTab } from './AskTab';
import { DocumentsTab } from './DocumentsTab';
import { SettingsTab } from './SettingsTab';
import { UsageTab } from './UsageTab';

type AiTab = 'documents' | 'ask' | 'settings' | 'usage';

const TABS: { key: AiTab; label: string }[] = [
  { key: 'documents', label: 'Dokumen' },
  { key: 'ask', label: 'Uji Tanya' },
  { key: 'settings', label: 'Pengaturan' },
  { key: 'usage', label: 'Pemakaian' },
];

const TITLE = 'Asisten AI';
const DESCRIPTION = 'Chat AI di website yang menjawab pengunjung dari dokumen Anda, 24 jam.';
const ICON = <NavIcon name="ai_assistant" size={28} />;

/** Asisten AI website (knowledge-service Fase 2.5). `?tab=documents|ask|settings|usage`, bawaan documents. */
export function AiAssistantPage() {
  const active = useActiveWebsite();
  const role = useActiveRole();
  const websiteId = active?.website.id ?? null;
  const [tab, setTab] = useState<AiTab>('documents');
  const [status, setStatus] = useState<AiAssistantStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preparing, setPreparing] = useState(false);
  const requestSeq = useRef(0);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('tab');
    const match = TABS.find((t) => t.key === requested);
    if (match) setTab(match.key);
  }, []);

  const selectTab = (key: AiTab): void => {
    setTab(key);
    const url = new URL(window.location.href);
    url.searchParams.set('tab', key);
    window.history.replaceState(null, '', url.toString());
  };

  const load = useCallback(async () => {
    if (!websiteId) return;
    const seq = ++requestSeq.current;
    try {
      const next = await fetchAiAssistant(websiteId);
      if (seq !== requestSeq.current) return;
      setStatus(next);
      setError(null);
    } catch (err) {
      if (seq === requestSeq.current) setError(errorMessage(err, 'Gagal memuat Asisten AI.'));
    }
  }, [websiteId]);

  useEffect(() => {
    setStatus(null);
    void load();
  }, [load]);

  /** Menyiapkan folder tanpa menampilkan widget: dokumen bisa diunggah & diuji dulu. */
  const prepare = async (): Promise<void> => {
    if (!websiteId) return;
    setPreparing(true);
    try {
      setStatus(await updateAiAssistantSettings(websiteId, {}));
      notify.success('Asisten AI siap.', 'Unggah dokumen, uji jawabannya, lalu tampilkan di website.');
    } catch (err) {
      notify.error('Gagal menyiapkan Asisten AI.', errorMessage(err));
    } finally {
      setPreparing(false);
    }
  };

  if (!active || !websiteId) return null;

  if (error && !status) {
    return (
      <>
        <PageHeader title={TITLE} />
        <StatusScreen icon={ICON} title="Asisten AI tidak bisa dimuat." description={error} />
        <div className="mt-4 flex justify-center">
          <Button variant="bordered" onPress={() => void load()}>
            Coba lagi
          </Button>
        </div>
      </>
    );
  }

  if (!status) {
    return (
      <>
        <PageHeader title={TITLE} description={DESCRIPTION} />
        <p className="py-16 text-center text-sm text-default-500">Memuat Asisten AI…</p>
      </>
    );
  }

  if (!status.configured) {
    return (
      <>
        <PageHeader title={TITLE} description={DESCRIPTION} />
        <StatusScreen icon={ICON} title="Asisten AI belum tersedia." description="Fitur ini sedang disiapkan di server. Coba lagi nanti." />
      </>
    );
  }

  if (!status.limits.allowed) {
    return (
      <>
        <PageHeader title={TITLE} description={DESCRIPTION} />
        <StatusScreen
          icon={ICON}
          title="Paket Anda belum termasuk Asisten AI."
          description="Upgrade paket untuk memasang chat AI yang menjawab pengunjung dari dokumen toko Anda."
          actions={role === 'owner' ? [{ label: 'Lihat paket', href: '/studio/subscription' }] : []}
          note={role === 'owner' ? undefined : 'Minta pemilik website untuk upgrade paket.'}
        />
      </>
    );
  }

  if (!status.initialized) {
    const isAdmin = hasMinRole(role, 'admin');
    return (
      <>
        <PageHeader title={TITLE} description={DESCRIPTION} />
        <StatusScreen
          icon={ICON}
          title="Pasang asisten yang menjawab pengunjung dari dokumen Anda."
          description={
            <ol className="mx-auto mt-2 max-w-md list-decimal pl-5 text-left text-sm text-default-600">
              <li>Unggah menu, daftar harga, FAQ, atau kebijakan toko (PDF, DOCX, TXT).</li>
              <li>Uji pertanyaan di Studio sampai jawabannya pas.</li>
              <li>Tampilkan tombol chat di website. Paket Anda: {status.limits.max_documents} dokumen, {status.limits.max_asks_per_day} pertanyaan/hari.</li>
            </ol>
          }
          note={isAdmin ? undefined : 'Minta admin website untuk menyiapkan Asisten AI.'}
        />
        {isAdmin && (
          <div className="mt-4 flex justify-center">
            <Button color="primary" isLoading={preparing} onPress={() => void prepare()}>
              Siapkan Asisten AI
            </Button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={TITLE}
        description={DESCRIPTION}
        actions={status.is_enabled ? <StatusPill tone="success">Tampil di website</StatusPill> : <StatusPill tone="neutral">Belum tampil</StatusPill>}
      />
      <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-default-200">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => selectTab(t.key)}
            className={`min-h-[40px] shrink-0 border-b-2 px-4 text-sm font-medium transition-colors ${
              tab === t.key ? 'border-primary text-primary' : 'border-transparent text-default-500 hover:bg-default-50 hover:text-default-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-2 max-w-[1200px]">
        {tab === 'documents' && <DocumentsTab websiteId={websiteId} status={status} onChanged={() => void load()} />}
        {tab === 'ask' && <AskTab websiteId={websiteId} suggestions={status.settings.suggested_questions} />}
        {tab === 'settings' && <SettingsTab websiteId={websiteId} website={active.website} status={status} onStatus={setStatus} />}
        {tab === 'usage' && <UsageTab websiteId={websiteId} status={status} />}
      </div>
    </div>
  );
}
