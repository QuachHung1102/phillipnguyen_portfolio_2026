import { ViewTransition } from "react";
import { LAT_LUI, LAT_TOI } from "@/data/cacSo";

const vao = { [LAT_TOI]: "trang-vao-toi", [LAT_LUI]: "trang-vao-lui", default: "none" };
const ra = { [LAT_TOI]: "trang-ra", [LAT_LUI]: "trang-ra", default: "none" };

// every page wears this, so the next issue can slash in over the old one
export default function KhungTrang({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={vao} exit={ra} default="none">
      <div className="flex flex-1 flex-col bg-nen">{children}</div>
    </ViewTransition>
  );
}
