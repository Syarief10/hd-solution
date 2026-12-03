// Kondisi tiket dan langkah yang perlu dilakukan (revisi dosen pembimbing: alur terpisah per kondisi).
// Satu kondisi = satu keadaan tiket yang butuh tindakan berbeda. Fungsi murni, dipakai kartu
// "Langkah sekarang" di Detail Tiket. Aturan status tetap dijaga status.ts dan database.
import type { SlugTab } from "./detail";
import { adalahStatus, isAktif, STATUS } from "./status";

export type KunciKondisi =
  | "diterima"
  | "estimasi_belum_ada"
  | "menunggu_persetujuan"
  | "estimasi_disetujui"
  | "estimasi_ditolak"
  | "menunggu_komponen"
  | "dikerjakan"
  | "pengujian"
  | "siap_diambil"
  | "siap_dikembalikan"
  | "ditutup";

export type Kondisi = {
  kunci: KunciKondisi;
  nada: "info" | "peringatan" | "sukses" | "bahaya" | "netral";
  judul: string;
  uraian: string;
  /** Tab tempat langkah ini dikerjakan; null jika lewat tombol Perbarui Status atau tidak ada. */
  tab: SlugTab | null;
  labelTab: string | null;
  /** Nama status tujuan setelah langkah ini, untuk tombol utama "Lanjut ke …". Null jika tidak ada. */
  berikutnya: string | null;
};

type DataKondisi = {
  status: string;
  keputusan: string;
  estimasi_biaya: number | null;
  pakai_komponen?: boolean | null;
  spare_part?: { status_pengadaan: string }[];
};

export function kondisiTiket(t: DataKondisi): Kondisi {
  const label = (k: string) => (adalahStatus(k) ? STATUS[k].label : k);
  if (!isAktif(t.status)) {
    return {
      kunci: "ditutup",
      nada: "netral",
      judul: `Tiket ${label(t.status).toLowerCase()}`,
      uraian: "Tiket sudah ditutup dan tidak bisa diperbarui. Riwayat dan transaksinya tetap bisa dilihat.",
      tab: null,
      labelTab: null,
      berikutnya: null,
    };
  }

  switch (t.status) {
    case "diterima":
      return {
        kunci: "diterima",
        nada: "info",
        judul: "Unit baru diterima",
        uraian: "Periksa unit, isi hasil diagnosis, lalu lanjutkan ke tahap Pemeriksaan.",
        tab: "progres",
        labelTab: "Isi hasil diagnosis",
        berikutnya: label("didiagnosis"),
      };
    case "didiagnosis": {
      if (t.keputusan === "disetujui") {
        return {
          kunci: "estimasi_disetujui",
          nada: "sukses",
          judul: "Estimasi disetujui pelanggan",
          uraian: "Pekerjaan boleh dimulai. Jika perlu komponen pengganti, pilih Menunggu Komponen dan catat komponennya.",
          tab: null,
          labelTab: null,
          berikutnya: label("dikerjakan"),
        };
      }
      if (t.keputusan === "ditolak") {
        return {
          kunci: "estimasi_ditolak",
          nada: "bahaya",
          judul: "Estimasi ditolak pelanggan",
          uraian: "Perbaikan tidak dilanjutkan. Siapkan unit untuk diambil tanpa perbaikan, lalu akhiri sebagai Dikembalikan.",
          tab: null,
          labelTab: null,
          berikutnya: `${label("siap_diambil")} (tanpa perbaikan)`,
        };
      }
      if (t.estimasi_biaya === null) {
        return {
          kunci: "estimasi_belum_ada",
          nada: "info",
          judul: "Estimasi belum dibuat",
          uraian: "Isi total atau rincian estimasi biaya dan perkiraan selesai, lalu kirim ke pelanggan.",
          tab: "estimasi",
          labelTab: "Buat estimasi",
          berikutnya: null,
        };
      }
      return {
        kunci: "menunggu_persetujuan",
        nada: "peringatan",
        judul: "Menunggu persetujuan pelanggan",
        uraian: "Kirim estimasi ke pelanggan, lalu catat keputusannya (disetujui atau ditolak) beserta cara konfirmasinya.",
        tab: "estimasi",
        labelTab: "Catat keputusan",
        berikutnya: null,
      };
    }
    case "menunggu_part": {
      const belumTiba = (t.spare_part ?? []).filter((p) => p.status_pengadaan === "dipesan").length;
      return {
        kunci: "menunggu_komponen",
        nada: "peringatan",
        judul: "Menunggu komponen tiba",
        uraian: belumTiba > 0 ? `${belumTiba} komponen belum tiba. Catat saat komponen datang, lalu lanjutkan pengerjaan.` : "Catat tanggal komponen tiba di tab Komponen, lalu lanjutkan pengerjaan.",
        tab: "komponen",
        labelTab: "Catat komponen",
        berikutnya: label("dikerjakan"),
      };
    }
    case "dikerjakan":
      return {
        kunci: "dikerjakan",
        nada: "info",
        judul: "Unit sedang dikerjakan",
        uraian: "Tambahkan catatan pengerjaan berkala. Setelah perbaikan selesai, lanjutkan ke Pengujian.",
        tab: "progres",
        labelTab: "Tambah catatan",
        berikutnya: label("pengujian"),
      };
    case "pengujian":
      return {
        kunci: "pengujian",
        nada: "info",
        judul: "Unit sedang diuji",
        uraian: "Jika lolos, tetapkan biaya akhir dan lanjutkan ke Siap Diambil. Jika gagal, kembalikan ke Dikerjakan.",
        tab: null,
        labelTab: null,
        berikutnya: label("siap_diambil"),
      };
    case "siap_diambil":
      if (t.keputusan === "ditolak") {
        return {
          kunci: "siap_dikembalikan",
          nada: "bahaya",
          judul: "Unit siap dikembalikan",
          uraian: "Estimasi ditolak. Serahkan unit ke pelanggan, lalu akhiri tiket sebagai Dikembalikan.",
          tab: null,
          labelTab: null,
          berikutnya: label("dikembalikan"),
        };
      }
      return {
        kunci: "siap_diambil",
        nada: "sukses",
        judul: "Unit siap diambil",
        uraian: "Terima pembayaran dan serahkan unit dengan PIN pengambilan di tab Transaksi untuk menutup tiket.",
        tab: "transaksi",
        labelTab: "Terima pembayaran",
        berikutnya: label("selesai"),
      };
    default:
      return { kunci: "ditutup", nada: "netral", judul: "Status tidak dikenal", uraian: "", tab: null, labelTab: null, berikutnya: null };
  }
}
