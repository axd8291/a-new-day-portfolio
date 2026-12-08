import { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';

/** Renders every page of a PDF as a canvas inside a vertically scrolling box (works on phones, unlike iframes). */
export function PdfViewer({ src, placeholder, title }: { src?: string | undefined; placeholder: string; title: string }) {
  const pagesRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(src ? 'loading' : 'idle');
  useEffect(() => {
    const host = pagesRef.current;
    if (!src || !host) return;
    let cancelled = false;
    setStatus('loading');
    (async () => {
      try {
        const pdfjs = await import('pdfjs-dist');
        const worker = (await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;
        pdfjs.GlobalWorkerOptions.workerSrc = worker;
        const pdf = await pdfjs.getDocument({ url: src }).promise;
        host.replaceChildren();
        const width = host.clientWidth;
        const ratio = window.devicePixelRatio || 1;
        for (let n = 1; n <= pdf.numPages && !cancelled; n++) {
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width / base.width) * ratio });
          const canvas = document.createElement('canvas');
          canvas.width = viewport.width; canvas.height = viewport.height;
          canvas.className = 'pdf-page';
          canvas.setAttribute('aria-label', `${title}, page ${n} of ${pdf.numPages}`);
          host.appendChild(canvas);
          await page.render({ canvas, canvasContext: canvas.getContext('2d')!, viewport }).promise;
        }
        if (!cancelled) setStatus('ready');
      } catch { if (!cancelled) setStatus('error'); }
    })();
    return () => { cancelled = true; };
  }, [src, title]);
  return (
    <div className="pdf-viewer" role="region" aria-label={`${title} viewer`} tabIndex={0}>
      {!src && <div className="asset-placeholder pdf-placeholder" data-placeholder={placeholder}><FileText size={32} strokeWidth={1.25} aria-hidden="true" /><span>{placeholder}</span><small>Upload file here</small></div>}
      {status === 'loading' && <p className="pdf-status">Loading PDF…</p>}
      {status === 'error' && <p className="pdf-status">This PDF could not be shown.</p>}
      <div ref={pagesRef} className="pdf-pages" />
    </div>
  );
}
