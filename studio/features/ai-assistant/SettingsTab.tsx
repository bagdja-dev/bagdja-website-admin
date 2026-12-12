'use client';

import { Button, Input, Radio, RadioGroup, Switch, Textarea } from '@heroui/react';
import { useEffect, useMemo, useState } from 'react';

import {
  disableAiAssistant,
  enableAiAssistant,
  updateAiAssistantSettings,
  type AiAssistantStatus,
  type AiWidgetPosition,
} from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';
import type { WebsiteDto } from '@/studio/api/types';
import { useHasMinRole } from '@/studio/stores/role';
import { Icon } from '@/studio/ui/icons';
import { useConfirm } from '@/studio/ui/primitives/ConfirmDialog';
import { notify } from '@/studio/ui/primitives/Toast';

import { Card } from './parts';

/** Batas sama dengan UpdateAiAssistantSettingsDto di website-api. */
const MAX_TITLE = 60;
const MAX_MESSAGE = 500;
const MAX_PERSONA = 2000;
const MAX_SUGGESTIONS = 5;
const MAX_SUGGESTION = 120;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const FALLBACK_COLOR = '#2563eb';

interface FormState {
  title: string;
  welcome_message: string;
  suggested_questions: string[];
  system_prompt: string;
  fallback_message: string;
  primary_color: string;
  position: AiWidgetPosition;
}

function themeAccent(website: WebsiteDto): string | null {
  const accent = website.theme?.colors?.accent;
  return accent && HEX_COLOR.test(accent) ? accent : null;
}

function toForm(status: AiAssistantStatus, website: WebsiteDto): FormState {
  const settings = status.settings;
  return {
    title: settings.title ?? '',
    welcome_message: settings.welcome_message ?? '',
    suggested_questions: settings.suggested_questions.length ? [...settings.suggested_questions] : [''],
    system_prompt: settings.system_prompt ?? '',
    fallback_message: settings.fallback_message ?? '',
    primary_color: settings.primary_color ?? themeAccent(website) ?? '',
    position: settings.position,
  };
}

