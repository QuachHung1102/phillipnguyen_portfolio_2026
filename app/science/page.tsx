import type { Metadata } from "next";
import Image from "next/image";
import Anh from "@/components/Anh";
import ChanTrang from "@/components/ChanTrang";
import KhungTrang from "@/components/KhungTrang";
import LienKetNgoai from "@/components/LienKetNgoai";
import TieuDeTrang from "@/components/TieuDeTrang";
import { KhungXem, NutXem } from "@/components/XemChungNhan";
import ChuTach from "@/components/effects/ChuTach";
import HienDan from "@/components/effects/HienDan";
import { cacChungNhan, mocDau, mocSau } from "@/data/chungNhan";

export const metadata: Metadata = {
  title: "Science & Engineering",
  description: "From patterns on paper to questions about the real world.",
};

const NHAT_KY_HOC = "https://www.instagram.com/1000daysliving/";
const ANH_KY_THUAT = "https://drive.google.com/drive/folders/1GJZWvo3r_Q-My9aZ1qatBG2LKIohtvx9?usp=drive_link";

const chuyenVatLy = [
  "My journey with Physics and Mathematics began rather unexpectedly. As a child, I was actually terrible at Math and often disliked the sciences simply because I struggled with them.",
  "Everything changed in the summer of eighth grade, when I met a Geometry teacher who taught me to see Mathematics differently. After countless difficult problems, I began to discover the satisfaction of finding patterns, solving puzzles, and understanding the logic behind them.",
  "That curiosity naturally led me to Physics. One day, after solving a difficult mathematical problem, I wondered: Are these numbers merely inventions of our minds, or do they actually describe something real? I found my answer in Physics, where abstract Mathematics could explain something as tangible as a swinging pendulum.",
  "That realization fascinated me. It eventually led me to pursue Physics and enter the Physics-specialized program at HUS High School for Gifted Students—a place I once never imagined I could reach. Today, I continue studying Physics for the same reason that first drew me in: my curiosity about how Mathematics can reveal the world around us.",
];

const chuyenKyThuat = [
  "Physics gradually taught me to understand the world around me, but deep down, I still felt that something was missing: I wanted to take the principles I learned from textbooks and turn them into something that could actually work in the real world. That desire naturally led me to Engineering.",
  "I have always enjoyed figuring out how things work, from taking apart a printer as a child to building LEGO mechanisms, experimenting with Arduino and ESP32, designing parts in CAD, and developing robots for competitions. What excites me most is the process of turning an idea into something tangible—building it, watching it fail, figuring out why, and rebuilding it better.",
  "To me, Engineering is where my curiosity about Physics becomes action. It gives me the tools to transform equations, mechanisms, electronics, and code from ideas on a page into things that can move, respond, and solve real problems. That is the kind of “builder” I hope to become.",
];

// the designer's text boxes run 4px past the padding. we keep that (pr = padding - 4) so lines break in the same spots
function TheCotMoc({ moc, tre }: { moc: (typeof mocSau)[number]; tre: number }) {
  return (
    <HienDan tre={tre} className="khung flex flex-col gap-4 p-6 pr-5">
      <p className="nhan text-[11px] leading-[15px]">{`MILESTONE ${moc.so}`}</p>
      <h3 className={`text-[21px] leading-[28px] font-bold ${moc.gon ? "" : "min-h-[84px]"}`}>
        <NutXem ma={moc.xem[0]} className="transition-colors hover:text-cam">
          {moc.ten}
        </NutXem>
      </h3>
      <div className="flex h-[328px] gap-3 bg-troi p-3.5">
        {moc.xem.map((ma) => (
          <NutXem key={ma} ma={ma} className="loa-sang flex-1">
            <Image src={cacChungNhan[ma].anh} alt={cacChungNhan[ma].tieuDe} fill className="object-contain" />
          </NutXem>
        ))}
      </div>
      <NutXem
        ma={moc.xem[0]}
        className={`nhan self-start text-[12px] leading-[18px] transition-colors hover:text-cam ${moc.gon ? "underline" : ""}`}
      >
        {moc.nhan}
      </NutXem>
    </HienDan>
  );
}

function AnhHarvard({ ma, nhan, tiLe }: { ma: keyof typeof cacChungNhan; nhan: string; tiLe: string }) {
  return (
    <NutXem ma={ma} className="group flex flex-col gap-2">
      <span className="loa-sang block bg-giay p-2.5">
        <span className={`relative block ${tiLe}`}>
          <Image src={cacChungNhan[ma].anh} alt={cacChungNhan[ma].tieuDe} fill className="object-contain" />
        </span>
      </span>
      <span className="nhan text-[11px] leading-[16px] text-giay transition-colors group-hover:text-cam">{nhan}</span>
    </NutXem>
  );
}

