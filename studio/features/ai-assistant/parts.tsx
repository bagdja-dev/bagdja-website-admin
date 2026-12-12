'use client';

import { Button, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem } from '@heroui/react';
import { useEffect, useState, type ReactNode } from 'react';

import type { AiDocumentStatus, AiFolderNode } from '@/studio/api/ai-assistant';

export const ROOT_FOLDER_LABEL = 'Folder utama';

const BYTE_UNITS = ['B', 'KB', 'MB', 'GB'];

export function formatBytes(bytes: number): string {
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < BYTE_UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${unit === 0 ? value : value.toFixed(value < 10 ? 1 : 0)} ${BYTE_UNITS[unit]}`;
}

const STATUS_META: Record<AiDocumentStatus, { label: string; className: string }> = {
  uploading: { label: 'Mengunggah', className: 'bg-default-100 text-default-700' },
  pending: { label: 'Antre', className: 'bg-warning-50 text-warning-700' },
  processing: { label: 'Diproses', className: 'bg-primary-50 text-primary' },
  ready: { label: 'Siap', className: 'bg-success-50 text-success-700' },
  failed: { label: 'Gagal', className: 'bg-danger-50 text-danger-700' },
};

export function isDocumentBusy(status: AiDocumentStatus): boolean {
  return status === 'uploading' || status === 'pending' || status === 'processing';
}

export function DocumentStatusBadge({ status }: { status: AiDocumentStatus }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${meta.className}`}>
      {isDocumentBusy(status) && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" aria-hidden="true" />}
      {meta.label}
    </span>
  );
}

/** Kartu bagian (radius 14, border default-200), sama dengan kartu Pengaturan. */
export function Card({
  title,
  description,
  action,
  children,
  className = '',
}: {
  title?: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[14px] border border-default-200 bg-white p-4 sm:p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="text-base font-bold text-foreground">{title}</h2>}
            {description && <p className="mt-1 text-sm text-default-600">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export interface FlatFolder {
  id: number;
  name: string;
  depth: number;
  parentId: number | null;
  documentCount: number;
  /** Semua id turunan (untuk mencegah folder dipindah ke dalam dirinya sendiri). */
  descendantIds: number[];
}

/** Pohon → daftar datar berurutan (depth-first) untuk sidebar dan pilihan folder tujuan. */
export function flattenFolders(nodes: AiFolderNode[], depth = 0): FlatFolder[] {
  const out: FlatFolder[] = [];
  for (const node of nodes) {
    const children = flattenFolders(node.children, depth + 1);
    out.push({
      id: node.id,
      name: node.name,
      depth,
      parentId: node.parent_id,
      documentCount: node.document_count,
      descendantIds: children.map((child) => child.id),
    });
    out.push(...children);
  }
  return out;
}

/** Dialog satu isian nama (folder baru, ganti nama). */
export function NameDialog({
  isOpen,
  title,
  label,
  initialValue = '',
  confirmLabel,
  maxLength = 255,
  onSubmit,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  label: string;
  initialValue?: string;
  confirmLabel: string;
  maxLength?: number;
  onSubmit: (value: string) => Promise<void>;
  onClose: () => void;
}) {
  const [value, setValue] = useState(initialValue);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) setValue(initialValue);
  }, [isOpen, initialValue]);

  const submit = async (): Promise<void> => {
    if (!value.trim()) return;
    setSaving(true);
    try {
      await onSubmit(value.trim());
      onClose();
    } catch {
      // pemanggil sudah menampilkan toast; dialog tetap terbuka agar bisa diperbaiki
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && !saving && onClose()} placement="center" size="sm">
      <ModalContent>
        <ModalHeader className="text-base font-semibold">{title}</ModalHeader>
        <ModalBody>
          <Input
            autoFocus
            label={label}
            labelPlacement="outside"
            value={value}
            maxLength={maxLength}
            onValueChange={setValue}
            onKeyDown={(event) => {
              if (event.key === 'Enter') void submit();
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button variant="bordered" onPress={onClose} isDisabled={saving}>
            Batal
          </Button>
          <Button color="primary" onPress={() => void submit()} isLoading={saving} isDisabled={!value.trim()}>
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

/** Dialog memilih folder tujuan. `null` = folder utama. */
export function MoveDialog({
  isOpen,
  title,
  folders,
  excludeIds = [],
  currentId,
  onSubmit,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  folders: FlatFolder[];
  excludeIds?: number[];
  currentId: number | null;
  onSubmit: (folderId: number | null) => Promise<void>;
  onClose: () => void;
}) {
  const [target, setTarget] = useState<string>('root');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) setTarget(currentId === null ? 'root' : String(currentId));
  }, [isOpen, currentId]);

  const options = [
    { key: 'root', label: ROOT_FOLDER_LABEL },
    ...folders
      .filter((folder) => !excludeIds.includes(folder.id))
      .map((folder) => ({ key: String(folder.id), label: `${'— '.repeat(folder.depth + 1)}${folder.name}` })),
  ];

  const submit = async (): Promise<void> => {
    setSaving(true);
    try {
      await onSubmit(target === 'root' ? null : Number(target));
      onClose();
    } catch {
      // toast dari pemanggil
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && !saving && onClose()} placement="center" size="sm">
      <ModalContent>
        <ModalHeader className="text-base font-semibold">{title}</ModalHeader>
        <ModalBody>
          <Select
            label="Folder tujuan"
            labelPlacement="outside"
            selectedKeys={[target]}
            onSelectionChange={(keys) => setTarget(Array.from(keys)[0]?.toString() ?? 'root')}
            items={options}
          >
            {(option) => <SelectItem key={option.key}>{option.label}</SelectItem>}
          </Select>
        </ModalBody>
        <ModalFooter>
          <Button variant="bordered" onPress={onClose} isDisabled={saving}>
            Batal
          </Button>
          <Button
            color="primary"
            onPress={() => void submit()}
            isLoading={saving}
            isDisabled={target === (currentId === null ? 'root' : String(currentId))}
          >
            Pindahkan
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
