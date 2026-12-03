import { describe, expect, it } from "vitest";

import { kondisiTiket } from "@/lib/tiket/kondisi";

const dasar = { keputusan: "menunggu", estimasi_biaya: null as number | null };

describe("kondisiTiket", () => {
  it("setiap kondisi punya langkah sendiri", () => {
    expect(kondisiTiket({ ...dasar, status: "diterima" }).kunci).toBe("diterima");
    expect(kondisiTiket({ ...dasar, status: "didiagnosis" }).kunci).toBe("estimasi_belum_ada");
    expect(kondisiTiket({ ...dasar, status: "didiagnosis", estimasi_biaya: 150000 }).kunci).toBe("menunggu_persetujuan");
    expect(kondisiTiket({ ...dasar, status: "didiagnosis", estimasi_biaya: 150000, keputusan: "disetujui" }).kunci).toBe("estimasi_disetujui");
    expect(kondisiTiket({ ...dasar, status: "didiagnosis", estimasi_biaya: 150000, keputusan: "ditolak" }).kunci).toBe("estimasi_ditolak");
    expect(kondisiTiket({ ...dasar, status: "menunggu_part" }).kunci).toBe("menunggu_komponen");
    expect(kondisiTiket({ ...dasar, status: "dikerjakan" }).kunci).toBe("dikerjakan");
    expect(kondisiTiket({ ...dasar, status: "pengujian" }).kunci).toBe("pengujian");
    expect(kondisiTiket({ ...dasar, status: "siap_diambil" }).kunci).toBe("siap_diambil");
    expect(kondisiTiket({ ...dasar, status: "siap_diambil", keputusan: "ditolak" }).kunci).toBe("siap_dikembalikan");
  });

  it("status akhir menjadi ditutup tanpa langkah berikutnya", () => {
    for (const status of ["selesai", "dikembalikan", "dibatalkan"]) {
      const k = kondisiTiket({ ...dasar, status });
      expect(k.kunci).toBe("ditutup");
      expect(k.berikutnya).toBeNull();
      expect(k.tab).toBeNull();
    }
  });

  it("tahap berikutnya sesuai alur status", () => {
    expect(kondisiTiket({ ...dasar, status: "diterima" }).berikutnya).toBe("Pemeriksaan");
    expect(kondisiTiket({ ...dasar, status: "dikerjakan" }).berikutnya).toBe("Pengujian");
    expect(kondisiTiket({ ...dasar, status: "pengujian" }).berikutnya).toBe("Siap Diambil");
    expect(kondisiTiket({ ...dasar, status: "siap_diambil", keputusan: "ditolak" }).berikutnya).toBe("Dikembalikan");
  });

  it("menghitung komponen yang belum tiba", () => {
    const k = kondisiTiket({ ...dasar, status: "menunggu_part", spare_part: [{ status_pengadaan: "dipesan" }, { status_pengadaan: "tiba" }, { status_pengadaan: "dipesan" }] });
    expect(k.uraian).toContain("2 komponen belum tiba");
    expect(kondisiTiket({ ...dasar, status: "menunggu_part", spare_part: [] }).tab).toBe("komponen");
  });
});
