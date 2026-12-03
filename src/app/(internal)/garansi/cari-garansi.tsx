"use client";

// Kolom cari Garansi Komponen. Enter menerapkan pencarian (form GET, tetap jalan tanpa JavaScript);
// tombol X bawaan kolom langsung mengosongkan pencarian dan menampilkan daftar awal.
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Ikon } from "@/components/ui";

export function CariGaransi({ awal, status }: { awal: string; status: string }) {
  const router = useRouter();
  const [q, setQ] = useState(awal);

  return (
    <form action="/garansi" method="get" role="search" className="relative w-full md:max-w-[380px]">
      {status !== "semua" && <input type="hidden" name="status" value={status} />}
      <label htmlFor="cari-garansi" className="sr-only">
        Cari garansi
      </label>
      <Ikon nama="search" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
      <input
        id="cari-garansi"
        name="q"
        type="search"
        value={q}
        onChange={(e) => {
          const nilai = e.target.value;
          // Tombol X mengosongkan isian tanpa jenis ketikan (inputType kosong).
          const dariTombolX = nilai === "" && q !== "" && !(e.nativeEvent as InputEvent).inputType;
          setQ(nilai);
          if (dariTombolX) router.push(status === "semua" ? "/garansi" : `/garansi?status=${status}`);
        }}
        placeholder="Cari komponen, pelanggan, atau no. tiket"
        className="block min-h-11 w-full rounded-lg border border-slate-300 bg-surface pr-3 pl-9 text-sm text-ink placeholder:text-slate-500 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none md:min-h-[42px]"
      />
    </form>
  );
}
