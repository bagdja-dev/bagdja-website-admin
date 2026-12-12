import { createKnowledgeUploadTicket, type AiDocumentUpload } from '@/studio/api/ai-assistant';

/** Sama dengan KNOWLEDGE_UPLOAD_MAX_BYTES / KNOWLEDGE_EXTENSIONS di website-api (ai-assistant.service.ts). */
export const KNOWLEDGE_UPLOAD_MAX_BYTES = 20 * 1024 * 1024;
export const KNOWLEDGE_EXTENSIONS = ['.pdf', '.docx', '.txt', '.md', '.markdown'] as const;
export const KNOWLEDGE_ACCEPT = KNOWLEDGE_EXTENSIONS.join(',');

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5003').replace(/\/+$/, '');

export function knowledgeUploadProblem(file: File): string | null {
  const name = file.name.toLowerCase();
  if (!KNOWLEDGE_EXTENSIONS.some((ext) => name.endsWith(ext))) return 'Dokumen harus PDF, DOCX, TXT, atau Markdown.';
  if (file.size > KNOWLEDGE_UPLOAD_MAX_BYTES) return 'Ukuran dokumen maksimal 20 MB.';
  if (file.size === 0) return 'File kosong.';
  return null;
}

function responseError(request: XMLHttpRequest): string {
  try {
    const body = JSON.parse(request.responseText) as { message?: unknown };
    if (typeof body.message === 'string') return body.message;
    if (Array.isArray(body.message) && typeof body.message[0] === 'string') return body.message[0];
  } catch {
    // respons bukan JSON
  }
  return `Unggah dokumen gagal (${request.status}).`;
}

/**
 * Unggah dokumen Asisten AI (maks. 20 MB) tanpa lewat route Vercel Studio (batas body ±4,5 MB): tiket diminta
 * lewat proxy Studio (berlogin), lalu browser mengirim file langsung ke website-api dengan header X-Upload-Ticket.
 * Tiket terikat ke folder tujuan; website-api memeriksa ulang peran & kuota saat file diterima.
 */
export async function uploadKnowledgeDocument(
  file: File,
  websiteId: string,
  folderId: number | null,
  onProgress?: (percent: number) => void,
): Promise<AiDocumentUpload> {
  const problem = knowledgeUploadProblem(file);
  if (problem) throw new Error(problem);
  const { ticket } = await createKnowledgeUploadTicket(websiteId, folderId);

  const form = new FormData();
  form.append('file', file, file.name);
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', `${API_BASE}/api/uploads/knowledge-document`);
    request.setRequestHeader('X-Upload-Ticket', ticket);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      if (request.status < 200 || request.status >= 300) {
        reject(new Error(responseError(request)));
        return;
      }
      try {
        const body = JSON.parse(request.responseText) as AiDocumentUpload;
        if (!body?.document || typeof body.document.id !== 'number') throw new Error('invalid');
        resolve(body);
      } catch {
        reject(new Error('Respons unggah dokumen tidak valid.'));
      }
    };
    request.onerror = () => reject(new Error('Unggah dokumen gagal. Periksa koneksi lalu coba lagi.'));
    request.send(form);
  });
}
