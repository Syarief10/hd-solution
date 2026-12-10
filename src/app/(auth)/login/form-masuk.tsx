"use client";

import { Suspense, useActionState, useState } from "react";

import { masuk } from "./actions";
import { InputTujuan } from "./input-tujuan";

const KELAS_INPUT =
  "block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-accent/60";

function IkonMata({ terbuka }: { terbuka: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!terbuka && <path d="M4 4l16 16" />}
    </svg>
  );
}

export function FormMasuk() {
  const [status, aksi, memproses] = useActionState(masuk, undefined);
  const [tampilSandi, setTampilSandi] = useState(false);

  return (
    <form action={aksi} className="space-y-5" noValidate>
      <Suspense fallback={null}>
        <InputTujuan />
      </Suspense>
      {status?.pesan && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-800"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 6a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V6Zm1 8.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5Z"
              clipRule="evenodd"
            />
          </svg>
          <span>{status.pesan}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-sm font-medium text-slate-800">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          defaultValue={status?.email ?? ""}
          className={KELAS_INPUT}
          placeholder="nama@contoh.com"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="kata_sandi" className="block text-sm font-medium text-slate-800">
          Kata sandi
        </label>
        <div className="relative">
          <input
            id="kata_sandi"
            name="kata_sandi"
            type={tampilSandi ? "text" : "password"}
            autoComplete="current-password"
            required
            className={`${KELAS_INPUT} pr-12`}
          />
          <button
            type="button"
            onClick={() => setTampilSandi((v) => !v)}
            aria-pressed={tampilSandi}
            aria-label={tampilSandi ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            title={tampilSandi ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            className="absolute inset-y-1 right-1 flex w-10 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
          >
            <IkonMata terbuka={tampilSandi} />
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={memproses}
        className="w-full rounded-lg bg-brand px-4 py-2.5 font-semibold text-accent transition-colors hover:bg-black focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
      >
        {memproses ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
