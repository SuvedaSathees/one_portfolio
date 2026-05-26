import frameData from "../frameCount.json";

export const FRAME_COUNT = frameData.count;

/** 1-based frame number (0001–0192) for filesystem paths */
export function frameSrc(index: number) {
  return `/sequence/frame_${(index + 1).toString().padStart(4, "0")}.webp`;
}

export function renderFrame(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) {
  if (!img.complete || img.naturalWidth === 0) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width;
  canvas.height = height;

  const imgRatio = img.width / img.height;
  const canvasRatio = width / height;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (canvasRatio > imgRatio) {
    drawWidth = width;
    drawHeight = width / imgRatio;
    offsetX = 0;
    offsetY = (height - drawHeight) / 2;
  } else {
    drawWidth = height * imgRatio;
    drawHeight = height;
    offsetX = (width - drawWidth) / 2;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}
