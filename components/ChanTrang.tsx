import Link from "next/link";
import { LAT_TOI } from "@/data/cacSo";

type ThuocTinh = {
  nhan: string;
  duongDan: string;
  huong?: string;
};

// the whole strip is one big "next issue" button
export default function ChanTrang({ nhan, duongDan, huong = LAT_TOI }: ThuocTinh) {
  return (
    <footer className="mt-auto bg-dem">
      <Link
        href={duongDan}
        transitionTypes={[huong]}
        className="group mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-20 gap-y-4 px-5 py-10 md:p-16"
      >
        <span className="font-tieu-de text-[36px] leading-[38px] text-giay lg:w-[550px]">
          THE STORY CONTINUES{" "}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-3">→</span>
        </span>
        <span className="nhan text-[16px] leading-[24px] text-cam">{nhan}</span>
      </Link>
    </footer>
  );
}
