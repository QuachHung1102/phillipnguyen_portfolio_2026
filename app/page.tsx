import Image from "next/image";
import Anh from "@/components/Anh";
import ChanTrang from "@/components/ChanTrang";
import KhungTrang from "@/components/KhungTrang";
import LienKetNgoai from "@/components/LienKetNgoai";
import ChuTach from "@/components/effects/ChuTach";
import HienDan from "@/components/effects/HienDan";

const chuyenVui = [
  {
    so: "01",
    noiDung:
      "Fun fact about me#1: My birthday is on April 1st—better known as April Fools’ Day! So every year, my friends have to double-check whether my birthday is actually real before wishing me a happy birthday haha.",
  },
  {
    so: "02",
    noiDung:
      "Fun fact about me #2: I have a rather unusual ability: I can often guess someone’s personality and personal traits just by looking at their music taste. For example, if someone’s playlist is filled with rock or pop, I might guess that they’re an energetic and outgoing person. So, to me, asking someone about their music taste isn’t just a way to socialize—it’s also a fun way to get to know them on a deeper level.",
  },
];

export default function TrangGioiThieu() {
  return (
    <KhungTrang>
      <main className="relative overflow-hidden">
        {/* a 1440 window dead centre, cropping the art exactly like the mockup's frame does */}
        <div className="cua-so-nen pointer-events-none absolute inset-y-0 left-1/2 w-full max-w-[1440px] -translate-x-1/2 overflow-hidden">
          {/* mirrored and a touch see-through, same as the mockup */}
          <div className="nen-troi absolute inset-y-0 right-0 w-[1740px] -scale-x-100 opacity-80">
            <Image src="/hinh/gioi-thieu/nen-manga.png" alt="" fill preload className="object-cover" />
          </div>
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 py-10 md:p-16">
          <p className="nhan text-[14px] leading-none text-cam">{"ISSUE 01  /  ORIGIN"}</p>

          <section className="grid items-start gap-10 lg:grid-cols-[540fr_732fr]">
            <div className="flex flex-col gap-5">
              <p className="nhan text-[26px] leading-none">THE STORY OF</p>
              <h1 className="font-tieu-de text-[clamp(64px,8.6vw,112px)] leading-[0.9]">
                <ChuTach chu="PHILLIP." />
              </h1>
              <HienDan tre={0.25} className="khung flex flex-col gap-3.5 p-7">
                <p className="text-[22px] leading-[26px] font-bold">
                  Hello, I am Tung Nguyen, or you can simply call me by the name Phillip.
                </p>
                <p className="doan">
                  I am a Vietnamese student deeply passionate about engineering, music, and, above all, volleyball. I
                  created this website as a space to share more about my studies, hobbies, and the many sides of me
                  that may not always be visible elsewhere.
                </p>
                <p className="nhan text-[14px] leading-none">{"TUNG NGUYEN  ·  PHILLIP"}</p>
              </HienDan>
              <HienDan tre={0.4} className="flex gap-4 max-sm:flex-col">
                <LienKetNgoai
                  href="https://www.instagram.com/1000daysliving/"
                  className="nhan nut-truyen flex-1 border-2 border-dem bg-dem px-2.5 py-3.5 text-center text-[14px] leading-[20px] text-giay underline"
                >
                  {"VISIT STUDY INSTAGRAM  ↗"}
                </LienKetNgoai>
                <LienKetNgoai
                  href="https://www.facebook.com/profile.php?id=61587542155977"
                  className="nhan nut-truyen flex-1 border-2 border-dem bg-cam px-2.5 py-3.5 text-center text-[14px] leading-[20px] text-dem underline"
                >
                  {"VIEW FACEBOOK PROFILE  ↗"}
                </LienKetNgoai>
              </HienDan>
            </div>

            <HienDan ngang khoangCach={90} tre={0.1}>
              <Anh
                src="/hinh/gioi-thieu/chan-dung-bong-chuyen.png"
                alt="Phillip holding a volleyball out toward the camera"
                cat={[186.024, 128.955, -86.024, -21.003]}
                taiTruoc
                className="aspect-[732/585] [&_img]:drop-shadow-[0_-2px_0_var(--color-nen)]"
              />
            </HienDan>
          </section>

          <section className="grid items-start gap-10 lg:grid-cols-[540fr_732fr]">
            {chuyenVui.map((chuyen, viTri) => (
              <HienDan key={chuyen.so} tre={viTri * 0.12} className="khung flex flex-col gap-4 p-7">
                <h2 className="nhan text-[13px] leading-none text-cam">{`FUN FACT  /  ${chuyen.so}`}</h2>
                <p className="text-[19px] leading-[27px]">{chuyen.noiDung}</p>
              </HienDan>
            ))}
          </section>
        </div>
      </main>
      <ChanTrang nhan={"NEXT ISSUE  /  SCIENCE & ENGINEERING"} duongDan="/science" />
    </KhungTrang>
  );
}
