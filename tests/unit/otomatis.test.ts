import { describe, expect, it } from "vitest";

import { langkahOtomatis, rangkaiOtomatis, type DataOtomatis } from "@/lib/tiket/otomatis";

const dasar: DataOtomatis = { status: "diterima", keputusan: "menunggu", diagnosis: null, spare_part: [] };
const ada = (status_pengadaan: string) => ({ status_pengadaan });

describe("status otomatis", () => {
  it("diagnosis terisi memajukan Diterima ke Pemeriksaan; diagnosis kosong atau spasi tidak", () => {
    expect(langkahOtomatis({ ...dasar, diagnosis: "Adaptor rusak." })?.ke).toBe("didiagnosis");
    expect(langkahOtomatis({ ...dasar, diagnosis: "   " })).toBeNull();
    expect(langkahOtomatis(dasar)).toBeNull();
  });

  it("estimasi disetujui memajukan Pemeriksaan ke Dikerjakan, atau Menunggu Komponen jika ada yang dipesan", () => {
    expect(langkahOtomatis({ ...dasar, status: "didiagnosis", keputusan: "disetujui" })?.ke).toBe("dikerjakan");
    expect(langkahOtomatis({ ...dasar, status: "didiagnosis", keputusan: "disetujui", spare_part: [ada("dipesan")] })?.ke).toBe("menunggu_part");
    expect(langkahOtomatis({ ...dasar, status: "didiagnosis", keputusan: "menunggu" })).toBeNull();
    expect(langkahOtomatis({ ...dasar, status: "didiagnosis", keputusan: "ditolak" })).toBeNull();
  });

  it("komponen tiba semua memajukan Menunggu Komponen ke Dikerjakan; komponen dipesan sebaliknya", () => {
    expect(langkahOtomatis({ ...dasar, status: "menunggu_part", spare_part: [ada("tiba"), ada("tersedia")] })?.ke).toBe("dikerjakan");
    expect(langkahOtomatis({ ...dasar, status: "menunggu_part", spare_part: [ada("tiba"), ada("dipesan")] })).toBeNull();
    expect(langkahOtomatis({ ...dasar, status: "menunggu_part", spare_part: [] })).toBeNull();
    expect(langkahOtomatis({ ...dasar, status: "dikerjakan", spare_part: [ada("dipesan")] })?.ke).toBe("menunggu_part");
    expect(langkahOtomatis({ ...dasar, status: "dikerjakan", spare_part: [ada("tersedia")] })).toBeNull();
  });

  it("tahap yang butuh keputusan manusia tidak pernah otomatis", () => {
    for (const status of ["pengujian", "siap_diambil", "selesai", "dikembalikan", "dibatalkan"]) {
      expect(langkahOtomatis({ ...dasar, status, keputusan: "disetujui", diagnosis: "x", spare_part: [ada("dipesan")] })).toBeNull();
    }
  });

  it("rangkaian: data lengkap langsung maju beberapa tahap", () => {
    const r = rangkaiOtomatis({ ...dasar, keputusan: "disetujui", diagnosis: "Adaptor rusak." });
    expect(r.map((l) => l.ke)).toEqual(["didiagnosis", "dikerjakan"]);
    expect(rangkaiOtomatis({ ...dasar, status: "pengujian" })).toEqual([]);
  });

  it("tidak berputar antara Dikerjakan dan Menunggu Komponen", () => {
    expect(rangkaiOtomatis({ ...dasar, status: "dikerjakan", spare_part: [ada("dipesan")] }).map((l) => l.ke)).toEqual(["menunggu_part"]);
  });
});
