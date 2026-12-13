import { lazy, Suspense, useState } from "react";
import { DownloadIcon, MinusIcon, PlusIcon } from "../components/icons";
import { accentButton } from "../lib/styles";
import { zoomIn, zoomOut } from "../lib/resumeZoom";

// pdf.js is heavy, so it only loads when someone actually opens this page.
const ResumeViewer = lazy(() => import("../components/ResumeViewer"));

// The PDF in public/, and the name the download saves it under.
const PDF_PATH = "/jake-oreilly-resume.pdf";
const PDF_FILENAME = "Jake-OReilly-Resume.pdf";

const toolButton =
  "inline-flex size-8 items-center justify-center rounded border border-line-strong " +
  "text-muted transition-colors hover:border-accent hover:text-foreground " +
  "disabled:pointer-events-none disabled:opacity-40";

const loading = (
  <p className="min-h-[50svh] text-center text-sm text-muted lg:order-first">Loading the resume…</p>
);

// The resume and its controls sit side by side, centred as a pair (stacked and
// each centred on small screens). The controls live here rather than in the
// lazy viewer, so they're in the prerendered HTML and don't move when the
// viewer arrives.
export default function Resume() {
  const [zoom, setZoom] = useState(1);
  const percent = Math.round(zoom * 100);

  return (
    <div className="mx-auto box-content grid max-w-7xl gap-10 px-6 pt-28 pb-24 lg:grid-cols-[minmax(0,645px)_auto] lg:justify-center lg:gap-12">
      <aside className="flex flex-col items-center gap-4 lg:sticky lg:top-28 lg:items-start lg:self-start">
        <h1 className="sr-only">Resume</h1>
        <div role="toolbar" aria-label="Zoom" className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom(zoomOut)}
            disabled={zoomOut(zoom) === zoom}
            aria-label="Zoom out"
            className={toolButton}
          >
            <MinusIcon size={14} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label={`Zoom ${percent}%. Reset to fit`}
            title="Reset to fit"
            className="h-8 min-w-14 rounded border border-line-strong px-2 font-mono text-[12px] text-muted tabular-nums transition-colors hover:border-accent hover:text-foreground"
          >
            {percent}%
          </button>
          <button
            type="button"
            onClick={() => setZoom(zoomIn)}
            disabled={zoomIn(zoom) === zoom}
            aria-label="Zoom in"
            className={toolButton}
          >
            <PlusIcon size={14} />
          </button>
        </div>
        <a href={PDF_PATH} download={PDF_FILENAME} className={accentButton}>
          <DownloadIcon size={14} />
          Download PDF
        </a>
      </aside>

      {/* renderToString can't wait on a lazy chunk (and pdf.js needs a
          browser), so the prerender pass bakes in the loading line alone. */}
      {typeof window === "undefined" ? (
        loading
      ) : (
        <Suspense fallback={loading}>
          <ResumeViewer src={PDF_PATH} zoom={zoom} setZoom={setZoom} />
        </Suspense>
      )}
    </div>
  );
}