const lopChuHarvard = "transition-colors hover:text-cam";

export default function TrangKhoaHoc() {
  return (
    <KhungTrang>
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-11 px-5 py-10 md:p-16">
        <TieuDeTrang
          so="ISSUE 02 / THE SCIENCE ARC"
          ten="THE SCIENCE ARC"
          moTa="From patterns on paper to questions about the real world."
          className="gap-1.5"
          lopTen="leading-[0.95]"
          lopMoTa="text-[23px] leading-[29px]"
        />

        <section className="grid items-start gap-6 lg:grid-cols-[788fr_500fr]">
          <HienDan className="khung flex flex-col gap-4 p-[30px] pr-[26px]">
            <h2 className="nhan text-[14px] leading-none text-cam">{"01 / PHYSICS & MATHEMATICS"}</h2>
            {chuyenVatLy.map((doan) => (
              <p key={doan} className="doan">
                {doan}
              </p>
            ))}
            <LienKetNgoai href={NHAT_KY_HOC} className="lien-ket self-start text-[12px] leading-[20px] text-dem">
              {"EXPLORE MY STUDY JOURNAL  ↗"}
            </LienKetNgoai>
          </HienDan>

          <HienDan tre={0.12} className="flex flex-col gap-[22px] bg-dem p-[30px] text-giay">
            <p className="nhan text-[14px] leading-none text-cam">THE QUESTION</p>
            <p className="font-tieu-de text-[clamp(88px,10.2vw,132px)] leading-[0.9]">
              <ChuTach chu="WHY?" />
            </p>
            <p className="text-[23px] leading-[30px] font-bold">
              Are numbers inventions of our minds, or do they describe something real?
            </p>
            <p className="font-nhan text-[16px] leading-[1.5] whitespace-pre-wrap text-cam">
              {"GEOMETRY  →  PHYSICS\nA SWINGING PENDULUM"}
            </p>
            <LienKetNgoai href={ANH_KY_THUAT} className="phong-to block">
              <Anh
                src="/hinh/khoa-hoc/vat-ly.png"
                alt="Physics work, from Phillip's science and engineering album"
                cat={[100, 141.129, 0, -8.4]}
                className="vien-anh h-[290px]"
              />
            </LienKetNgoai>
          </HienDan>
        </section>

        <section className="grid items-start gap-6 lg:grid-cols-[500fr_788fr]">
          <HienDan className="flex flex-col gap-4 border-2 border-muc bg-cam p-[30px] pr-[26px] text-dem">
            <p className="nhan text-[14px] leading-none">02 / ENGINEERING</p>
            <h2 className="font-tieu-de text-[clamp(56px,6.3vw,82px)] leading-[0.95]">
              <ChuTach chu="THE BUILD ARC" />
            </h2>
            <p className="nhan text-[15px] leading-[23px]">{"LEGO  /  ARDUINO  /  ESP32\nCAD  /  ROBOTICS"}</p>
            <LienKetNgoai href={ANH_KY_THUAT} className="phong-to block">
              <Anh
                src="/hinh/khoa-hoc/ky-thuat.jpg"
                alt="Engineering work in progress"
                className="vien-anh h-[290px]"
              />
            </LienKetNgoai>
            <LienKetNgoai href={ANH_KY_THUAT} className="lien-ket self-start text-[12px] leading-[20px]">
              {"VIEW SCIENCE & ENGINEERING PHOTOS  ↗"}
            </LienKetNgoai>
          </HienDan>

          <HienDan tre={0.12} className="khung flex flex-col gap-4 p-[30px] pr-[26px]">
            {chuyenKyThuat.map((doan) => (
              <p key={doan} className="doan">
                {doan}
              </p>
            ))}
          </HienDan>
        </section>

        <section className="flex flex-col gap-6">
          <header className="flex flex-col gap-1.5">
            <p className="nhan text-[14px] leading-none text-cam">THE MILESTONES</p>
            <h2 className="font-tieu-de text-[clamp(44px,5.25vw,68px)] leading-none">
              <ChuTach chu="AWARDS & ACHIEVEMENTS" />
            </h2>
          </header>
          <p className="nhan text-[12px] leading-[17px]">
            {"PHYSICS / MATHEMATICS / ENGINEERING     ·     CLICK A CERTIFICATE TO EXPLORE"}
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            {mocDau.map((moc, viTri) => (
              <TheCotMoc key={moc.so} moc={moc} tre={viTri * 0.12} />
            ))}
          </div>

          <HienDan className="khung flex gap-3 p-[22px] max-lg:flex-col">
            <div className="flex flex-1 flex-col gap-3">
              <p className="nhan text-[11px] leading-[15px]">MILESTONE 03</p>
              <h3 className="max-w-[380px] text-[18px] leading-[25px] font-bold">
                Finalist, International Applied Physics Olympiad (IAPhO) Jul 2026
              </h3>
            </div>
            <div className="vien-anh relative h-[142px] w-[644px] max-w-full">
              <Anh
                src="/hinh/khoa-hoc/chung-nhan/iapho-chung-ket.png"
                alt="IAPhO finalist announcement"
                cat={[100, 364.886, 0, -184.443]}
                className="h-full"
              />
              {/* frosted fade top and bottom, straight from the mockup */}
              <span className="absolute inset-x-0 top-0 h-[59px] bg-linear-to-b from-[#fcfcfc]/50 to-[#fcfcfc]/0 backdrop-blur-[2px]" />
              <span className="absolute inset-x-0 bottom-0 h-[51px] bg-linear-to-t from-[#fcfcfc]/50 to-[#fcfcfc]/0 backdrop-blur-[2px]" />
            </div>
          </HienDan>

          <HienDan className="grid gap-7 bg-dem p-7 text-giay lg:grid-cols-[380fr_848fr]">
            <div className="flex flex-col gap-[26px]">
              <div className="flex flex-col gap-3">
                <p className="nhan text-[11px] leading-[15px] text-cam">{"THE HARVARD CRIMSON / 2025 / "}</p>
                <h3 className="text-[27px] leading-[37px] font-bold">
                  Champion, The Harvard Crimson Global Quiz Bowl 2025 (Physics), High School Category
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                <p className="nhan text-[11px] leading-[15px] text-cam">TEAM RECOGNITION</p>
                <p className="text-[17px] leading-[23px] font-bold">
                  <NutXem ma="harvardChauADoi" className={lopChuHarvard}>
                    Champion in Asia Pacific for Team
                  </NutXem>
                  ,{" "}
                  <NutXem ma="harvardVietNamDoi" className={lopChuHarvard}>
                    Champion in Vietnam for Team
                  </NutXem>
                  ,{" "}
                  <NutXem ma="harvardBanKet" className={lopChuHarvard}>
                    Global Semi-Finalist for Team
                  </NutXem>
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="nhan text-[11px] leading-[15px] text-cam">INDIVIDUAL RECOGNITION</p>
                <p className="text-[17px] leading-[23px] font-bold">
                  <NutXem ma="harvardChauACaNhan" className={lopChuHarvard}>
                    Champion in Asian Pacific for Individual
                  </NutXem>{" "}
                  (Overall Score: 61/62),{" "}
                  <NutXem ma="harvardVietNamCaNhan" className={lopChuHarvard}>
                    Champion in Vietnam for Individual
                  </NutXem>
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[18px]">
              <div className="grid grid-cols-3 gap-4">
                <AnhHarvard ma="harvardChauADoi" nhan="ASIA PACIFIC / TEAM" tiLe="aspect-[252/181]" />
                <AnhHarvard ma="harvardVietNamDoi" nhan="VIETNAM / TEAM" tiLe="aspect-[252/181]" />
                <AnhHarvard ma="harvardBanKet" nhan="GLOBAL SEMI-FINALIST / TEAM" tiLe="aspect-[252/181]" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <AnhHarvard ma="harvardChauACaNhan" nhan="ASIA PACIFIC / INDIVIDUAL" tiLe="aspect-[396/256]" />
                <AnhHarvard ma="harvardVietNamCaNhan" nhan="VIETNAM / INDIVIDUAL" tiLe="aspect-[396/256]" />
              </div>
            </div>
          </HienDan>

          <div className="grid gap-6 lg:grid-cols-2">
            {mocSau.map((moc, viTri) => (
              <TheCotMoc key={moc.so} moc={moc} tre={(viTri % 2) * 0.12} />
            ))}
          </div>
        </section>
      </main>

      {Object.entries(cacChungNhan).map(([ma, chungNhan]) => (
        <KhungXem key={ma} ma={ma} chungNhan={chungNhan} />
      ))}

      <ChanTrang nhan="NEXT ISSUE / PROJECTS" duongDan="/projects" />
    </KhungTrang>
  );
}
