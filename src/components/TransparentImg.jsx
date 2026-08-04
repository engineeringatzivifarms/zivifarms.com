import { useEffect, useRef, useState } from 'react';

/**
 * Loads an image onto a hidden <canvas>, scans every pixel,
 * and makes any pixel close to white (or near-white) fully transparent.
 * Falls back to the original <img> while processing.
 */
export default function TransparentImg({ src, alt, className, threshold = 230 }) {
  const [dataUrl, setDataUrl] = useState(null);

  useEffect(() => {
    if (!src) return;
    setDataUrl(null); // reset on src change

    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width  = img.naturalWidth;
      canvas.height = img.naturalHeight;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = imageData.data; // flat RGBA array

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];

        // How close is this pixel to pure white?
        const brightness = (r + g + b) / 3;
        // How colourful is it? (low saturation = near-grey / near-white)
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const saturation = max === 0 ? 0 : (max - min) / max;

        if (brightness >= threshold && saturation < 0.25) {
          // Gradually fade near-threshold pixels for a soft edge
          const alpha = Math.round(((255 - brightness) / (255 - threshold)) * 255);
          d[i + 3] = Math.max(0, alpha);
        }
      }

      ctx.putImageData(imageData, 0, 0);
      setDataUrl(canvas.toDataURL('image/png'));
    };

    img.src = src;
  }, [src, threshold]);

  // Show transparent result once ready; invisible placeholder while processing
  return (
    <img
      src={dataUrl ?? src}
      alt={alt}
      className={className}
      style={dataUrl ? undefined : { opacity: 0 }}
    />
  );
}
