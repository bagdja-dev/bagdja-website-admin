'use client';

import { useCallback, useState, type ReactNode } from 'react';

import { fetchAiKnowledgeSync, syncAiKnowledge, type AiKnowledgeSyncModule } from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';
import { useHasModule } from '@/studio/stores/modules-store';
import { useHasMinRole } from '@/studio/stores/role';
import { useActiveWebsiteId } from '@/studio/stores/website-store';
import type { ToolbarAction } from '@/studio/ui/data-list/types';
import { Icon } from '@/studio/ui/icons';
import { useConfirm } from '@/studio/ui/primitives/ConfirmDialog';
import { notify } from '@/studio/ui/primitives/Toast';

/** Nama menu di kalimat dialog/toast. */
const MODULE_NOUN: Record<AiKnowledgeSyncModule, string> = {
  products: 'produk & jasa',
  faqs: 'FAQ',
  fulfillment_flows: 'alur layanan',
  company_profile: 'profil perusahaan',
  locations: 'lokasi',
  portfolio: 'portofolio',
};

const SYNC_LABEL = 'Kirim ke Asisten AI';

function formatSyncedAt(value: string): string {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export interface AiKnowledgeSyncControl {
  /** null = modul Asisten AI tidak aktif atau peran di bawah editor: tombol tidak ditampilkan. */
  action: ToolbarAction | null;
  busy: boolean;
  run: () => Promise<void>;
  dialog: ReactNode;
}

/**
 * Tombol "Kirim ke Asisten AI" di daftar Studio: data publik menu ini dikirim sebagai satu dokumen Markdown ke folder
 * `Otomatis` Asisten AI. Kiriman berikutnya mengganti dokumen yang sama, bukan menambah dokumen baru.
 */
export function useAiKnowledgeSync(module: AiKnowledgeSyncModule): AiKnowledgeSyncControl {
  const websiteId = useActiveWebsiteId();
  const hasModule = useHasModule('ai_assistant');
  const canEdit = useHasMinRole('editor');
  const { confirm, dialog } = useConfirm();
  const [busy, setBusy] = useState(false);
  const noun = MODULE_NOUN[module];

  const run = useCallback(async () => {
    if (!websiteId || busy) return;
    let last: string | null = null;
    let fileName = '';
    try {
      const { items } = await fetchAiKnowledgeSync(websiteId);
      const item = items.find((entry) => entry.module === module);
      fileName = item?.document_name ?? '';
      if (item?.synced_at) last = `Terakhir dikirim ${formatSyncedAt(item.synced_at)} (${item.item_count} item).`;
    } catch {
      // Riwayat hanya informasi; kirim tetap bisa dicoba.
    }
    const ok = await confirm({
      title: `Kirim ${noun} ke Asisten AI?`,
      description: (
        <span className="flex flex-col gap-2">
          <span>
            Data {noun} yang tampil di website (bahasa utama) disusun jadi dokumen{fileName ? ` ${fileName}` : ''} di folder
            Otomatis. Kalau dokumennya sudah ada, isinya diganti.
          </span>
          <span className="text-default-500">{last ?? 'Belum pernah dikirim.'}</span>
        </span>
      ),
      confirmLabel: 'Kirim',
    });
    if (!ok) return;
    setBusy(true);
    try {
      const result = await syncAiKnowledge(websiteId, module);
      if (result.status === 'unchanged') {
        notify.info('Tidak ada perubahan', `Data ${noun} sama dengan kiriman terakhir.`);
      } else if (result.status === 'removed') {
        notify.success('Dokumen dihapus', `Tidak ada lagi ${noun} yang tampil di website, jadi dokumennya dihapus dari Asisten AI.`);
      } else {
        notify.success(
          result.status === 'created' ? 'Terkirim ke Asisten AI' : 'Dokumen Asisten AI diperbarui',
          `${result.item_count} item di ${result.document_name}. Asisten AI bisa memakainya setelah selesai diindeks.`,
        );
      }
    } catch (err) {
      notify.error('Gagal mengirim ke Asisten AI.', errorMessage(err));
    } finally {
      setBusy(false);
    }
  }, [websiteId, busy, module, noun, confirm]);

  const visible = hasModule && canEdit && Boolean(websiteId);
  return {
    action: visible
      ? { key: 'ai-knowledge-sync', label: busy ? 'Mengirim…' : SYNC_LABEL, icon: 'sparkles', minRole: 'editor', onPress: () => void run() }
      : null,
    busy,
    run,
    dialog,
  };
}

/** Versi tombol untuk halaman yang tidak memakai DataListPage (Produk & Jasa, Identitas). */
export function AiKnowledgeSyncButton({ module, className }: { module: AiKnowledgeSyncModule; className: string }) {
  const sync = useAiKnowledgeSync(module);
  if (!sync.action) return null;
  return (
    <>
      <button type="button" onClick={() => void sync.run()} disabled={sync.busy} className={className}>
        <Icon name="sparkles" size={16} />
        {sync.busy ? 'Mengirim…' : SYNC_LABEL}
      </button>
      {sync.dialog}
    </>
  );
}
