"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CameraModal() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!open) return;

    let mounted = true;

    async function startCamera() {
      setError(null);
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setError("Camera API not supported in this browser");
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (!mounted) return;
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {
            /* autoplay blocked */
          });
        }
      } catch (err: unknown) {
        if (err && typeof err === "object" && "message" in err) {
          const maybeMessage = (err as { message?: unknown }).message;
          setError(typeof maybeMessage === "string" ? maybeMessage : String(maybeMessage));
        } else {
          setError(String(err));
        }
      }
    }

    startCamera();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKey);

    return () => {
      mounted = false;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      // stop tracks when closing
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  }, [open]);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-indigo-600 text-white px-4 py-2 text-sm"
      >
        Open Camera
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />

          <div className="relative z-10 w-[92%] max-w-2xl bg-white dark:bg-[#0b0b0b] rounded-lg shadow-lg p-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold">Camera</h3>
              <button
                aria-label="Close camera"
                onClick={() => setOpen(false)}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>

            <div className="mt-3">
              <div className="w-full aspect-[4/3] bg-black rounded-md overflow-hidden">
                <video ref={videoRef} className="w-full h-full object-cover" playsInline />
              </div>

              <div className="mt-3 text-center">
                {error ? (
                  <div className="text-sm text-red-600">{error}</div>
                ) : (
                  <div className="text-sm text-gray-600 dark:text-gray-300">You Look Umazing!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
