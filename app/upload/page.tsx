"use client";

import { useState, useRef } from "react";

type SlotKey =
  | "hackathon-01"
  | "hackathon-02"
  | "hackathon-03"
  | "hackathon-04"
  | "team-01"
  | "winning-01"
  | "product-01"
  | "launch-01"
  | "hero"
  | "notion";

interface SlotConfig {
  key: SlotKey;
  label: string;
  hint: string;
}

const slots: SlotConfig[] = [
  { key: "hackathon-01", label: "Hackathon Photo 1",    hint: "You & teammate at laptop" },
  { key: "hackathon-02", label: "Hackathon Photo 2",    hint: "Speaking on stage / mic" },
  { key: "hackathon-03", label: "Hackathon Photo 3",    hint: "HACK-AI-THON leaderboard" },
  { key: "hackathon-04", label: "Hackathon Photo 4",    hint: "Coding late night" },
  { key: "team-01",      label: "Event Photo",          hint: "BrewingSec / any event" },
  { key: "winning-01",   label: "Win / Certificate",    hint: "Gemini Hack Day certificate" },
  { key: "product-01",   label: "Result Screenshot",    hint: "GEMINI EXE 2.0 Top 4" },
  { key: "launch-01",    label: "Other Screenshot",     hint: "Meta x Scaler / any proof" },
  { key: "hero",         label: "Hero Preview",         hint: "Notion template screenshot (hero)" },
  { key: "notion",       label: "Notion Full Preview",  hint: "Full Notion workspace screenshot" },
];

type Status = "idle" | "uploading" | "done" | "error";

export default function UploadPage() {
  const [previews, setPreviews] = useState<Partial<Record<SlotKey, string>>>({});
  const [statuses, setStatuses] = useState<Partial<Record<SlotKey, Status>>>({});
  const [errors, setErrors]     = useState<Partial<Record<SlotKey, string>>>({});
  const inputRefs = useRef<Partial<Record<SlotKey, HTMLInputElement | null>>>({});

  const handleFile = async (slot: SlotKey, file: File) => {
    const url = URL.createObjectURL(file);
    setPreviews((p) => ({ ...p, [slot]: url }));
    setStatuses((s) => ({ ...s, [slot]: "uploading" }));
    setErrors((e) => ({ ...e, [slot]: undefined }));

    const form = new FormData();
    form.append("slot", slot);
    form.append("file", file);

    try {
      const res  = await fetch("/api/upload", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok || json.error) throw new Error(json.error || "Upload failed");
      setStatuses((s) => ({ ...s, [slot]: "done" }));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setStatuses((s) => ({ ...s, [slot]: "error" }));
      setErrors((e) => ({ ...e, [slot]: msg }));
    }
  };

  // count how many are done
  const doneCount = slots.filter((s) => statuses[s.key] === "done").length;
  const anyDone   = doneCount > 0;

  // hard-reload main site so browser fetches fresh images
  const goToSite = () => {
    window.location.href = "/?v=" + Date.now();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-2">
          <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Admin
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Upload Photos
          </h1>
          <p className="text-zinc-500 text-sm max-w-lg">
            Click each slot → pick photo → auto saves. After uploading, click
            &quot;View Site&quot; to see them live.
          </p>
        </div>

        {/* View Site banner — shows after any upload */}
        {anyDone && (
          <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-zinc-900 border border-green-800">
            <div>
              <p className="text-green-400 text-sm font-semibold">
                ✅ {doneCount} / {slots.length} photos uploaded
              </p>
              <p className="text-zinc-500 text-xs mt-0.5">
                Click &quot;View Site&quot; to see your photos on the website.
              </p>
            </div>
            <button
              onClick={goToSite}
              className="shrink-0 px-6 py-2.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              View Site →
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {slots.map((slot) => {
            const status  = statuses[slot.key] ?? "idle";
            const preview = previews[slot.key];
            const errMsg  = errors[slot.key];

            return (
              <div
                key={slot.key}
                className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-900 border border-zinc-800"
              >
                {/* Preview / click area */}
                <button
                  type="button"
                  onClick={() => inputRefs.current[slot.key]?.click()}
                  className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 group"
                  aria-label={`Upload ${slot.label}`}
                >
                  {preview ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={preview}
                      alt={slot.label}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      <svg
                        className="w-8 h-8 text-zinc-600 group-hover:text-zinc-400 transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                      </svg>
                      <span className="text-xs text-zinc-600 group-hover:text-zinc-400">
                        Click to upload
                      </span>
                    </div>
                  )}

                  {/* Uploading overlay */}
                  {status === "uploading" && (
                    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                      <span className="text-white text-xs font-medium animate-pulse">
                        Saving…
                      </span>
                    </div>
                  )}

                  {/* Done badge */}
                  {status === "done" && (
                    <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* Label row */}
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-white">{slot.label}</span>
                  <span className="text-xs text-zinc-500">{slot.hint}</span>
                  {errMsg  && <span className="text-xs text-red-400 mt-1">{errMsg}</span>}
                  {status === "done" && <span className="text-xs text-green-400 mt-1">Saved ✓</span>}
                </div>

                {/* Hidden input */}
                <input
                  ref={(el) => { inputRefs.current[slot.key] = el; }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  aria-label={`File input for ${slot.label}`}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(slot.key, file);
                  }}
                />

                {/* Button */}
                <button
                  type="button"
                  onClick={() => inputRefs.current[slot.key]?.click()}
                  className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm text-zinc-300 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  {status === "done" ? "Replace Photo" : "Choose Photo"}
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom view site button */}
        {anyDone && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={goToSite}
              className="px-8 py-3.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              View Site with Photos →
            </button>
          </div>
        )}

        {/* Back link */}
        <div className="mt-6 text-center">
          <button
            onClick={goToSite}
            className="text-sm text-zinc-500 hover:text-white transition-colors underline underline-offset-4"
          >
            ← Back to website
          </button>
        </div>

      </div>
    </div>
  );
}
