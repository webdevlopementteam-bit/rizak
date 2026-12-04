"use client";

import { useState } from "react";

// `toolbar=0` hides the download/print bar in Chrome, Edge and Safari's built-in PDF viewer.
const viewerUrl = (file) => `${file}#toolbar=0&navpanes=0&statusbar=0&view=FitH`;

export default function CertificateViewer({ items }) {
  const [active, setActive] = useState(0);
  const c = items[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-8">
      {/* CERTIFICATE LIST */}
      <div className="flex flex-col gap-3" role="tablist" aria-label="Certificates">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.number}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`group flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                on ? "border-[#d9b77a] bg-white text-[#1c1f22]" : "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
              }`}
            >
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full border-2 text-[10px] font-semibold tracking-wider ${
                  on ? "border-[#d9b77a] bg-[#1f5c6b] text-white" : "border-white/20 text-white/80"
                }`}
              >
                {it.short}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] leading-tight font-semibold">{it.code}</span>
                <span className={`block truncate text-[13px] ${on ? "text-[#666]" : "text-white/60"}`}>{it.title}</span>
              </span>
            </button>
          );
        })}

        <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl border border-white/10 p-4 text-[13px]">
          <div>
            <dt className="text-white/50">Certificate no.</dt>
            <dd className="mt-0.5 font-medium text-white">{c.number}</dd>
          </div>
          <div>
            <dt className="text-white/50">Accreditation</dt>
            <dd className="mt-0.5 font-medium text-white">{c.accreditation}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-white/50">Issued by</dt>
            <dd className="mt-0.5 font-medium text-white">{c.issuer}</dd>
          </div>
        </dl>
      </div>

      {/* SCROLLABLE PDF */}
      <div className="rounded-2xl bg-[#fbfaf7] p-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]">
        <div className="flex items-center justify-between px-3 pt-1 pb-3 text-[12px] text-[#888]">
          <span className="font-medium text-[#1c1f22]">{c.code} · {c.title}</span>
          <span className="hidden sm:inline">Scroll to read</span>
        </div>
        <div className="h-[62vh] max-h-[760px] min-h-[420px] overflow-hidden rounded-lg border border-[#e3dccd] bg-white">
          <object key={c.file} data={viewerUrl(c.file)} type="application/pdf" aria-label={`${c.code} certificate`} className="size-full">
            {/* Shown where the browser has no inline PDF viewer (most Android phones) */}
            <div className="grid size-full place-items-center p-6 text-center">
              <div>
                <p className="text-[22px] font-semibold text-[#1c1f22]">{c.code}</p>
                <p className="mt-1 text-[14px] text-[#666]">{c.title}</p>
                <p className="mt-4 text-[13px] text-[#999]">Certificate no. {c.number}</p>
                <a href={c.file} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full bg-[#1c1f22] px-6 py-2.5 text-[13px] font-medium text-white">
                  Open certificate
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
