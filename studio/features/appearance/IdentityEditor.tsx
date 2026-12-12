'use client';

import { Button, Input, Textarea } from '@heroui/react';
import { useRef } from 'react';

import { LogoField } from '@/studio/features/onboarding/LogoField';
import type { WebsiteDto } from '@/studio/api/types';
import { hasMinRole } from '@/studio/lib/roles';
import { useActiveRole, useActiveWebsite, useWebsiteStore } from '@/studio/stores/website-store';

import { SOCIAL_FIELDS, useIdentityEditor } from './use-identity-editor';
import { AiKnowledgeSyncButton } from '@/studio/features/ai-assistant/use-ai-knowledge-sync';

const INPUT_CLASSES = { label: 'font-semibold text-default-700' } as const;
const DESCRIPTION_MAX = 500;
const DESCRIPTION_IDEAL_MIN = 120;
const DESCRIPTION_IDEAL_MAX = 160;
/** Alamat yang tampil di hasil Google: custom domain terverifikasi, atau alamat website di platform. */
function searchDisplayUrl(website: WebsiteDto): string {
  if (website.domain && website.domain_verified_at) return website.domain.trim().toLowerCase();
  try {
    const base = new URL(process.env.NEXT_PUBLIC_WEB_URL ?? 'http://localhost:5005');
    // Dev lokal path-based (sama dengan buildTenantWebUrl di app/lib/preview-url.ts).
    if (base.hostname === 'localhost' || base.hostname === '127.0.0.1') return `${base.host}/${website.slug}`;
    return `${website.slug}.${base.host}`;
  } catch {
    return website.slug;
  }
}

/** Perkiraan tampilan di Google. Google bisa tetap menulis ulang snippet sesuai kata kunci pencarian. */
function SearchSnippetPreview({ iconUrl, title, url, description }: { iconUrl: string; title: string; url: string; description: string }) {
  const shown = description.length > DESCRIPTION_IDEAL_MAX ? `${description.slice(0, DESCRIPTION_IDEAL_MAX - 1).trimEnd()}…` : description;
  return (
    <div className="rounded-[12px] border border-default-200 bg-default-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-default-500">Pratinjau di Google</p>
      <div className="mt-2 max-w-xl">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-default-200 bg-white">
            {iconUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- URL gambar dari storage service
              <img src={iconUrl} alt="" className="h-full w-full object-contain" />
            ) : (
              <span className="h-3 w-3 rounded-full bg-default-300" />
            )}
          </span>
          <p className="truncate text-xs text-default-600">{url}</p>
        </div>
        <p className="truncate text-lg leading-snug text-[#1a0dab]">{title}</p>
        {shown ? (
          <p className="mt-0.5 text-sm leading-snug text-default-700">{shown}</p>
        ) : (
          <p className="mt-0.5 text-sm italic text-default-500">Belum ada deskripsi. Google akan menyusun sendiri dari isi halaman.</p>
        )}
      </div>
    </div>
  );
}

