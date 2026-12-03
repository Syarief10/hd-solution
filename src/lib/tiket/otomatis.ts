// Status otomatis (revisi dosen pembimbing): data yang sudah terisi dan tersimpan langsung
// memajukan status tiket, tanpa teknisi membuka dialog Perbarui Status.
// Hanya perpindahan yang tidak ambigu dan sah menurut aturan transisi yang dibuat otomatis.
// Siap Diambil, Selesai, Dikembalikan, dan Dibatalkan tetap manual karena butuh catatan, biaya,
// pembayaran, atau keputusan manusia.
import type { KodeStatus } from "./status";

export type DataOtomatis = {
  status: string;
  keputusan: string;
  diagnosis: string | null;
  spare_part: { status_pengadaan: string }[];
};

export type LangkahOtomatis = { ke: KodeStatus; alasan: string };

/** Satu langkah berikutnya, atau null jika tidak ada yang bisa dimajukan otomatis. */
export function langkahOtomatis(t: DataOtomatis): LangkahOtomatis | null {
  const adaDipesan = t.spare_part.some((p) => p.status_pengadaan === "dipesan");
  const adaKomponen = t.spare_part.length > 0;

  switch (t.status) {
    case "diterima":
      if (t.diagnosis?.trim()) return { ke: "didiagnosis", alasan: "Hasil diagnosis sudah diisi" };
      return null;
    case "didiagnosis":
      if (t.keputusan !== "disetujui") return null;
      return adaDipesan
        ? { ke: "menunggu_part", alasan: "Estimasi disetujui dan ada komponen yang masih dipesan" }
        : { ke: "dikerjakan", alasan: "Estimasi disetujui pelanggan" };
    case "menunggu_part":
      if (adaKomponen && !adaDipesan) return { ke: "dikerjakan", alasan: "Semua komponen sudah tiba" };
      return null;
    case "dikerjakan":
      if (adaDipesan) return { ke: "menunggu_part", alasan: "Ada komponen yang masih dipesan" };
      return null;
    default:
      return null;
  }
}

/** Rangkaian langkah otomatis dari keadaan sekarang (contoh Diterima → Pemeriksaan → Dikerjakan). Maks 3. */
export function rangkaiOtomatis(t: DataOtomatis): LangkahOtomatis[] {
  const hasil: LangkahOtomatis[] = [];
  let sekarang = t;
  for (let i = 0; i < 3; i++) {
    const l = langkahOtomatis(sekarang);
    if (!l) break;
    hasil.push(l);
    sekarang = { ...sekarang, status: l.ke };
  }
  return hasil;
}
