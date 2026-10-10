import ChuTach from "./effects/ChuTach";
import HienDan from "./effects/HienDan";

type ThuocTinh = {
  so: string;
  ten: string;
  moTa: string;
  // each issue nudges spacing a little differently, so these stay open
  className?: string;
  lopTen?: string;
  lopMoTa?: string;
};

// kicker, one shouty title, one calm line under it
export default function TieuDeTrang({
  so,
  ten,
  moTa,
  className = "gap-2.5",
  lopTen = "leading-[0.96]",
  lopMoTa = "text-[23px] leading-[30px]",
}: ThuocTinh) {
  return (
    <header className={`flex flex-col ${className}`}>
      <p className="nhan text-[14px] leading-none text-cam">{so}</p>
      <h1 className={`font-tieu-de text-[clamp(52px,6.6vw,86px)] ${lopTen}`}>
        <ChuTach chu={ten} />
      </h1>
      <HienDan khoangCach={20} tre={0.3}>
        <p className={`text-xam ${lopMoTa}`}>{moTa}</p>
      </HienDan>
    </header>
  );
}
