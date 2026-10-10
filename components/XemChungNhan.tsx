"use client";

import Image from "next/image";
import type { ChungNhan } from "@/data/chungNhan";

const maKhung = (ma: string) => `xem-${ma}`;

type ThuocTinhNut = {
  ma: string;
  className?: string;
  children: React.ReactNode;
};

// anything that opens a certificate. it's an <a> so it can sit in the middle of a sentence
export function NutXem({ ma, className, children }: ThuocTinhNut) {
  return (
    <a
      href={`#${maKhung(ma)}`}
      aria-haspopup="dialog"
      className={className}
      onClick={(suKien) => {
        suKien.preventDefault();
        (document.getElementById(maKhung(ma)) as HTMLDialogElement | null)?.showModal();
      }}
    >
      {children}
    </a>
  );
}

export function KhungXem({ ma, chungNhan }: { ma: string; chungNhan: ChungNhan }) {
  return (
    <dialog
      id={maKhung(ma)}
      aria-labelledby={`ten-${ma}`}
      className="khung-xem m-auto w-[min(1120px,calc(100vw-32px))] max-w-none bg-dem text-giay"
      // the padding lives on the inner div, so a click on the dialog itself can only be the backdrop
      onClick={(suKien) => {
        if (suKien.target === suKien.currentTarget) suKien.currentTarget.close();
      }}
    >
      <div className="flex max-h-[calc(100dvh-32px)] flex-col gap-[18px] p-6">
        <div className="flex items-start gap-6">
          <h2 id={`ten-${ma}`} className="flex-1 text-[21px] leading-[30px] font-bold">
            {chungNhan.tieuDe}
          </h2>
          {/* native close, Esc works too, zero JS */}
          <form method="dialog" className="flex">
            <button className="nhan cursor-pointer text-[32px] leading-[30px] text-cam transition-colors hover:text-giay">
              CLOSE ×
            </button>
          </form>
        </div>
        <div className="relative aspect-[1072/690] min-h-0 flex-1 bg-giay">
          <Image src={chungNhan.anh} alt={chungNhan.tieuDe} fill loading="lazy" className="object-contain" />
        </div>
        <div className="grid grid-cols-[760fr_288fr] gap-6">
          <p className="nhan text-[14px] leading-[17px]">{chungNhan.nhanTrang ?? "CERTIFICATE / FULL VIEW"}</p>
          <a
            href={chungNhan.tepGoc}
            target="_blank"
            rel="noreferrer"
            className="lien-ket justify-self-start text-[14px] leading-[17px] text-cam"
          >
            {"ORIGINAL FILE  ↗"}
          </a>
        </div>
      </div>
    </dialog>
  );
}
