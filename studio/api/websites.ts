import { jsonBody, studioRequest, websitePath } from './client';
import type { UserWebsiteDto, WebsiteDto, WebsiteFooterSettingsDto, WebsiteThemeConfigDto } from './types';

/** `GET /api/user/websites` — 401 diarahkan ke login oleh apiClient. */
export function fetchUserWebsites(): Promise<UserWebsiteDto[]> {
  return studioRequest<UserWebsiteDto[]>('/api/user/websites');
}

/** `PATCH /api/websites/:id` — footer global yang dirender seluruh template. */
export function updateWebsiteFooterSettings(
  websiteId: string,
  footerSettings: WebsiteFooterSettingsDto,
): Promise<WebsiteDto> {
  return studioRequest<WebsiteDto>(websitePath(websiteId), {
    method: 'PATCH',
    ...jsonBody({ footer_settings: footerSettings }),
  });
}

/** `PATCH /api/websites/:id` — warna dan tipografi website. */
export function updateWebsiteTheme(websiteId: string, theme: WebsiteThemeConfigDto): Promise<WebsiteDto> {
  return studioRequest<WebsiteDto>(websitePath(websiteId), {
    method: 'PATCH',
    ...jsonBody({ theme }),
  });
}

/** `PATCH /api/websites/:id` — template aktif website. */
export function updateWebsiteTemplate(websiteId: string, templateId: string): Promise<WebsiteDto> {
  return studioRequest<WebsiteDto>(websitePath(websiteId), {
    method: 'PATCH',
    ...jsonBody({ template_id: templateId }),
  });
}

/** Kolom identitas & kontak — API hanya mengizinkan owner mengubahnya (403 untuk role lain). */
export interface WebsiteIdentityPayload {
  name: string;
  tagline: string | null;
  description: string | null;
  logo_url: string | null;
  login_background_url: string | null;
  favicon_url: string | null;
  whatsapp: string | null;
  phone: string | null;
  email: string | null;
  social_links: Record<string, unknown>;
  opening_hours: Record<string, unknown>;
}

/** `PATCH /api/websites/:id` — identitas & kontak website (owner saja). */
export function updateWebsiteIdentity(websiteId: string, identity: WebsiteIdentityPayload): Promise<WebsiteDto> {
  return studioRequest<WebsiteDto>(websitePath(websiteId), {
    method: 'PATCH',
    ...jsonBody(identity),
  });
}

/** `PATCH /api/websites/:id` — Google Search Console HTML-file verification. */
export function updateWebsiteSearchConsoleVerification(
  websiteId: string,
  verification: { search_console_verification_filename: string | null; search_console_verification_content: string | null },
): Promise<WebsiteDto> {
  return studioRequest<WebsiteDto>(websitePath(websiteId), {
    method: 'PATCH',
    ...jsonBody(verification),
  });
}

/** Versi template designer — mirror `WebsiteTemplateVersionStatusResponseDto` (Website API). */
export interface WebsiteTemplateVersionSummaryDto {
  versionId: string;
  version: string;
  status: 'published' | 'deprecated' | 'revoked';
  changelog: string | null;
  publishedAt: string;
}

export interface WebsiteTemplateVersionStatusDto {
  websiteId: string;
  templateId: string | null;
  source: 'builtin' | 'package' | null;
  /** Versi yang terpasang; null untuk template bawaan. */
  current: WebsiteTemplateVersionSummaryDto | null;
  /** Versi published terbaru; null untuk template bawaan. */
  latest: WebsiteTemplateVersionSummaryDto | null;
  updateAvailable: boolean;
  /** Palet bawaan versi terpasang (`manifest.theme`) untuk "Reset ke warna template"; null bila tidak ada. */
  templateTheme: WebsiteThemeConfigDto | null;
}

export function fetchTemplateVersionStatus(websiteId: string): Promise<WebsiteTemplateVersionStatusDto> {
  return studioRequest<WebsiteTemplateVersionStatusDto>(`${websitePath(websiteId)}/template-version`);
}

/** Pasang versi terbit tertentu (naik/turun) dari template package; menghentikan uji kandidat. */
export function selectTemplateVersion(websiteId: string, versionId: string): Promise<WebsiteTemplateVersionStatusDto> {
  return studioRequest<WebsiteTemplateVersionStatusDto>(`${websitePath(websiteId)}/template-version/select`, {
    method: 'POST',
    ...jsonBody({ versionId }),
  });
}

/** Update eksplisit ke versi yang lebih baru — versi template tidak pernah naik otomatis. */
export function upgradeTemplateVersion(websiteId: string, versionId: string): Promise<WebsiteTemplateVersionStatusDto> {
  return studioRequest<WebsiteTemplateVersionStatusDto>(`${websitePath(websiteId)}/template-version/upgrade`, {
    method: 'POST',
    ...jsonBody({ versionId }),
  });
}

/** `DELETE /api/websites/:id/sample-data` — `WebsiteSampleDataRemovalResponseDto`. */
export interface WebsiteSampleDataRemovalDto {
  removedProducts: number;
  deactivatedProducts: number;
  removedFaqs: number;
}

/** Hapus data contoh template (produk & FAQ ber-`is_seed`); produk yang sudah dirujuk dinonaktifkan. */
export function removeWebsiteSampleData(websiteId: string): Promise<WebsiteSampleDataRemovalDto> {
  return studioRequest<WebsiteSampleDataRemovalDto>(`${websitePath(websiteId)}/sample-data`, { method: 'DELETE' });
}
