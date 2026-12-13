// Zoom levels for the resume, shared by the page's buttons (pages/Resume.tsx)
// and the viewer's keyboard and Ctrl+wheel zoom (components/ResumeViewer.tsx).
// 1 is the page fitted to its column.
const STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];

export const clampZoom = (zoom: number) =>
  Math.min(STEPS[STEPS.length - 1], Math.max(STEPS[0], zoom));

// The next step up or down, or the same zoom at either end. The 0.01 of slack
// treats a wheel-zoomed 1.249 as already being at 1.25.
export const zoomIn = (zoom: number) => STEPS.find((s) => s > zoom + 0.01) ?? zoom;
export const zoomOut = (zoom: number) => STEPS.filter((s) => s < zoom - 0.01).at(-1) ?? zoom;
