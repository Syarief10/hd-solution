import Image from "next/image";

import { cx } from "@/components/ui";

/** Logo toko (berkas dari pemilik di public/logo-hd.jpg), dipotong bulat agar latar abu-abu gambar tidak terlihat. */
export function LogoHD({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-hd.jpg"
      alt="Logo HD Solution Computer"
      width={256}
      height={256}
      priority
      className={cx("size-[38px] shrink-0 rounded-full object-cover", className)}
    />
  );
}
