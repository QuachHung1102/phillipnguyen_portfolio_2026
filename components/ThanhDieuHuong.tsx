"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cacSo, LAT_LUI, LAT_TOI } from "@/data/cacSo";

export default function ThanhDieuHuong() {
  const duongDan = usePathname();
  const dangO = cacSo.findIndex((so) => so.duongDan === duongDan);

  return (
    // named so it sits still while the page underneath turns
    <header className="bg-dem" style={{ viewTransitionName: "thanh-dieu-huong" }}>
      <nav
        aria-label="Issues"
        className="mx-auto flex max-w-[1440px] items-center gap-5 overflow-x-auto px-5 py-[22px] xl:gap-7 xl:px-[30px]"
      >
        <Link
          href="/"
          transitionTypes={[LAT_LUI]}
          aria-label="Phillip, back to issue one"
          className="font-tieu-de text-[36px] leading-[32px] text-cam xl:w-[74px]"
        >
          P.
        </Link>
        <Link
          href="/"
          transitionTypes={[LAT_LUI]}
          className="nhan w-[260px] text-[14px] leading-none text-giay transition-colors hover:text-cam max-xl:hidden"
        >
          PHILLIP / TUNG NGUYEN
        </Link>
        {cacSo.map((so, viTri) => (
          <Link
            key={so.duongDan}
            href={so.duongDan}
            // earlier issue = flip back, later one = flip forward
            transitionTypes={[viTri < dangO ? LAT_LUI : LAT_TOI]}
            aria-current={viTri === dangO ? "page" : undefined}
            style={{ "--rong": `${so.rong}px` } as React.CSSProperties}
            // the issue you're reading glows orange, same ink as the monogram
            className="nhan text-[16px] leading-[24px] text-giay transition-colors hover:text-cam aria-[current=page]:text-cam xl:w-(--rong)"
          >
            {so.nhan}
          </Link>
        ))}
      </nav>
    </header>
  );
}
