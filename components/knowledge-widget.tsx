'use client';

import { useEffect } from 'react';
import Script from 'next/script';

const WIDGETS = {
  studio: {
    key: process.env.NEXT_PUBLIC_KNOWLEDGE_WIDGET_KEY?.trim(),
    base: process.env.NEXT_PUBLIC_KNOWLEDGE_SERVICE_URL?.trim().replace(/\/+$/, ''),
  },
  landing: {
    key: process.env.NEXT_PUBLIC_LANDING_KNOWLEDGE_WIDGET_KEY?.trim(),
    base: process.env.NEXT_PUBLIC_LANDING_KNOWLEDGE_SERVICE_URL?.trim().replace(/\/+$/, ''),
  },
} as const;

type WidgetContext = keyof typeof WIDGETS;

declare global {
  interface Window {
    BagdjaKnowledge?: { destroy: () => void };
  }
}

/**
 * Loads the Bagdja Knowledge widget configured for either the public landing page or Studio.
 */
export function KnowledgeWidget({
  context = 'studio',
  mobileOffsetBottom = 84,
}: { context?: WidgetContext; mobileOffsetBottom?: number } = {}) {
  const { key, base } = WIDGETS[context];

  useEffect(() => () => window.BagdjaKnowledge?.destroy(), [context]);

  if (!key || !base) return null;
  return (
    <>
      <style>{`@media (max-width: 767px) { :root { --bagdja-knowledge-offset-bottom: ${mobileOffsetBottom}px; } }`}</style>
      <Script id={`bagdja-knowledge-widget-${context}`} src={`${base}/widget.js`} data-key={key} strategy="lazyOnload" />
    </>
  );
}
