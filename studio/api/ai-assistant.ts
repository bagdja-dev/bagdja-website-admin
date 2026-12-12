import { jsonBody, studioRequest, websitePath } from './client';

/**
 * Asisten AI website (knowledge-service Fase 2.5). Tipe = DTO website-api
 * (`src/modules/ai-assistant/dto/ai-assistant-{request,response}.dto.ts`).
 */

export type AiWidgetPosition = 'bottom-right' | 'bottom-left';
export type AiDocumentStatus = 'uploading' | 'pending' | 'processing' | 'ready' | 'failed';

export interface AiAssistantSettings {
  title: string | null;
  welcome_message: string | null;
  suggested_questions: string[];
  system_prompt: string | null;
  fallback_message: string | null;
  primary_color: string | null;
  position: AiWidgetPosition;
  /** Tampilkan daftar "Sumber:" di bawah jawaban widget (hanya dokumen yang dikutip). */
  show_sources: boolean;
}

export interface AiAssistantLimits {
  allowed: boolean;
  max_documents: number;
  max_storage_mb: number;
  max_asks_per_day: number;
  max_upload_bytes: number;
}

export interface AiAssistantUsage {
  document_count: number;
  storage_bytes: number;
  asks_today: number;
}

export interface AiAssistantStatus {
  /** false = KNOWLEDGE_SERVICE_URL belum diisi di server (fitur mati). */
  configured: boolean;
  /** false = belum pernah diaktifkan (folder belum dibuat). */
  initialized: boolean;
  is_enabled: boolean;
  widget_public_key: string | null;
  settings: AiAssistantSettings;
  limits: AiAssistantLimits;
  /** null = belum disiapkan atau knowledge-service sedang tidak bisa dihubungi. */
  usage: AiAssistantUsage | null;
  allowed_origins: string[];
}

export interface AiFolderNode {
  id: number;
  /** null = langsung di bawah folder utama. */
  parent_id: number | null;
  name: string;
  document_count: number;
  children: AiFolderNode[];
}

export interface AiFolderTree {
  root_folder_id: number;
  root_document_count: number;
  items: AiFolderNode[];
}

export interface AiFolder {
  id: number;
  parent_id: number | null;
  name: string;
  document_count: number;
}

export interface AiDocument {
  id: number;
  folder_id: number;
  name: string;
  mime_type: string;
  size_bytes: number;
  status: AiDocumentStatus;
  error_message: string | null;
  chunk_count: number;
  indexed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AiDocumentList {
  items: AiDocument[];
  total: number;
  page: number;
  page_size: number;
}

export interface AiDocumentUpload {
  document: AiDocument;
  duplicate: boolean;
}

export interface AiAskSource {
  document_id: number;
  document_name: string;
  score: number;
  excerpt: string;
  /** true bila jawaban mengutip sumber ini. */
  cited: boolean;
}

export interface AiAskResult {
  answer: string;
  sources: AiAskSource[];
  duration_ms: number;
  chat_model: string;
}

export interface AiDailyUsageItem {
  date: string;
  asks: number;
}

export interface KnowledgeUploadTicket {
  ticket: string;
  expires_at: string;
  max_bytes: number;
  accepted_types: string[];
}

export type UpdateAiAssistantSettingsRequest = Partial<{
  title: string | null;
  welcome_message: string | null;
  suggested_questions: string[];
  system_prompt: string | null;
  fallback_message: string | null;
  primary_color: string | null;
  position: AiWidgetPosition;
  show_sources: boolean;
}>;

export interface ListAiDocumentsQuery {
  folder_id?: number;
  status?: AiDocumentStatus;
  q?: string;
  page?: number;
  page_size?: number;
}

function aiPath(websiteId: string, suffix = ''): string {
  return websitePath(websiteId, `/ai-assistant${suffix}`);
}

export function fetchAiAssistant(websiteId: string): Promise<AiAssistantStatus> {
  return studioRequest<AiAssistantStatus>(aiPath(websiteId));
}

export function enableAiAssistant(websiteId: string): Promise<AiAssistantStatus> {
  return studioRequest<AiAssistantStatus>(aiPath(websiteId, '/enable'), { method: 'POST' });
}

export function disableAiAssistant(websiteId: string): Promise<AiAssistantStatus> {
  return studioRequest<AiAssistantStatus>(aiPath(websiteId, '/disable'), { method: 'POST' });
}

export function updateAiAssistantSettings(
  websiteId: string,
  body: UpdateAiAssistantSettingsRequest,
): Promise<AiAssistantStatus> {
  return studioRequest<AiAssistantStatus>(aiPath(websiteId, '/settings'), { method: 'PATCH', ...jsonBody(body) });
}

export function fetchAiFolderTree(websiteId: string): Promise<AiFolderTree> {
  return studioRequest<AiFolderTree>(aiPath(websiteId, '/folders/tree'));
}

export function createAiFolder(websiteId: string, name: string, parentId: number | null): Promise<AiFolder> {
  return studioRequest<AiFolder>(aiPath(websiteId, '/folders'), {
    method: 'POST',
    ...jsonBody({ name, parent_id: parentId }),
  });
}

export function updateAiFolder(
  websiteId: string,
  folderId: number,
  body: { name?: string; parent_id?: number | null },
): Promise<AiFolder> {
  return studioRequest<AiFolder>(aiPath(websiteId, `/folders/${folderId}`), { method: 'PATCH', ...jsonBody(body) });
}

export function deleteAiFolder(
  websiteId: string,
  folderId: number,
  recursive: boolean,
): Promise<{ deleted_folders: number; deleted_documents: number }> {
  return studioRequest(aiPath(websiteId, `/folders/${folderId}?recursive=${recursive}`), { method: 'DELETE' });
}

export function fetchAiDocuments(websiteId: string, query: ListAiDocumentsQuery = {}): Promise<AiDocumentList> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== '') params.set(key, String(value));
  }
  const search = params.toString();
  return studioRequest<AiDocumentList>(aiPath(websiteId, `/documents${search ? `?${search}` : ''}`));
}