function WidgetPreview({ form, websiteName }: { form: FormState; websiteName: string }) {
  const color = HEX_COLOR.test(form.primary_color) ? form.primary_color : FALLBACK_COLOR;
  const suggestions = form.suggested_questions.map((q) => q.trim()).filter(Boolean);
  const left = form.position === 'bottom-left';
  return (
    <div className="relative h-[420px] overflow-hidden rounded-[12px] border border-default-200 bg-default-50" aria-label="Pratinjau widget">
      <div className={`absolute bottom-20 w-[260px] max-w-[calc(100%-24px)] overflow-hidden rounded-[14px] bg-white shadow-lg ${left ? 'left-3' : 'right-3'}`}>
        <div className="px-4 py-3 text-sm font-bold text-white" style={{ backgroundColor: color }}>
          {form.title.trim() || websiteName}
        </div>
        <div className="flex flex-col gap-2 p-3">
          <div className="max-w-[85%] rounded-[12px] rounded-tl-sm bg-default-100 px-3 py-2 text-xs text-foreground">
            {form.welcome_message.trim() || 'Halo! Ada yang bisa kami bantu?'}
          </div>
          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((suggestion) => (
                <span key={suggestion} className="rounded-full border px-2.5 py-1 text-[11px]" style={{ borderColor: color, color }}>
                  {suggestion}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="border-t border-default-100 px-3 py-2 text-[11px] text-default-400">Tulis pertanyaan…</div>
      </div>
      <div
        className={`absolute bottom-4 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ${left ? 'left-4' : 'right-4'}`}
        style={{ backgroundColor: color }}
      >
        <Icon name="chat" size={22} />
      </div>
    </div>
  );
}

export function SettingsTab({
  websiteId,
  website,
  status,
  onStatus,
}: {
  websiteId: string;
  website: WebsiteDto;
  status: AiAssistantStatus;
  onStatus: (next: AiAssistantStatus) => void;
}) {
  const isAdmin = useHasMinRole('admin');
  const { confirm, dialog } = useConfirm();
  const initial = useMemo(() => toForm(status, website), [status, website]);
  const [form, setForm] = useState<FormState>(initial);
  const [saving, setSaving] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [savingSources, setSavingSources] = useState(false);
  // Respons API lama belum punya field ini; tidak ada = tampil.
  const showSources = status.settings.show_sources ?? true;

  useEffect(() => setForm(initial), [initial]);

  const dirty = JSON.stringify(form) !== JSON.stringify(initial);
  const colorInvalid = form.primary_color !== '' && !HEX_COLOR.test(form.primary_color);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]): void => setForm((current) => ({ ...current, [key]: value }));

  const setSuggestion = (index: number, value: string): void =>
    set('suggested_questions', form.suggested_questions.map((q, i) => (i === index ? value : q)));

  const toggle = async (next: boolean): Promise<void> => {
    const ok = await confirm({
      title: next ? 'Tampilkan Asisten AI di website?' : 'Sembunyikan Asisten AI?',
      description: next
        ? 'Pengunjung website akan melihat tombol chat dan bisa bertanya. Jawaban diambil dari dokumen yang sudah Anda unggah.'
        : 'Tombol chat hilang dari website. Dokumen dan pengaturan tetap tersimpan.',
      confirmLabel: next ? 'Ya, tampilkan' : 'Ya, sembunyikan',
    });
    if (!ok) return;
    setToggling(true);
    try {
      onStatus(next ? await enableAiAssistant(websiteId) : await disableAiAssistant(websiteId));
      notify.success(next ? 'Asisten AI tampil di website.' : 'Asisten AI disembunyikan.');
    } catch (err) {
      notify.error('Gagal mengubah status Asisten AI.', errorMessage(err));
    } finally {
      setToggling(false);
    }
  };

  const toggleSources = async (next: boolean): Promise<void> => {
    setSavingSources(true);
    try {
      onStatus(await updateAiAssistantSettings(websiteId, { show_sources: next }));
      notify.success(next ? 'Sumber jawaban ditampilkan.' : 'Sumber jawaban disembunyikan.');
    } catch (err) {
      notify.error('Gagal mengubah tampilan sumber.', errorMessage(err));
    } finally {
      setSavingSources(false);
    }
  };

  const save = async (): Promise<void> => {
    if (colorInvalid) return;
    setSaving(true);
    try {
      const next = await updateAiAssistantSettings(websiteId, {
        title: form.title.trim() || null,
        welcome_message: form.welcome_message.trim() || null,
        suggested_questions: form.suggested_questions.map((q) => q.trim()).filter(Boolean),
        system_prompt: form.system_prompt.trim() || null,
        fallback_message: form.fallback_message.trim() || null,
        primary_color: form.primary_color || null,
        position: form.position,
      });
      onStatus(next);
      notify.success('Pengaturan Asisten AI disimpan.');
    } catch (err) {
      notify.error('Gagal menyimpan pengaturan.', errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const hasReadyDocuments = (status.usage?.document_count ?? 0) > 0;

  return (
    <div className="flex flex-col gap-4">
      <Card
        title="Tampil di website"
        description={
          status.is_enabled
            ? 'Tombol chat Asisten AI tampil di semua halaman website.'
            : 'Asisten AI belum tampil. Unggah dokumen dan uji jawabannya dulu, lalu tampilkan.'
        }
      >
        <Switch
          isSelected={status.is_enabled}
          isDisabled={!isAdmin || toggling}
          onValueChange={(value) => void toggle(value)}
          aria-label="Tampilkan Asisten AI di website"
        >
          <span className="text-sm font-semibold text-foreground">Tampilkan Asisten AI</span>
        </Switch>
        <div className="mt-4 border-t border-default-100 pt-4">
          <Switch
            isSelected={showSources}
            isDisabled={!isAdmin || savingSources}
            onValueChange={(value) => void toggleSources(value)}
            aria-label="Tampilkan sumber jawaban"
          >
            <span className="text-sm font-semibold text-foreground">Tampilkan sumber jawaban</span>
          </Switch>
          <p className="mt-1 text-xs text-default-500">
            Nama dokumen yang dikutip tampil di bawah jawaban. Sapaan dan obrolan ringan tidak pernah menampilkan sumber.
          </p>
        </div>
        {!status.is_enabled && !hasReadyDocuments && (
          <p className="mt-3 text-xs text-warning-700">Belum ada dokumen. Asisten AI hanya akan menjawab dengan pesan fallback.</p>
        )}
        {status.is_enabled && status.allowed_origins.length > 0 && (
          <p className="mt-3 text-xs text-default-500">Hanya berjalan di: {status.allowed_origins.join(', ')}</p>
        )}
        {!isAdmin && <p className="mt-3 text-xs text-default-500">Hanya admin yang dapat mengubah pengaturan ini.</p>}
      </Card>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card title="Tampilan & isi chat">
          <fieldset disabled={!isAdmin} className="flex flex-col gap-5">
            <Input
              label="Judul chat"
              labelPlacement="outside"
              placeholder={website.name}
              description="Kosongkan untuk memakai nama website."
              value={form.title}
              maxLength={MAX_TITLE}
              onValueChange={(v) => set('title', v)}
              isDisabled={!isAdmin}
            />
            <Textarea
              label="Pesan pembuka"
              labelPlacement="outside"
              placeholder="Halo! Ada yang bisa kami bantu?"
              value={form.welcome_message}
              maxLength={MAX_MESSAGE}
              minRows={2}
              onValueChange={(v) => set('welcome_message', v)}
              isDisabled={!isAdmin}
            />

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-default-700">Saran pertanyaan (maks. {MAX_SUGGESTIONS})</span>
              {form.suggested_questions.map((question, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    aria-label={`Saran pertanyaan ${index + 1}`}
                    placeholder="Mis. Apakah bisa kirim ke luar kota?"
                    value={question}
                    maxLength={MAX_SUGGESTION}
                    onValueChange={(v) => setSuggestion(index, v)}
                    isDisabled={!isAdmin}
                  />
                  {isAdmin && form.suggested_questions.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Hapus saran ${index + 1}`}
                      onClick={() => set('suggested_questions', form.suggested_questions.filter((_, i) => i !== index))}
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[8px] border border-default-300 text-default-600 hover:bg-default-50"
                    >
                      <Icon name="close" size={14} />
                    </button>
                  )}
                </div>
              ))}
              {isAdmin && form.suggested_questions.length < MAX_SUGGESTIONS && (
                <button
                  type="button"
                  onClick={() => set('suggested_questions', [...form.suggested_questions, ''])}
                  className="self-start text-sm font-semibold text-primary"
                >
                  + Tambah saran
                </button>
              )}
            </div>

            <Textarea
              label="Persona & gaya menjawab"
              labelPlacement="outside"
              placeholder="Mis. Kamu asisten Toko Kopi Nusantara. Jawab ramah, singkat, dan sapa dengan 'Kak'."
              description="Ditambahkan ke aturan platform; Asisten AI tetap hanya menjawab dari dokumen Anda."
              value={form.system_prompt}
              maxLength={MAX_PERSONA}
              minRows={3}
              onValueChange={(v) => set('system_prompt', v)}
              isDisabled={!isAdmin}
            />
            <Textarea
              label="Pesan bila tidak tahu jawabannya"
              labelPlacement="outside"
              placeholder="Maaf, kami belum punya info itu. Hubungi WhatsApp kami ya."
              description="Juga dipakai saat kuota pertanyaan harian habis."
              value={form.fallback_message}
              maxLength={MAX_MESSAGE}
              minRows={2}
              onValueChange={(v) => set('fallback_message', v)}
              isDisabled={!isAdmin}
            />

            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-default-700">Warna utama</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Pilih warna utama"
                  value={HEX_COLOR.test(form.primary_color) ? form.primary_color : FALLBACK_COLOR}
                  onChange={(event) => set('primary_color', event.target.value)}
                  disabled={!isAdmin}
                  className="h-10 w-12 shrink-0 cursor-pointer rounded-[8px] border border-default-300 bg-white p-1 disabled:cursor-not-allowed"
                />
                <Input
                  aria-label="Kode warna utama"
                  placeholder="#7A1E48"
                  value={form.primary_color}
                  maxLength={7}
                  onValueChange={(v) => set('primary_color', v.trim())}
                  isInvalid={colorInvalid}
                  errorMessage={colorInvalid ? 'Format warna #RRGGBB.' : undefined}
                  isDisabled={!isAdmin}
                  className="max-w-[160px]"
                />
              </div>
            </div>

            <RadioGroup
              label="Posisi tombol chat"
              orientation="horizontal"
              value={form.position}
              onValueChange={(v) => set('position', v as AiWidgetPosition)}
              isDisabled={!isAdmin}
            >
              <Radio value="bottom-right">Kanan bawah</Radio>
              <Radio value="bottom-left">Kiri bawah</Radio>
            </RadioGroup>
          </fieldset>

          {isAdmin && (
            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <Button variant="bordered" isDisabled={!dirty || saving} onPress={() => setForm(initial)}>
                Batalkan
              </Button>
              <Button color="primary" isLoading={saving} isDisabled={!dirty || colorInvalid} onPress={() => void save()}>
                Simpan pengaturan
              </Button>
            </div>
          )}
        </Card>

        <Card title="Pratinjau" className="self-start">
          <WidgetPreview form={form} websiteName={website.name} />
        </Card>
      </div>
      {dialog}
    </div>
  );
}
