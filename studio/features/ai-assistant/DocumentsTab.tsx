'use client';

import { Button, Input } from '@heroui/react';
import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react';

import {
  createAiFolder,
  deleteAiDocument,
  deleteAiFolder,
  fetchAiDocumentDownloadUrl,
  fetchAiDocuments,
  fetchAiFolderTree,
  reindexAiDocument,
  updateAiDocument,
  updateAiFolder,
  type AiAssistantStatus,
  type AiDocument,
  type AiFolderTree,
} from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';
import { KNOWLEDGE_ACCEPT, knowledgeUploadProblem, uploadKnowledgeDocument } from '@/studio/lib/upload-knowledge-document';
import { useHasMinRole } from '@/studio/stores/role';
import { Icon, type IconName } from '@/studio/ui/icons';
import { useConfirm } from '@/studio/ui/primitives/ConfirmDialog';
import { EmptyState } from '@/studio/ui/primitives/EmptyState';
import { notify } from '@/studio/ui/primitives/Toast';

import {
  Card,
  DocumentStatusBadge,
  flattenFolders,
  formatBytes,
  isDocumentBusy,
  MoveDialog,
  NameDialog,
  ROOT_FOLDER_LABEL,
  type FlatFolder,
} from './parts';

/** Folder hasil "Kirim ke Asisten AI" (website-api `AUTO_FOLDER_NAME`). */
const AUTO_FOLDER_NAME = 'Otomatis';
const PAGE_SIZE = 20;
const POLL_MS = 4000;
const DATE_FORMAT = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

interface UploadItem {
  key: string;
  name: string;
  progress: number;
  error: string | null;
  done: boolean;
}

type DialogState =
  | { kind: 'new-folder' }
  | { kind: 'rename-folder'; folder: FlatFolder }
  | { kind: 'move-folder'; folder: FlatFolder }
  | { kind: 'rename-document'; document: AiDocument }
  | { kind: 'move-document'; document: AiDocument }
  | null;

function IconButton({
  icon,
  label,
  onPress,
  disabled,
  tone = 'default',
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  tone?: 'default' | 'danger';
}) {
  return (
    <button
      type="button"
      onClick={onPress}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`inline-flex min-h-8 min-w-8 items-center justify-center rounded-[8px] border border-default-300 bg-white px-2 disabled:pointer-events-none disabled:opacity-50 ${
        tone === 'danger' ? 'text-danger hover:bg-danger-50' : 'text-default-600 hover:bg-default-50'
      }`}
    >
      <Icon name={icon} size={14} />
    </button>
  );
}

