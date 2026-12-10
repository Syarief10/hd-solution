import type { ReactNode } from "react";

import { Card } from "./Card";
import { cx } from "./cx";

// Kerangka pemuatan per halaman: bentuknya meniru isi halaman supaya layar tidak kosong
// dan tata letak tidak melompat saat data tiba. Semua blok memakai Skeleton (denyut dimatikan
// bagi pengguna yang meminta gerakan dikurangi).

/** Satu blok abu-abu berdenyut. Atur ukuran lewat className. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cx("animate-pulse rounded-md bg-slate-200 motion-reduce:animate-none", className)} />;
}

/** Pembungkus: memberi tahu pembaca layar bahwa halaman sedang dimuat. */
function Kerangka({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="status" aria-busy="true" className={cx("flex flex-col gap-4 md:gap-5", className)}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

function JudulHalaman({ aksi = false }: { aksi?: boolean }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3" aria-hidden="true">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-44 md:h-8" />
        <Skeleton className="h-3.5 w-64 max-w-full" />
      </div>
      {aksi && (
        <div className="flex gap-2">
          <Skeleton className="h-10 w-32 rounded-lg" />
          <Skeleton className="hidden h-10 w-28 rounded-lg md:block" />
        </div>
      )}
    </div>
  );
}

function KartuAngka({ jumlah, kolom }: { jumlah: number; kolom: string }) {
  return (
    <div aria-hidden="true" className={cx("grid grid-cols-2 gap-3", kolom)}>
      {Array.from({ length: jumlah }, (_, i) => (
        <Card key={i} className="flex flex-col gap-2.5 p-4 md:p-5">
          <div className="flex items-start justify-between">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="hidden size-8 rounded-lg md:block" />
          </div>
          <Skeleton className="h-8 w-20" />
          <Skeleton className="h-3 w-32" />
        </Card>
      ))}
    </div>
  );
}

function JudulKartu({ lebar = "w-36" }: { lebar?: string }) {
  return (
    <div aria-hidden="true" className="flex items-center justify-between px-4 pt-4 pb-2 md:px-5">
      <div className="flex flex-col gap-1.5">
        <Skeleton className={cx("h-4", lebar)} />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

const LEBAR = ["w-20", "w-32", "w-28", "w-24", "w-36", "w-16"];

/** Baris tabel: kolom pertama tebal (nomor tiket), kolom terakhir berbentuk lencana. */
function BarisTabel({ baris, kolom }: { baris: number; kolom: number }) {
  return (
    <div aria-hidden="true" className="flex flex-col px-4 pb-3 md:px-5">
      {Array.from({ length: baris }, (_, i) => (
        <div key={i} className="flex items-center gap-4 border-b border-slate-100 py-3.5 last:border-b-0">
          <Skeleton className="h-3.5 w-24 shrink-0" />
          {Array.from({ length: kolom - 2 }, (_, j) => (
            <Skeleton key={j} className={cx("h-3", LEBAR[(i + j) % LEBAR.length], j > 1 && "hidden md:block")} />
          ))}
          <Skeleton className="ml-auto h-5.5 w-24 shrink-0 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** Kartu berisi daftar baris (aktivitas, garansi, dan sejenisnya). */
function DaftarKartu({ baris, lebarJudul }: { baris: number; lebarJudul?: string }) {
  return (
    <Card>
      <JudulKartu lebar={lebarJudul} />
      <div aria-hidden="true" className="flex flex-col px-4 pb-4 md:px-5">
        {Array.from({ length: baris }, (_, i) => (
          <div key={i} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-b-0">
            <Skeleton className="size-8 shrink-0 rounded-full" />
            <div className="flex flex-1 flex-col gap-1.5">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="h-3 w-12 shrink-0" />
          </div>
        ))}
      </div>
    </Card>
  );
}

function BilahFilter() {
  return (
    <Card className="flex flex-col gap-3 p-4 md:p-5" aria-hidden="true">
      <div className="flex gap-1 overflow-hidden">
        {["w-28", "w-20", "w-24", "w-24"].map((w, i) => (
          <Skeleton key={i} className={cx("h-8 rounded-lg", w)} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-10 rounded-[10px]" />
        ))}
      </div>
    </Card>
  );
}

/** Dashboard: empat kartu angka, antrean prioritas, lalu status dan aktivitas. */
export function SkeletonDasbor({ label = "Memuat dashboard…" }: { label?: string }) {
  return (
    <Kerangka label={label}>
      <KartuAngka jumlah={4} kolom="md:grid-cols-4" />
      <div className="grid items-start gap-4 md:gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <JudulKartu lebar="w-44" />
          <BarisTabel baris={6} kolom={5} />
        </Card>
        <div className="flex flex-col gap-4">
          <Card>
            <JudulKartu />
            <div aria-hidden="true" className="flex flex-col gap-3.5 px-5 pb-5">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-6" />
                  </div>
                  <Skeleton className="h-1.5 w-full rounded-full" />
                </div>
              ))}
            </div>
          </Card>
          <DaftarKartu baris={3} />
        </div>
      </div>
    </Kerangka>
  );
}

/** Daftar tiket: judul, bilah filter, lalu tabel. */
export function SkeletonDaftarTiket({ label = "Memuat tiket…", denganJudul = true }: { label?: string; denganJudul?: boolean }) {
  return (
    <Kerangka label={label}>
      {denganJudul && <JudulHalaman aksi />}
      {denganJudul && <BilahFilter />}
      <Card className="overflow-hidden">
        <div aria-hidden="true" className="flex items-center gap-4 border-b border-border bg-slate-50 px-4 py-3 md:px-5">
          {["w-16", "w-24", "w-20", "w-16", "w-20"].map((w, i) => (
            <Skeleton key={i} className={cx("h-3", w, i > 2 && "hidden md:block")} />
          ))}
        </div>
        <BarisTabel baris={8} kolom={6} />
      </Card>
    </Kerangka>
  );
}

/** Detail tiket: jejak, kartu kepala, tab, lalu kolom isi dan kolom samping. */
export function SkeletonDetailTiket({ label = "Memuat detail tiket…" }: { label?: string }) {
  return (
    <Kerangka label={label}>
      <Skeleton className="hidden h-3.5 w-56 md:block" />
      <Card className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between md:p-5">
        <div aria-hidden="true" className="flex flex-col gap-2.5">
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
          <Skeleton className="h-3.5 w-72 max-w-full" />
        </div>
        <Skeleton className="h-10 w-full rounded-lg md:w-40" />
      </Card>
      <div className="grid items-start gap-4 md:gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-4 md:gap-5">
          <div aria-hidden="true" className="flex gap-5 border-b border-border pb-3">
            {["w-24", "w-16", "w-20", "w-20", "w-16"].map((w, i) => (
              <Skeleton key={i} className={cx("h-4", w, i > 2 && "hidden md:block")} />
            ))}
          </div>
          <Card className="flex flex-col gap-4 p-4 md:p-5">
            <Skeleton className="h-4 w-40" />
            <div aria-hidden="true" className="grid grid-cols-[120px_minmax(0,1fr)] gap-x-3 gap-y-3.5">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="contents">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className={cx("h-3.5", LEBAR[i % LEBAR.length])} />
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex flex-col gap-3 p-4 md:p-5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-20 w-full rounded-lg" />
          </Card>
        </div>
        <Card className="flex flex-col gap-3 p-4 md:p-5">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-36 w-full rounded-lg" />
          <Skeleton className="h-10 w-full rounded-lg" />
        </Card>
      </div>
    </Kerangka>
  );
}

/** Rekap pendapatan: judul, filter periode, tiga kartu angka, grafik, tabel transaksi. */
export function SkeletonRekap({ label = "Memuat rekap…" }: { label?: string }) {
  return (
    <Kerangka label={label}>
      <JudulHalaman />
      <Card className="flex flex-col gap-3 p-4 md:flex-row md:items-end md:p-5">
        <Skeleton className="h-9 w-64 max-w-full rounded-[10px]" />
        <Skeleton className="h-10 w-44 rounded-[10px]" />
      </Card>
      <KartuAngka jumlah={3} kolom="md:grid-cols-3" />
      <Card>
        <JudulKartu lebar="w-40" />
        <div aria-hidden="true" className="flex h-48 items-end gap-2 px-5 pb-5">
          {["h-20", "h-32", "h-14", "h-40", "h-24", "h-44", "h-20", "h-36", "h-16", "h-28", "h-36", "h-24"].map((t, i) => (
            <Skeleton key={i} className={cx("flex-1 rounded-t-md rounded-b-none", t)} />
          ))}
        </div>
      </Card>
      <Card>
        <JudulKartu lebar="w-40" />
        <BarisTabel baris={5} kolom={5} />
      </Card>
    </Kerangka>
  );
}

/** Garansi komponen: bilah filter lalu tabel. Judul halaman sudah tampil di luar. */
export function SkeletonGaransi({ label = "Memuat garansi…" }: { label?: string }) {
  return (
    <Kerangka label={label}>
      <Card className="flex flex-col gap-3 p-3 md:flex-row md:items-center md:justify-between md:p-4">
        <div aria-hidden="true" className="flex gap-1 overflow-hidden">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-10 w-full rounded-lg md:w-64" />
      </Card>
      <Card className="overflow-hidden">
        <BarisTabel baris={6} kolom={6} />
      </Card>
    </Kerangka>
  );
}

/** Tanda terima: lembar sempit berisi pasangan label dan isi. */
export function SkeletonTandaTerima({ label = "Memuat tanda terima…" }: { label?: string }) {
  return (
    <Kerangka label={label} className="mx-auto w-full max-w-[560px]">
      <Card className="flex flex-col gap-5 p-6">
        <div aria-hidden="true" className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
        <div aria-hidden="true" className="grid grid-cols-[120px_minmax(0,1fr)] gap-x-3 gap-y-3.5 border-y border-border py-4">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="contents">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className={cx("h-3.5", LEBAR[i % LEBAR.length])} />
            </div>
          ))}
        </div>
        <Skeleton className="h-16 w-full" />
      </Card>
    </Kerangka>
  );
}

/** Halaman status untuk pelanggan: judul perangkat, kartu langkah, rincian. */
export function SkeletonStatusPelanggan({ label = "Memuat status servis…" }: { label?: string }) {
  return (
    <Kerangka label={label}>
      <Skeleton className="h-7 w-52" />
      <Card className="flex items-start gap-3 p-4">
        <Skeleton className="size-9 shrink-0 rounded-full" />
        <div aria-hidden="true" className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </Card>
      <Card className="flex flex-col gap-4 p-4">
        <div aria-hidden="true" className="flex gap-1.5">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-1.5 flex-1 rounded-full" />
          ))}
        </div>
        <div aria-hidden="true" className="grid grid-cols-[120px_minmax(0,1fr)] gap-x-3 gap-y-3.5">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="contents">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className={cx("h-3.5", LEBAR[i % LEBAR.length])} />
            </div>
          ))}
        </div>
      </Card>
    </Kerangka>
  );
}
