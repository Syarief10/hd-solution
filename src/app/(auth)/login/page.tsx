// Login pemilik. Akun dibuat manual di Supabase, tidak ada halaman daftar.
import type { Metadata } from "next";

import { LogoHD } from "@/components/layout/Logo";

import { FormMasuk } from "./form-masuk";

export const metadata: Metadata = {
  title: "Masuk | HD Solution Computer",
};

const FITUR = [
  { judul: "Penerimaan dan status servis", isi: "Catat unit masuk, pantau tiap tahap sampai siap diambil." },
  { judul: "Komponen dan garansi", isi: "Masa garansi dihitung otomatis, tanpa membongkar chat lama." },
  { judul: "Rekap pendapatan", isi: "Ringkasan harian dan bulanan dari pembayaran yang tercatat." },
];

function IkonCentang() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-3.5">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Page() {
  return (
    <main className="flex min-h-screen flex-1 flex-col bg-bg md:flex-row">
      {/* Panel merek: gelap seperti latar logo, dengan aksen kuning dan jingga */}
      <section className="relative isolate hidden w-[46%] max-w-2xl flex-col justify-between overflow-hidden bg-brand p-12 text-white md:flex">
        <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-accent/20 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -left-20 -z-10 size-96 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="flex items-center gap-3">
          <LogoHD className="size-12 ring-2 ring-accent/60" />
          <div>
            <p className="font-semibold leading-tight">HD Solution Computer</p>
            <p className="text-sm text-stone-400">Servis laptop, PC &amp; printer</p>
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-4xl leading-tight font-bold tracking-tight">
            Kelola servis toko
            <span className="block text-accent">dalam satu tempat.</span>
          </h2>
          <ul className="space-y-5">
            {FITUR.map((f) => (
              <li key={f.judul} className="flex gap-3.5">
                <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
                  <IkonCentang />
                </span>
                <span>
                  <span className="block font-semibold">{f.judul}</span>
                  <span className="block text-sm text-stone-400">{f.isi}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-stone-500">Khusus pemilik dan teknisi.</p>
      </section>

      {/* Header mobile */}
      <header className="relative isolate flex items-center gap-3 overflow-hidden bg-brand px-5 py-6 text-white md:hidden">
        <div aria-hidden="true" className="absolute -top-16 -right-10 -z-10 size-48 rounded-full bg-accent/20 blur-3xl" />
        <LogoHD className="size-12 ring-2 ring-accent/60" />
        <div>
          <p className="font-semibold leading-tight">HD Solution Computer</p>
          <p className="text-sm text-stone-400">Servis laptop, PC &amp; printer</p>
        </div>
      </header>

      {/* Form */}
      <section className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold tracking-tight text-ink">Selamat datang</h1>
          <p className="mt-1.5 mb-7 text-sm text-muted">Masuk dengan akun yang diberikan pengelola sistem.</p>

          <div className="rounded-2xl border border-border border-t-4 border-t-accent bg-surface p-6 shadow-sm">
            <FormMasuk />
          </div>

          <p className="mt-6 text-center text-xs text-muted">Lupa kata sandi? Hubungi pengelola sistem.</p>
        </div>
      </section>
    </main>
  );
}