export function DocumentsTab({
  websiteId,
  status,
  onChanged,
}: {
  websiteId: string;
  status: AiAssistantStatus;
  /** Jumlah dokumen/penyimpanan berubah → muat ulang status (kartu kuota). */
  onChanged: () => void;
}) {
  const canEdit = useHasMinRole('editor');
  const { confirm, dialog: confirmDialog } = useConfirm();

  const [tree, setTree] = useState<AiFolderTree | null>(null);
  const [folderId, setFolderId] = useState<number | null>(null);
  const [documents, setDocuments] = useState<AiDocument[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const [dialog, setDialog] = useState<DialogState>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const requestSeq = useRef(0);

  const folders = useMemo(() => flattenFolders(tree?.items ?? []), [tree]);
  const selectedFolder = folders.find((folder) => folder.id === folderId) ?? null;
  const uploading = uploads.some((item) => !item.done);

  const loadTree = useCallback(async () => {
    try {
      setTree(await fetchAiFolderTree(websiteId));
    } catch (err) {
      notify.error('Gagal memuat folder.', errorMessage(err));
    }
  }, [websiteId]);

  const loadDocuments = useCallback(
    async (options: { silent?: boolean } = {}) => {
      const seq = ++requestSeq.current;
      if (!options.silent) setLoading(true);
      try {
        const result = await fetchAiDocuments(websiteId, {
          folder_id: folderId ?? undefined,
          q: query || undefined,
          page,
          page_size: PAGE_SIZE,
        });
        if (seq !== requestSeq.current) return;
        setDocuments(result.items);
        setTotal(result.total);
        setError(null);
      } catch (err) {
        if (seq !== requestSeq.current) return;
        if (!options.silent) setError(errorMessage(err, 'Gagal memuat dokumen.'));
      } finally {
        if (seq === requestSeq.current && !options.silent) setLoading(false);
      }
    },
    [websiteId, folderId, query, page],
  );

  useEffect(() => {
    void loadTree();
  }, [loadTree]);

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  // Folder yang dipilih terhapus (mis. oleh staf lain) → kembali ke folder utama.
  useEffect(() => {
    if (tree && folderId !== null && !folders.some((folder) => folder.id === folderId)) setFolderId(null);
  }, [tree, folders, folderId]);

  // Polling selama ada dokumen yang masih diindeks.
  const hasBusy = documents.some((doc) => isDocumentBusy(doc.status));
  useEffect(() => {
    if (!hasBusy) return undefined;
    const timer = window.setInterval(() => void loadDocuments({ silent: true }), POLL_MS);
    return () => window.clearInterval(timer);
  }, [hasBusy, loadDocuments]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setQuery(search.trim());
    }, 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  const selectFolder = (id: number | null): void => {
    setFolderId(id);
    setPage(1);
  };

  const refreshAll = async (): Promise<void> => {
    await Promise.all([loadTree(), loadDocuments({ silent: true })]);
    onChanged();
  };

  // ─── Upload ────────────────────────────────────────────────────────

  const startUploads = async (files: File[]): Promise<void> => {
    if (!canEdit || files.length === 0) return;
    const items: UploadItem[] = files.map((file, index) => ({
      key: `${Date.now()}-${index}-${file.name}`,
      name: file.name,
      progress: 0,
      error: knowledgeUploadProblem(file),
      done: false,
    }));
    setUploads((current) => [...current.filter((item) => !item.done || item.error), ...items]);

    const patch = (key: string, next: Partial<UploadItem>): void =>
      setUploads((current) => current.map((item) => (item.key === key ? { ...item, ...next } : item)));

    let uploaded = 0;
    // Berurutan: kuota dokumen/penyimpanan dicek server per file, jadi file berikutnya melihat angka terbaru.
    for (const [index, file] of files.entries()) {
      const item = items[index];
      if (item.error) {
        patch(item.key, { done: true });
        continue;
      }
      try {
        const result = await uploadKnowledgeDocument(file, websiteId, folderId, (progress) => patch(item.key, { progress }));
        uploaded += 1;
        patch(item.key, { progress: 100, done: true });
        if (result.duplicate) notify.info('Dokumen sudah ada.', `Isi "${file.name}" sama dengan dokumen yang sudah diunggah di folder ini.`);
      } catch (err) {
        patch(item.key, { error: errorMessage(err, 'Unggah gagal.'), done: true });
      }
    }
    if (uploaded > 0) {
      notify.success(`${uploaded} dokumen diunggah.`, 'Dokumen sedang diproses dan siap dipakai dalam beberapa saat.');
      await refreshAll();
    }
    // Baris sukses hilang sendiri; baris gagal tetap tampil sampai ditutup.
    window.setTimeout(() => setUploads((current) => current.filter((entry) => !entry.done || entry.error)), 2500);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
    setDragging(false);
    void startUploads(Array.from(event.dataTransfer.files ?? []));
  };

  // ─── Folder actions ────────────────────────────────────────────────

  const createFolder = async (name: string): Promise<void> => {
    try {
      const folder = await createAiFolder(websiteId, name, folderId);
      notify.success('Folder dibuat.');
      await loadTree();
      selectFolder(folder.id);
    } catch (err) {
      notify.error('Gagal membuat folder.', errorMessage(err));
      throw err;
    }
  };

  const renameFolder = async (folder: FlatFolder, name: string): Promise<void> => {
    try {
      await updateAiFolder(websiteId, folder.id, { name });
      notify.success('Nama folder diubah.');
      await loadTree();
    } catch (err) {
      notify.error('Gagal mengubah nama folder.', errorMessage(err));
      throw err;
    }
  };

  const moveFolder = async (folder: FlatFolder, parentId: number | null): Promise<void> => {
    try {
      await updateAiFolder(websiteId, folder.id, { parent_id: parentId });
      notify.success('Folder dipindahkan.');
      await loadTree();
    } catch (err) {
      notify.error('Gagal memindahkan folder.', errorMessage(err));
      throw err;
    }
  };

  const removeFolder = async (folder: FlatFolder): Promise<void> => {
    const ok = await confirm({
      title: `Hapus folder "${folder.name}"?`,
      description: 'Folder ini beserta semua subfolder dan dokumen di dalamnya akan dihapus permanen. Asisten AI tidak lagi memakai isinya.',
      confirmLabel: 'Hapus folder',
      tone: 'danger',
    });
    if (!ok) return;
    try {
      const result = await deleteAiFolder(websiteId, folder.id, true);
      notify.success('Folder dihapus.', `${result.deleted_folders} folder dan ${result.deleted_documents} dokumen terhapus.`);
      selectFolder(folder.parentId);
      await refreshAll();
    } catch (err) {
      notify.error('Gagal menghapus folder.', errorMessage(err));
    }
  };

  // ─── Document actions ──────────────────────────────────────────────

  const renameDocument = async (document: AiDocument, name: string): Promise<void> => {
    try {
      const updated = await updateAiDocument(websiteId, document.id, { name });
      setDocuments((current) => current.map((doc) => (doc.id === updated.id ? updated : doc)));
      notify.success('Nama dokumen diubah.');
    } catch (err) {
      notify.error('Gagal mengubah nama dokumen.', errorMessage(err));
      throw err;
    }
  };

  const moveDocument = async (document: AiDocument, target: number | null): Promise<void> => {
    try {
      await updateAiDocument(websiteId, document.id, { folder_id: target ?? tree?.root_folder_id });
      notify.success('Dokumen dipindahkan.');
      await Promise.all([loadTree(), loadDocuments({ silent: true })]);
    } catch (err) {
      notify.error('Gagal memindahkan dokumen.', errorMessage(err));
      throw err;
    }
  };

  const reindex = async (document: AiDocument): Promise<void> => {
    try {
      const result = await reindexAiDocument(websiteId, document.id);
      setDocuments((current) => current.map((doc) => (doc.id === document.id ? result.document : doc)));
      notify.success('Dokumen diproses ulang.');
    } catch (err) {
      notify.error('Gagal memproses ulang dokumen.', errorMessage(err));
    }
  };

  const download = async (document: AiDocument): Promise<void> => {
    try {
      const { url } = await fetchAiDocumentDownloadUrl(websiteId, document.id);
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      notify.error('Gagal menyiapkan unduhan.', errorMessage(err));
    }
  };

  const removeDocument = async (document: AiDocument): Promise<void> => {
    const ok = await confirm({
      title: `Hapus "${document.name}"?`,
      description: 'Dokumen dihapus permanen dan tidak lagi dipakai Asisten AI untuk menjawab.',
      confirmLabel: 'Hapus dokumen',
      tone: 'danger',
    });
    if (!ok) return;
    try {
      await deleteAiDocument(websiteId, document.id);
      notify.success('Dokumen dihapus.');
      await refreshAll();
    } catch (err) {
      notify.error('Gagal menghapus dokumen.', errorMessage(err));
    }
  };

  // ─── Render ────────────────────────────────────────────────────────

  const currentFolderOfDocument = (document: AiDocument): number | null =>
    document.folder_id === tree?.root_folder_id ? null : document.folder_id;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const usage = status.usage;

  const folderButton = (id: number | null, label: string, count: number, depth = 0) => (
    <li key={id ?? 'root'}>
      <button
        type="button"
        onClick={() => selectFolder(id)}
        aria-current={folderId === id ? 'true' : undefined}
        className={`flex min-h-9 w-full items-center gap-2 rounded-[8px] pr-2 text-left text-sm transition-colors ${
          folderId === id ? 'bg-primary-50 font-semibold text-primary' : 'text-default-700 hover:bg-default-50'
        }`}
        style={{ paddingLeft: `${8 + depth * 14}px` }}
      >
        <Icon name="folder" size={16} className="shrink-0" />
        <span className="min-w-0 flex-1 truncate">{label}</span>
        <span className="text-xs tabular-nums text-default-400">{count}</span>
      </button>
    </li>
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[12px] border border-warning-200 bg-warning-50 px-4 py-3 text-sm text-warning-800">
        <strong className="font-semibold">Isi dokumen di sini dapat dikutip ke pengunjung website.</strong> Jangan unggah data
        pribadi, harga modal, atau informasi internal yang tidak boleh dibaca publik.
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <Card
          title="Folder"
          action={
            canEdit ? (
              <IconButton icon="plus" label="Folder baru" onPress={() => setDialog({ kind: 'new-folder' })} />
            ) : undefined
          }
          className="self-start"
        >
          <ul className="flex max-h-56 flex-col gap-0.5 overflow-y-auto lg:max-h-[60vh]">
            {folderButton(null, ROOT_FOLDER_LABEL, tree?.root_document_count ?? 0)}
            {folders.map((folder) => folderButton(folder.id, folder.name, folder.documentCount, folder.depth + 1))}
          </ul>
          {tree && folders.length === 0 && (
            <p className="mt-3 text-xs text-default-500">Kelompokkan dokumen dengan folder, mis. &quot;Produk&quot;, &quot;Kebijakan&quot;.</p>
          )}
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <Card
            title={selectedFolder?.name ?? ROOT_FOLDER_LABEL}
            description={
              usage
                ? `${usage.document_count} dari ${status.limits.max_documents} dokumen · ${formatBytes(usage.storage_bytes)} dari ${status.limits.max_storage_mb} MB`
                : undefined
            }
            action={
              canEdit && selectedFolder ? (
                <div className="flex gap-1.5">
                  <IconButton icon="edit" label="Ganti nama folder" onPress={() => setDialog({ kind: 'rename-folder', folder: selectedFolder })} />
                  <IconButton icon="reorder" label="Pindahkan folder" onPress={() => setDialog({ kind: 'move-folder', folder: selectedFolder })} />
                  <IconButton icon="trash" label="Hapus folder" tone="danger" onPress={() => void removeFolder(selectedFolder)} />
                </div>
              ) : undefined
            }
          >
            {selectedFolder?.name === AUTO_FOLDER_NAME && selectedFolder.parentId === null && (
              <p className="mb-3 rounded-[10px] bg-primary-50 px-3 py-2 text-xs text-primary-700">
                Dokumen di folder ini dibuat dari tombol &quot;Kirim ke Asisten AI&quot; di menu Produk &amp; Jasa, FAQ, Master
                Flow, Lokasi, Portofolio, dan Identitas. Ubah datanya di menu asal lalu kirim ulang; perubahan langsung di
                dokumen ini akan tertimpa.
              </p>
            )}
            {canEdit && (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInput.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInput.current?.click();
                  }
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[12px] border-2 border-dashed px-4 py-6 text-center transition-colors ${
                  dragging ? 'border-primary bg-primary-50' : 'border-default-300 hover:border-primary hover:bg-default-50'
                }`}
              >
                <Icon name="upload" size={24} className="text-primary" />
                <p className="text-sm font-semibold text-foreground">
                  {uploading ? 'Mengunggah…' : 'Seret dokumen ke sini atau klik untuk memilih'}
                </p>
                <p className="text-xs text-default-500">PDF, DOCX, TXT, atau Markdown · maks. 20 MB per file · masuk ke folder ini</p>
                <input
                  ref={fileInput}
                  type="file"
                  multiple
                  accept={KNOWLEDGE_ACCEPT}
                  className="hidden"
                  onChange={(event) => {
                    void startUploads(Array.from(event.target.files ?? []));
                    event.target.value = '';
                  }}
                />
              </div>
            )}

            {uploads.length > 0 && (
              <ul className="mt-3 flex flex-col gap-2" aria-live="polite">
                {uploads.map((item) => (
                  <li key={item.key} className="rounded-[10px] border border-default-200 px-3 py-2">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="min-w-0 truncate font-medium text-foreground">{item.name}</span>
                      {item.error ? (
                        <button
                          type="button"
                          className="text-xs font-semibold text-default-500 underline"
                          onClick={() => setUploads((current) => current.filter((entry) => entry.key !== item.key))}
                        >
                          Tutup
                        </button>
                      ) : (
                        <span className="text-xs tabular-nums text-default-500">{item.done ? 'Selesai' : `${item.progress}%`}</span>
                      )}
                    </div>
                    {item.error ? (
                      <p className="mt-1 text-xs text-danger">{item.error}</p>
                    ) : (
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-default-100">
                        <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${item.progress}%` }} />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4">
              <Input
                size="sm"
                placeholder="Cari nama dokumen…"
                value={search}
                onValueChange={setSearch}
                startContent={<Icon name="search" size={16} className="text-default-400" />}
                aria-label="Cari dokumen"
                isClearable
                onClear={() => setSearch('')}
              />
            </div>

            {error ? (
              <div role="alert" className="mt-4 rounded-[10px] border border-danger-200 bg-danger-50 p-3 text-sm text-danger-700">
                {error}{' '}
                <button type="button" className="font-semibold underline" onClick={() => void loadDocuments()}>
                  Coba lagi
                </button>
              </div>
            ) : loading ? (
              <p className="py-10 text-center text-sm text-default-500">Memuat dokumen…</p>
            ) : documents.length === 0 ? (
              <EmptyState
                compact
                icon="folder"
                title={query ? 'Tidak ada dokumen yang cocok.' : 'Belum ada dokumen di folder ini.'}
                description={query ? undefined : 'Unggah menu, daftar harga, FAQ, atau kebijakan toko supaya Asisten AI bisa menjawab.'}
              />
            ) : (
              <ul className="mt-4 divide-y divide-default-100">
                {documents.map((document) => (
                  <li key={document.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-foreground" title={document.name}>
                        {document.name}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-default-500">
                        <DocumentStatusBadge status={document.status} />
                        <span>{formatBytes(document.size_bytes)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{DATE_FORMAT.format(new Date(document.updated_at))}</span>
                      </div>
                      {document.status === 'failed' && document.error_message && (
                        <p className="mt-1 text-xs text-danger">{document.error_message}</p>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1.5">
                      <IconButton icon="download" label={`Unduh ${document.name}`} onPress={() => void download(document)} />
                      {canEdit && (
                        <>
                          <IconButton icon="edit" label={`Ganti nama ${document.name}`} onPress={() => setDialog({ kind: 'rename-document', document })} />
                          <IconButton icon="reorder" label={`Pindahkan ${document.name}`} onPress={() => setDialog({ kind: 'move-document', document })} />
                          <IconButton
                            icon="refresh"
                            label={`Proses ulang ${document.name}`}
                            disabled={isDocumentBusy(document.status)}
                            onPress={() => void reindex(document)}
                          />
                          <IconButton icon="trash" label={`Hapus ${document.name}`} tone="danger" onPress={() => void removeDocument(document)} />
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {pageCount > 1 && (
              <div className="mt-4 flex items-center justify-between gap-2 text-sm">
                <Button size="sm" variant="bordered" isDisabled={page <= 1} onPress={() => setPage((p) => p - 1)}>
                  Sebelumnya
                </Button>
                <span className="text-default-500">
                  Halaman {page} dari {pageCount}
                </span>
                <Button size="sm" variant="bordered" isDisabled={page >= pageCount} onPress={() => setPage((p) => p + 1)}>
                  Berikutnya
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>

      <NameDialog
        isOpen={dialog?.kind === 'new-folder'}
        title={`Folder baru di ${selectedFolder?.name ?? ROOT_FOLDER_LABEL}`}
        label="Nama folder"
        confirmLabel="Buat folder"
        maxLength={100}
        onSubmit={createFolder}
        onClose={() => setDialog(null)}
      />
      <NameDialog
        isOpen={dialog?.kind === 'rename-folder'}
        title="Ganti nama folder"
        label="Nama folder"
        initialValue={dialog?.kind === 'rename-folder' ? dialog.folder.name : ''}
        confirmLabel="Simpan"
        maxLength={100}
        onSubmit={(name) => (dialog?.kind === 'rename-folder' ? renameFolder(dialog.folder, name) : Promise.resolve())}
        onClose={() => setDialog(null)}
      />
      <MoveDialog
        isOpen={dialog?.kind === 'move-folder'}
        title="Pindahkan folder"
        folders={folders}
        excludeIds={dialog?.kind === 'move-folder' ? [dialog.folder.id, ...dialog.folder.descendantIds] : []}
        currentId={dialog?.kind === 'move-folder' ? dialog.folder.parentId : null}
        onSubmit={(target) => (dialog?.kind === 'move-folder' ? moveFolder(dialog.folder, target) : Promise.resolve())}
        onClose={() => setDialog(null)}
      />
      <NameDialog
        isOpen={dialog?.kind === 'rename-document'}
        title="Ganti nama dokumen"
        label="Nama dokumen"
        initialValue={dialog?.kind === 'rename-document' ? dialog.document.name : ''}
        confirmLabel="Simpan"
        onSubmit={(name) => (dialog?.kind === 'rename-document' ? renameDocument(dialog.document, name) : Promise.resolve())}
        onClose={() => setDialog(null)}
      />
      <MoveDialog
        isOpen={dialog?.kind === 'move-document'}
        title="Pindahkan dokumen"
        folders={folders}
        currentId={dialog?.kind === 'move-document' ? currentFolderOfDocument(dialog.document) : null}
        onSubmit={(target) => (dialog?.kind === 'move-document' ? moveDocument(dialog.document, target) : Promise.resolve())}
        onClose={() => setDialog(null)}
      />
      {confirmDialog}
    </div>
  );
}
