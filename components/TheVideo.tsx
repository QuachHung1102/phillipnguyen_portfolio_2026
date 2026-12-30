import Anh from "./Anh";
import LienKetNgoai from "./LienKetNgoai";

type ThuocTinh = {
  href: string;
  anh: string;
  alt: string;
  nhan: string;
  tiLe: string;
};

// film still on top, navy caption strip under it, the whole card opens YouTube
export default function TheVideo({ href, anh, alt, nhan, tiLe }: ThuocTinh) {
  return (
    <LienKetNgoai href={href} className="phong-to group block bg-dem">
      <Anh src={anh} alt={alt} className={tiLe} />
      <span className="nhan block px-4 py-[13px] text-[14px] leading-[21px] text-giay underline transition-colors group-hover:text-cam">
        {nhan}
      </span>
    </LienKetNgoai>
  );
}
