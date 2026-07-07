"use client";

import { useEffect, useRef, useState } from "react";

type QrCodeProps = {
  value: string;
  size?: number;
};

/**
 * Renders a real, scannable QR code client-side via the `qrcode` package
 * (bundled at build time, no runtime CDN call — GitHub Pages friendly).
 */
export function QrCode({ value, size = 176 }: QrCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);

    import("qrcode").then((QRCode) => {
      if (cancelled || !canvasRef.current) return;
      QRCode.toCanvas(
        canvasRef.current,
        value,
        { width: size, margin: 1, color: { dark: "#2B1F1B", light: "#FFFFFF" } },
        (err) => {
          if (err) setFailed(true);
        },
      );
    });

    return () => {
      cancelled = true;
    };
  }, [value, size]);

  if (failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className="flex items-center justify-center rounded-xl border border-border bg-neutral-bg text-center text-xs text-text-muted"
      >
        Failed to generate QR code
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className="rounded-xl border border-border"
    />
  );
}
