'use client';

import { Button, Textarea } from '@heroui/react';
import { useState } from 'react';

import { askAiAssistant, type AiAskResult } from '@/studio/api/ai-assistant';
import { errorMessage } from '@/studio/api/client';
import { useHasMinRole } from '@/studio/stores/role';
import { notify } from '@/studio/ui/primitives/Toast';

import { Card } from './parts';

const MAX_QUESTION = 1000;

/** Uji tanya dari Studio (tidak di-stream, ⚑D26). Tidak memakai kuota harian widget pengunjung. */
export function AskTab({ websiteId, suggestions }: { websiteId: string; suggestions: string[] }) {
  const canAsk = useHasMinRole('editor');
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [result, setResult] = useState<{ question: string; answer: AiAskResult } | null>(null);

  const ask = async (text = question): Promise<void> => {
    const trimmed = text.trim();
    if (!trimmed || asking) return;
    setQuestion(trimmed);
    setAsking(true);
    try {
      setResult({ question: trimmed, answer: await askAiAssistant(websiteId, trimmed) });
    } catch (err) {
      notify.error('Pertanyaan gagal dijawab.', errorMessage(err));
    } finally {
      setAsking(false);
    }
  };

  if (!canAsk) {
    return (
      <Card title="Uji tanya">
        <p className="text-sm text-default-600">Hanya editor ke atas yang dapat menguji Asisten AI.</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Card
        title="Uji tanya"
        description="Coba pertanyaan yang biasa ditanyakan pengunjung. Jawaban diambil dari dokumen berstatus Siap dan data toko (produk, ongkir, paket acara)."
      >
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            void ask();
          }}
        >
          <Textarea
            aria-label="Pertanyaan"
            placeholder="Mis. Jam berapa toko buka di hari Minggu?"
            value={question}
            onValueChange={setQuestion}
            maxLength={MAX_QUESTION}
            minRows={2}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                void ask();
              }
            }}
          />
          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void ask(suggestion)}
                  className="rounded-full border border-default-200 px-3 py-1 text-xs font-medium text-default-700 hover:border-primary hover:text-primary"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          <div className="flex justify-end">
            <Button type="submit" color="primary" isLoading={asking} isDisabled={!question.trim()}>
              Tanyakan
            </Button>
          </div>
        </form>
      </Card>

      {result && (
        <Card title="Jawaban" description={`“${result.question}”`}>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{result.answer.answer}</p>
          <p className="mt-3 text-xs text-default-400">
            {(result.answer.duration_ms / 1000).toFixed(1)} detik · model {result.answer.chat_model}
          </p>

          <h3 className="mt-5 text-sm font-bold text-foreground">Sumber ({result.answer.sources.length})</h3>
          {result.answer.sources.length === 0 ? (
            <p className="mt-2 text-sm text-default-500">
              Tidak ada potongan dokumen yang relevan. Tambahkan dokumen yang membahas pertanyaan ini.
            </p>
          ) : (
            <ul className="mt-2 flex flex-col gap-2">
              {result.answer.sources.map((source, index) => (
                <li key={`${source.document_id}-${index}`} className="rounded-[10px] border border-default-200 p-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span className="truncate font-semibold text-foreground">{source.document_name}</span>
                      {source.cited && (
                        <span className="shrink-0 rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold text-primary-700">
                          Dikutip
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 tabular-nums text-default-500">kecocokan {Math.round(source.score * 100)}%</span>
                  </div>
                  <p className="mt-1.5 line-clamp-4 text-xs leading-relaxed text-default-600">{source.excerpt}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
