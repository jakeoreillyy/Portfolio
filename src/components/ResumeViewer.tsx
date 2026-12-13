import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
// The legacy build, because the default one only runs in the newest browsers
// (it fails to open any PDF on iOS before 26.2, for one).
import {
  getDocument,
  GlobalWorkerOptions,
  TextLayer,
  type PDFDocumentProxy,
  type PDFPageProxy,
  type RenderTask,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { clampZoom, zoomIn, zoomOut } from "../lib/resumeZoom";
import "./resume-viewer.css";

// Only pages/Resume.tsx loads this (lazily), since pdf.js and its worker
// outweigh the rest of the site together.
GlobalWorkerOptions.workerSrc = workerUrl;

// At 100% the page fills the column, up to this width, so it isn't absurdly
// large on wide screens.
const MAX_FIT_WIDTH = 645;
// Browsers (iOS Safari especially) refuse canvases past roughly this size.
const MAX_CANVAS_PIXELS = 16_000_000;

type PageLink = { url: string; left: number; top: number; width: number; height: number };

function PdfPage({
  doc,
  pageNumber,
  fitWidth,
  zoom,
}: {
  doc: PDFDocumentProxy;
  pageNumber: number;
  fitWidth: number;
  zoom: number;
}) {
  const [page, setPage] = useState<PDFPageProxy | null>(null);
  const [links, setLinks] = useState<PageLink[]>([]);
  const canvasHost = useRef<HTMLDivElement>(null);
  const textHost = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const prevZoom = useRef(zoom);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  // The links and the selectable text layer are placed in fractions of the
  // page (the text through --total-scale-factor), so they're built once and
  // stay aligned at every zoom.
  useEffect(() => {
    let live = true;
    let textLayer: TextLayer | undefined;
    doc.getPage(pageNumber).then(async (p) => {
      const base = p.getViewport({ scale: 1 });
      const annotations = await p.getAnnotations();
      if (!live) return;

      setLinks(
        annotations
          .filter((a) => a.subtype === "Link" && a.url)
          .map((a) => {
            // The viewport flips PDF space (origin bottom-left) to top-left.
            const [x1, y1] = base.convertToViewportPoint(a.rect[0], a.rect[1]);
            const [x2, y2] = base.convertToViewportPoint(a.rect[2], a.rect[3]);
            return {
              url: a.url,
              left: Math.min(x1, x2) / base.width,
              top: Math.min(y1, y2) / base.height,
              width: Math.abs(x2 - x1) / base.width,
              height: Math.abs(y2 - y1) / base.height,
            };
          }),
      );
      setPage(p);

      const container = document.createElement("div");
      container.className = "resume-text-layer";
      textHost.current?.replaceChildren(container);
      textLayer = new TextLayer({
        textContentSource: p.streamTextContent(),
        container,
        viewport: base,
      });
      textLayer.render().catch(() => {}); // rejects when cancelled below
    });
    return () => {
      live = false;
      textLayer?.cancel();
    };
  }, [doc, pageNumber]);

  const base = page?.getViewport({ scale: 1 });
  const scale = base && fitWidth > 0 ? (fitWidth / base.width) * zoom : 0;

  // The page resizes at once (the old bitmap just stretches) and the sharp
  // redraw follows once zooming settles, into a fresh canvas that is swapped
  // in when done, so there is never a blank frame.
  useEffect(() => {
    if (!page || !scale) return;
    let task: RenderTask | undefined;

    const timer = setTimeout(() => {
      const viewport = page.getViewport({ scale });
      const ratio = Math.min(
        window.devicePixelRatio,
        Math.sqrt(MAX_CANVAS_PIXELS / (viewport.width * viewport.height)),
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width * ratio);
      canvas.height = Math.floor(viewport.height * ratio);
      canvas.className = "block size-full";
      task = page.render({ canvas, viewport, transform: [ratio, 0, 0, ratio, 0, 0] });
      // Zeroing a discarded canvas frees its bitmap now rather than at the next
      // GC, since iOS caps the memory all canvases share.
      task.promise.then(
        () => {
          const old = canvasHost.current?.querySelector("canvas");
          canvasHost.current?.replaceChildren(canvas);
          if (old) old.width = old.height = 0;
        },
        () => {
          canvas.width = canvas.height = 0; // cancelled by a newer zoom, which draws its own
        },
      );
    }, 120);

    return () => {
      clearTimeout(timer);
      task?.cancel();
    };
  }, [page, scale]);

  // Zoom around the middle of what is showing, rather than the top-left
  // corner. Below 100% the frame doesn't scroll, so there is nothing to keep.
  useLayoutEffect(() => {
    const el = frame.current;
    const previous = prevZoom.current;
    prevZoom.current = zoom;
    if (!el || Math.min(previous, zoom) < 1) return;
    const k = zoom / previous;
    el.scrollLeft = (el.scrollLeft + el.clientWidth / 2) * k - el.clientWidth / 2;
    el.scrollTop = (el.scrollTop + el.clientHeight / 2) * k - el.clientHeight / 2;
  }, [zoom]);

  const zoomed = zoom > 1;

  // Grab-to-pan for mouse users once zoomed in (touch and trackpads scroll
  // natively). Presses on links are left alone: capturing the pointer would
  // swallow their click.
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!zoomed || event.pointerType !== "mouse" || event.button !== 0) return;
    if ((event.target as Element).closest("a")) return;
    const el = event.currentTarget;
    drag.current = { x: event.clientX, y: event.clientY, left: el.scrollLeft, top: el.scrollTop };
    el.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    if (!start) return;
    event.currentTarget.scrollLeft = start.left - (event.clientX - start.x);
    event.currentTarget.scrollTop = start.top - (event.clientY - start.y);
  };
  const endDrag = () => {
    drag.current = null;
  };

  // The frame is the page at its fit size, like an image in a box: zooming
  // scales the page inside it and the frame scrolls. At fit size the wheel
  // belongs to the page (and Lenis); zoomed, overscroll-auto still hands the
  // scroll back to the page at the frame's edges.
  return (
    <div
      ref={frame}
      data-lenis-prevent={zoomed || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`resume-frame overflow-auto overscroll-auto! bg-surface ring-1 ring-line-strong ${
        zoomed ? "cursor-grab active:cursor-grabbing" : ""
      }`}
      style={{
        width: fitWidth,
        aspectRatio: base ? `${base.width} / ${base.height}` : "612 / 792",
      }}
    >
      <div
        className="relative mx-auto bg-white"
        style={{
          width: base ? base.width * scale : "100%",
          height: base ? base.height * scale : "100%",
          ["--total-scale-factor" as string]: scale,
        }}
      >
        <div ref={canvasHost} className="absolute inset-0" aria-hidden="true" />
        <div ref={textHost} className="absolute inset-0" />
        {links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            {...(link.url.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={link.url}
            className="absolute"
            style={{
              left: `${link.left * 100}%`,
              top: `${link.top * 100}%`,
              width: `${link.width * 100}%`,
              height: `${link.height * 100}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// The resume's grid cell. The zoom lives in pages/Resume.tsx, whose buttons
// beside this cell render (and prerender) without waiting for pdf.js.
export default function ResumeViewer({
  src,
  zoom,
  setZoom,
}: {
  src: string;
  zoom: number;
  setZoom: Dispatch<SetStateAction<number>>;
}) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [failed, setFailed] = useState(false);
  const [areaWidth, setAreaWidth] = useState(0);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const task = getDocument({ url: src });
    let live = true;
    // Destroying the task on unmount (which also ends the worker) rejects its
    // promise, and that mustn't read as a load failure.
    task.promise.then(
      (loaded) => live && setDoc(loaded),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
      task.destroy();
    };
  }, [src]);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setAreaWidth(el.clientWidth));
    observer.observe(el);
    setAreaWidth(el.clientWidth);
    return () => observer.disconnect();
  }, []);

  // Ctrl/Cmd + wheel (and trackpad pinch, which browsers report the same way)
  // zooms the page instead of the whole browser. React's onWheel is passive, so
  // this needs a native listener to be allowed to preventDefault.
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      // A mouse-wheel notch reports about 100px where a pinch frame reports a
      // few, so cap it: one notch then moves about one zoom step, not 2.7x.
      const delta = Math.max(-20, Math.min(20, event.deltaY));
      setZoom((z) => clampZoom(z * Math.exp(-delta * 0.01)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [setZoom]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "+" || event.key === "=") setZoom(zoomIn);
    else if (event.key === "-") setZoom(zoomOut);
    else if (event.key === "0") setZoom(1);
    else return;
    event.preventDefault();
  };

  const fitWidth = Math.min(MAX_FIT_WIDTH, areaWidth);

  return (
    <div
      ref={area}
      tabIndex={0}
      role="region"
      aria-label="Resume, PDF. Press plus or minus to zoom, zero to reset."
      onKeyDown={onKeyDown}
      className="flex min-w-0 flex-col items-center gap-6 lg:order-first"
    >
      {!doc && !failed && <p className="min-h-[50svh] text-sm text-muted">Loading the resume…</p>}
      {failed && (
        <p className="py-24 text-sm text-muted">
          The resume couldn't be displayed here.{" "}
          <a href={src} className="text-accent underline underline-offset-4">
            Open the PDF directly
          </a>
          .
        </p>
      )}
      {doc &&
        Array.from({ length: doc.numPages }, (_, i) => (
          <PdfPage key={i} doc={doc} pageNumber={i + 1} fitWidth={fitWidth} zoom={zoom} />
        ))}
    </div>
  );
}