export function updateAiDocument(
  websiteId: string,
  documentId: number,
  body: { name?: string; folder_id?: number },
): Promise<AiDocument> {
  return studioRequest<AiDocument>(aiPath(websiteId, `/documents/${documentId}`), { method: 'PATCH', ...jsonBody(body) });
}

export function reindexAiDocument(websiteId: string, documentId: number): Promise<{ document: AiDocument; queued: boolean }> {
  return studioRequest(aiPath(websiteId, `/documents/${documentId}/reindex`), { method: 'POST' });
}

export function fetchAiDocumentDownloadUrl(websiteId: string, documentId: number): Promise<{ url: string; expires_at: string }> {
  return studioRequest(aiPath(websiteId, `/documents/${documentId}/download-url`));
}

export function deleteAiDocument(websiteId: string, documentId: number): Promise<{ success: boolean }> {
  return studioRequest(aiPath(websiteId, `/documents/${documentId}`), { method: 'DELETE' });
}

export function createKnowledgeUploadTicket(websiteId: string, folderId: number | null): Promise<KnowledgeUploadTicket> {
  return studioRequest<KnowledgeUploadTicket>(aiPath(websiteId, '/documents/upload-ticket'), {
    method: 'POST',
    ...jsonBody(folderId ? { folder_id: folderId } : {}),
  });
}

export function askAiAssistant(websiteId: string, question: string): Promise<AiAskResult> {
  return studioRequest<AiAskResult>(aiPath(websiteId, '/ask'), { method: 'POST', ...jsonBody({ question }) });
}

export function fetchAiDailyUsage(websiteId: string, days: number): Promise<{ items: AiDailyUsageItem[] }> {
  return studioRequest(aiPath(websiteId, `/usage/daily?days=${days}`));
}

// ─── Kirim data master ke Asisten AI (Fase 2.5b) ──────────────────────

export type AiKnowledgeSyncModule = 'products' | 'faqs' | 'fulfillment_flows' | 'company_profile' | 'locations' | 'portfolio';

export interface AiKnowledgeSyncItem {
  module: AiKnowledgeSyncModule;
  document_name: string;
  document_id: number | null;
  item_count: number;
  /** null = belum pernah dikirim. */
  synced_at: string | null;
}

export interface AiKnowledgeSyncResult extends AiKnowledgeSyncItem {
  status: 'created' | 'updated' | 'unchanged' | 'removed';
}

export function fetchAiKnowledgeSync(websiteId: string): Promise<{ items: AiKnowledgeSyncItem[] }> {
  return studioRequest<{ items: AiKnowledgeSyncItem[] }>(aiPath(websiteId, '/knowledge-sync'));
}

export function syncAiKnowledge(websiteId: string, module: AiKnowledgeSyncModule): Promise<AiKnowledgeSyncResult> {
  return studioRequest<AiKnowledgeSyncResult>(aiPath(websiteId, `/knowledge-sync/${module}`), { method: 'POST' });
}
