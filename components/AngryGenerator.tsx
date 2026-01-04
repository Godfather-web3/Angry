"use client";

import { useRef, useState } from "react";

export default function AngryGenerator() {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  function makeAngry() {
    if (!canvasRef.current || !imageSrc) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = imageSrc;

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original
      ctx.drawImage(img, 0, 0);

      // Get pixels
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Rage effect
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.4);     // Red
        data[i + 1] = data[i + 1] * 0.8;            // Green
        data[i + 2] = data[i + 2] * 0.8;            // Blue
      }

      ctx.putImageData(imageData, 0, 0);
    };
  }

  return (
    <div className="mt-12">
      {/* Upload */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleUpload}
        className="hidden"
      />

      <div
        onClick={() => fileRef.current?.click()}
        className="cursor-pointer rounded-3xl border-2 border-dashed border-red-200 p-12 text-center hover:border-red-400 transition"
      >
        <p className="text-lg font-semibold text-gray-700">
          Click to upload image
        </p>
        <p className="mt-2 text-sm text-gray-500">
          PNG, JPG, WEBP supported
        </p>
      </div>

      {/* Preview */}
      {imageSrc && (
        <div className="mt-8 flex flex-col items-center gap-6">
          <canvas ref={canvasRef} className="max-w-full rounded-xl shadow" />

          <button
            onClick={makeAngry}
            className="btn-rage rounded-full bg-red-600 px-8 py-3 text-white font-semibold hover:bg-red-700 transition"
          >
            Make it angry →
          </button>
        </div>
      )}
    </div>
  );
}