/** Tab "Identitas": nama, logo, tagline, deskripsi (SEO), kontak, dan media sosial. Hanya owner yang boleh menyimpan. */
export function IdentityEditor() {
  const websiteEntry = useActiveWebsite();
  const role = useActiveRole();
  const patchWebsite = useWebsiteStore((state) => state.patchWebsite);
  const website = websiteEntry?.website;
  const canEdit = hasMinRole(role, 'owner');
  const form = useIdentityEditor(website, patchWebsite);
  const backgroundInputRef = useRef<HTMLInputElement | null>(null);
  const faviconInputRef = useRef<HTMLInputElement | null>(null);

  if (!website) {
    return <div className="rounded-[14px] border border-default-200 bg-white p-6 text-sm text-default-600">Pilih website untuk mengatur identitas.</div>;
  }

  const { values, errors } = form;
  const readOnly = !canEdit;

  return (
    <div className="flex flex-col gap-5">
      <section className="rounded-[14px] border border-default-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-foreground">Identitas</h2>
            <p className="mt-1 text-sm text-default-600">Nama, logo, dan kontak bisnis yang tampil di website dan footer.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
          <AiKnowledgeSyncButton
            module="company_profile"
            className="inline-flex min-h-10 items-center gap-2 rounded-[10px] border border-default-300 bg-white px-3.5 text-sm font-semibold text-foreground hover:bg-default-50 disabled:opacity-60"
          />
          <Button color="primary" isDisabled={readOnly || !form.isDirty || form.saving || form.logoUploading || form.loginBackgroundUploading || form.faviconUploading} isLoading={form.saving} onPress={() => void form.save()}>
            Simpan perubahan
          </Button>
          </div>
        </div>
        {readOnly && (
          <p className="mt-3 rounded-[10px] bg-warning-50 px-3 py-2 text-xs text-warning-700">
            Hanya owner website yang dapat mengubah identitas.
          </p>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <LogoField
              variant="settings"
              disabled={readOnly}
              logoUrl={values.logoUrl || null}
              uploading={form.logoUploading}
              error={form.logoError}
              onPick={(file) => void form.pickLogo(file)}
              onRemove={() => form.setField('logoUrl', '')}
            />
          </div>

          <Input
            label="Nama website"
            labelPlacement="outside"
            placeholder="Nama bisnis kamu"
            classNames={INPUT_CLASSES}
            value={values.name}
            maxLength={255}
            isRequired
            isReadOnly={readOnly}
            isInvalid={Boolean(errors.name)}
            errorMessage={errors.name}
            onValueChange={(value) => form.setField('name', value)}
          />
          <Input
            label="Tagline"
            labelPlacement="outside"
            placeholder="Premium Barbershop sejak 2020"
            classNames={INPUT_CLASSES}
            value={values.tagline}
            maxLength={500}
            isReadOnly={readOnly}
            onValueChange={(value) => form.setField('tagline', value)}
          />
          <div className="flex flex-col gap-3 lg:col-span-2">
            <Textarea
              label="Deskripsi website"
              labelPlacement="outside"
              placeholder="Ceritakan singkat usahamu: apa yang dijual, untuk siapa, dan di mana. Contoh: Barbershop pria di Bandung sejak 2020 — potong rambut, cukur, dan perawatan janggut. Booking online, buka setiap hari."
              description={`${values.description.trim().length}/${DESCRIPTION_MAX} karakter · ideal ${DESCRIPTION_IDEAL_MIN}–${DESCRIPTION_IDEAL_MAX} karakter. Dipakai sebagai deskripsi di hasil pencarian Google bila halaman tidak punya deskripsi SEO sendiri.`}
              classNames={INPUT_CLASSES}
              minRows={3}
              value={values.description}
              maxLength={DESCRIPTION_MAX}
              isReadOnly={readOnly}
              onValueChange={(value) => form.setField('description', value)}
            />
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-default-700">Ikon situs (favicon)</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-default-200 bg-white">
                  {values.faviconUrl || values.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- URL gambar dari storage service
                    <img src={values.faviconUrl || values.logoUrl} alt="" className={values.faviconUrl ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-1'} />
                  ) : (
                    <span className="text-[10px] text-default-400">Belum ada</span>
                  )}
                </span>
                {!readOnly && (
                  <>
                    <Button type="button" variant="bordered" radius="sm" size="sm" isDisabled={form.faviconUploading} onPress={() => faviconInputRef.current?.click()}>
                      {form.faviconUploading ? 'Mengunggah…' : values.faviconUrl ? 'Ganti ikon' : 'Unggah ikon'}
                    </Button>
                    {values.faviconUrl && (
                      <Button type="button" variant="light" radius="sm" size="sm" isDisabled={form.faviconUploading} onPress={() => form.setField('faviconUrl', '')}>
                        Pakai logo
                      </Button>
                    )}
                    <input
                      ref={faviconInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="sr-only"
                      tabIndex={-1}
                      aria-hidden="true"
                      disabled={form.faviconUploading}
                      onChange={(event) => {
                        const file = event.currentTarget.files?.[0];
                        if (file) void form.pickFavicon(file);
                        event.currentTarget.value = '';
                      }}
                    />
                  </>
                )}
              </div>
              <p className="text-xs text-default-500">
                Tampil di tab browser dan di samping nama website pada hasil pencarian Google. Wajib persegi (1:1), PNG/JPG/WebP, disarankan 192×192 px, maks. 1 MB.
                {!values.faviconUrl && ' Kosong = logo otomatis ditaruh di kotak persegi.'}
              </p>
              {form.faviconError && <p role="alert" className="text-xs font-medium text-[#B91C1C]">{form.faviconError}</p>}
            </div>
            <SearchSnippetPreview
              iconUrl={values.faviconUrl || values.logoUrl}
              title={values.name.trim() || website.name}
              url={searchDisplayUrl(website)}
              description={values.description.trim() || values.tagline.trim()}
            />
          </div>
        </div>
      </section>

      <section className="rounded-[14px] border border-default-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-bold text-foreground">Branding halaman login</h3>
        <p className="mt-1 text-sm text-default-600">
          Ditampilkan di halaman login Bagdja saat pengunjung masuk melalui website ini. Kosongkan untuk menggunakan tampilan default.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          {values.loginBackgroundUrl && (
            <div className="relative max-w-xl overflow-hidden rounded-xl border border-default-200 bg-default-50">
              {/* eslint-disable-next-line @next/next/no-img-element -- URL gambar dari storage service */}
              <img src={values.loginBackgroundUrl} alt="Pratinjau background halaman login" className="max-h-64 w-full object-cover" />
              {!readOnly && (
                <button
                  type="button"
                  onClick={() => form.setField('loginBackgroundUrl', '')}
                  disabled={form.loginBackgroundUploading}
                  className="absolute right-2 top-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-default-700 shadow hover:text-danger disabled:opacity-50"
                >
                  Hapus gambar
                </button>
              )}
            </div>
          )}
          {!readOnly && (
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="bordered"
                radius="sm"
                isDisabled={form.loginBackgroundUploading}
                onPress={() => backgroundInputRef.current?.click()}
              >
                {form.loginBackgroundUploading ? 'Mengunggah…' : values.loginBackgroundUrl ? 'Ganti gambar' : 'Unggah gambar'}
              </Button>
              <span className="text-xs text-default-500">JPG, PNG, WebP, atau GIF · maks. 5 MB · disarankan landscape</span>
              <input
                ref={backgroundInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                disabled={form.loginBackgroundUploading}
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];
                  if (file) void form.pickLoginBackground(file);
                  event.currentTarget.value = '';
                }}
              />
            </div>
          )}
          {form.loginBackgroundError && <p role="alert" className="text-xs font-medium text-[#B91C1C]">{form.loginBackgroundError}</p>}
        </div>
      </section>

      <section className="rounded-[14px] border border-default-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-bold text-foreground">Kontak</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Input
            label="WhatsApp"
            labelPlacement="outside"
            placeholder="081234567890"
            description="Format 08… otomatis menjadi 628…"
            classNames={INPUT_CLASSES}
            inputMode="tel"
            value={values.whatsapp}
            isReadOnly={readOnly}
            isInvalid={Boolean(errors.whatsapp)}
            errorMessage={errors.whatsapp}
            onValueChange={(value) => form.setField('whatsapp', value)}
          />
          <Input
            label="Telepon"
            labelPlacement="outside"
            placeholder="+62 812 3456 7890"
            classNames={INPUT_CLASSES}
            inputMode="tel"
            value={values.phone}
            maxLength={50}
            isReadOnly={readOnly}
            onValueChange={(value) => form.setField('phone', value)}
          />
          <Input
            className="sm:col-span-2"
            label="Email"
            labelPlacement="outside"
            type="email"
            placeholder="halo@bisnis.com"
            classNames={INPUT_CLASSES}
            value={values.email}
            maxLength={320}
            isReadOnly={readOnly}
            isInvalid={Boolean(errors.email)}
            errorMessage={errors.email}
            onValueChange={(value) => form.setField('email', value)}
          />
        </div>
      </section>

      <section className="rounded-[14px] border border-default-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-bold text-foreground">Jam operasional</h3>
        <Textarea
          className="mt-4"
          label="Keterangan jam buka"
          labelPlacement="outside"
          placeholder="Senin–Sabtu 09:00–21:00"
          description="Teks bebas yang tampil di website. Kosongkan untuk menyembunyikan."
          classNames={INPUT_CLASSES}
          minRows={2}
          maxLength={500}
          value={values.openingNote}
          isReadOnly={readOnly}
          onValueChange={(value) => form.setField('openingNote', value)}
        />
      </section>

      <section className="rounded-[14px] border border-default-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-bold text-foreground">Media sosial</h3>
        <p className="mt-1 text-xs text-default-500">Tampil di blok media sosial pada footer. Kosongkan untuk menyembunyikan.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          {SOCIAL_FIELDS.map((field) => (
            <Input
              key={field.key}
              label={field.label}
              labelPlacement="outside"
              placeholder={field.placeholder}
              classNames={INPUT_CLASSES}
              value={values.social[field.key]}
              isReadOnly={readOnly}
              onValueChange={(value) => form.setSocial(field.key, value)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
