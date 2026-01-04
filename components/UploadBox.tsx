"use client";

export default function UploadBox() {
  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center bg-gray-50">
        <p className="text-sm opacity-60">
          Upload an image (jpg, png)
        </p>
      </div>

      <button
        disabled
        className="w-full py-4 bg-red-500 text-white rounded-xl opacity-40 cursor-not-allowed"
      >
        Make Angry
      </button>

      <p className="text-xs text-center opacity-40">
        AI coming soon.
      </p>
    </div>
  );
}