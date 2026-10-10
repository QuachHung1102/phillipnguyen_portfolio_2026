import Image from "next/image";

type ThuocTinh = {
  src: string;
  alt: string;
  className?: string;
  // show the whole picture instead of filling the box
  vua?: boolean;
  // crop copied from the design, in % of the box: [width, height, left, top]
  cat?: [number, number, number, number];
  taiTruoc?: boolean;
};

// the box decides the size, the photo just moves in
export default function Anh({ src, alt, className = "", vua = false, cat, taiTruoc = false }: ThuocTinh) {
  const hinh = (
    <Image src={src} alt={alt} fill preload={taiTruoc} className={vua ? "object-contain" : cat ? "" : "object-cover"} />
  );

  return (
    <span className={`relative block overflow-hidden ${className}`}>
      {cat ? (
        <span
          className="absolute"
          style={{ width: `${cat[0]}%`, height: `${cat[1]}%`, left: `${cat[2]}%`, top: `${cat[3]}%` }}
        >
          {hinh}
        </span>
      ) : (
        hinh
      )}
    </span>
  );
}
