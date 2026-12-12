'use client';

import Script from 'next/script';

const KEY = process.env.NEXT_PUBLIC_KNOWLEDGE_WIDGET_KEY?.trim();
const BASE = process.env.NEXT_PUBLIC_KNOWLEDGE_SERVICE_URL?.trim().replace(/\/+$/, '');

/**
 * Asisten bantuan Studio (knowledge-service): menjawab fitur & cara pakai Studio dari dokumen yang diisi pemilik App
 * Website Builder di console. Widget key-nya milik App WB, bukan widget tenant (Studio › Asisten AI).
 *
 * Tidak dirender tanpa NEXT_PUBLIC_KNOWLEDGE_WIDGET_KEY + NEXT_PUBLIC_KNOWLEDGE_SERVICE_URL. Origin Studio harus
 * terdaftar di "Website yang boleh memakai widget" pada widget key itu, kalau tidak widget diam (403 di /config).
 *
 * Di layar sempit tombol chat dinaikkan di atas FAB "Tambah …" daftar Studio (`bottom-5`, tinggi 52px) dan bilah
 * aksi bawah, lewat CSS var yang dibaca widget.js.
 */
export function StudioHelpWidget() {
  if (!KEY || !BASE) return null;
  return (
    <>
      <style>{'@media (max-width: 767px) { :root { --bagdja-knowledge-offset-bottom: 84px; } }'}</style>
      <Script id="bagdja-knowledge-widget" src={`${BASE}/widget.js`} data-key={KEY} strategy="lazyOnload" />
    </>
  );
}
