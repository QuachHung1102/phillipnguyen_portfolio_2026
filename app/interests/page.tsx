import type { Metadata } from "next";
import Anh from "@/components/Anh";
import ChanTrang from "@/components/ChanTrang";
import KhungTrang from "@/components/KhungTrang";
import LienKetNgoai from "@/components/LienKetNgoai";
import TieuDeTrang from "@/components/TieuDeTrang";
import ChuTach from "@/components/effects/ChuTach";
import HienDan from "@/components/effects/HienDan";
import { LAT_LUI } from "@/data/cacSo";

export const metadata: Metadata = {
  title: "Interests",
  description: "Volleyball, football, and the music that connects me to Vietnam and the world.",
};

const DRIVE = "https://drive.google.com";

const anhBongChuyen = [
  "1nW1b7k2_JUr0D4aXKHUzb3J373WLBOz7",
  "1LwiRiAGkfKf3qMb3Lzvq91P04S923Jh8",
  "1MiIsmDwV2YqVKO8mbXgiEXMM3OFQ7w7y",
  "19f2112DaynmuSjDgpFJmk7vAsTRCKhlO",
  "1UgCuRikTKPdSUH_NL7qdiUHrz_-rXRZM",
].map((maTep, viTri) => ({
  src: `/hinh/so-thich/bong-chuyen-${viTri + 1}.jpg`,
  duongDan: `${DRIVE}/file/d/${maTep}/view?usp=sharing`,
}));

const chuyenBongChuyen = [
  "As I sat on the couch, my eyes were glued to the TV. A volleyball match between Japan and France had just appeared on the screen, and my mind was filled with curiosity. The players’ explosive energy and elegant precision captivated me. That moment awakened something deeper within me: a desire to experience that same sense of unity and rhythm where every touch of the ball connects people into something greater than themselves.",
  "Eager to try, I searched for volleyball clubs, only to find that the sport was not popular in my country. Instead of feeling discouraged, I started a volleyball club at my school—the first step in introducing the game to my community in Hanoi. Soon after, volleyball became one of the most anticipated after-school activities, drawing many students to the court every day. Leading the club taught me it wasn’t just about my passion but about creating an environment where others could grow and unite under a shared purpose.",
  "After three years, HSGS Volleyball Club has undergone countless changes, earned multiple awards, and grown into a competitive roster that is always ready to step onto the court. But looking back, every step toward what and who we are today was anything but guaranteed: countless arguments, painful losses, exhausting practices, failed plans, and moments when giving up seemed easier than moving forward. Yet each challenge forced us to listen, adapt, and grow together. What stands today is not simply a volleyball team, but the result of three years of shared struggles, countless small victories, and a determination to keep building something we could all be proud of.",
  "Volleyball taught me that true strength doesn’t come from having all the advantages but from refusing to let disadvantages define what’s possible. It has shaped how I study and live—fostering connection, teamwork, and courage.",
  "Fun fact #3: When developing the identity and image of our volleyball team, we drew a lot of inspiration from Haikyuu!, one of Japan’s most iconic volleyball manga series. In particular, we were inspired by Inarizaki, a powerhouse high school team known for their unconventional, high-risk, and aggressive style of play, which earned them a reputation as the “strongest challengers.”",
  "Somehow, that inspiration has even made its way onto our actual court. Our playing style has gradually picked up elements of Inarizaki’s tactics, and during practices and matches, we often find ourselves recreating some of the team’s most memorable plays and techniques from the manga. It’s probably one of the few times when something we saw in a manga actually became part of our real-life volleyball.",
];

const nhacCu = [
  {
    so: "01",
    ten: "BAMBOO FLUTE",
    chuDe: "HERITAGE",
    mau: "bg-troi",
    chuyen: [
      "The first time I picked up the flute, I was immediately fascinated by this little-known instrument—not only by its elegant melodies, but also by its design: small, simple, affordable, yet remarkably refined. It showed me that something does not have to be grand to create something extraordinary.",
      "I also love the feeling of playing it. As I blow into the flute, it feels as though all the emotions I have been holding inside are carried directly into the music, leaving me with an incredible sense of release. Beyond that, the bamboo flute is a piece of Vietnamese heritage, shaped by generations of Vietnamese artisans. Whenever I bring it with me to perform internationally, I feel a particular sense of pride knowing that I am not simply playing an instrument—I am sharing a small piece of Vietnam with the world.",
      "Fun fact #4: Unlike many beginners on the flute, I struggled to produce the C note—the one that is usually considered among the easiest—because of the way my lips naturally direct airflow upward rather than downward. Ironically, I can play some of the instrument’s more difficult high notes, such as C5 and D5, with relative ease—notes that can take other beginners months to master!",
    ],
  },
  {
    so: "02",
    ten: "TRADITIONAL DRUM",
    chuDe: "ENERGY",
    mau: "bg-cam",
    chuyen: [
      "This is another magnificent traditional instrument I have had the opportunity to play. Much like the bamboo flute, I am fascinated by its simplicity—but this time, by a simplicity that feels powerful, energetic, and heroic.",
      "Unlike a Western drum set, which combines multiple drums and cymbals, the Vietnamese traditional drum can appear remarkably simple: essentially one drum and a pair of drumsticks. Yet beneath that simplicity lies generations of creativity and craftsmanship. From powerful drum patterns such as khải hoàn (triumphant drum rhythms) to the accompanying movements of the drummer, I gradually realized that making a seemingly simple drum come alive is anything but easy.",
      "If the bamboo flute represents, to me, the purity, gentleness, and subtlety of Vietnamese culture, the traditional drum represents its strength, vitality, and spirit. Whenever I play it, the booming rhythm gives me an incredible rush of energy. As someone who naturally enjoys movement and excitement, I find something deeply exhilarating—and deeply Vietnamese—in bringing that sound to life.",
    ],
  },
  {
    so: "03",
    ten: "PIANO",
    chuDe: "EXPRESSION",
    mau: "bg-troi",
    chuyen: [
      "Piano is another instrument I often turn to in my free time. What fascinates me most is the freedom of my fingers—how two hands can move independently across the keys and transform simple movements into beautiful melodies. Although I am far from being a skilled pianist, I enjoy playing it simply because it helps me relax and clear my mind. At the same time, coordinating both hands through complex patterns gives my brain a fun challenge, keeping me constantly engaged.",
      "Beyond music itself, I see the piano as a bridge to the world. In an international community, music can become a language that brings people together even when we do not share the same words. And while the piano may help me connect with people from around the world, my Vietnamese bamboo flute and traditional drum will always remind me—and show others—where I come from.",
    ],
  },
];

const lopLienKet = "lien-ket self-start text-[12px] leading-[20px]";

export default function TrangSoThich() {
  return (
    <KhungTrang>
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-11 px-5 py-10 md:p-16">
        <TieuDeTrang
          so="ISSUE 05 / COURT & STAGE"
          ten="COURT & STAGE."
          moTa="Volleyball, football, and the music that connects me to Vietnam and the world."
        />

        {/* pr is 4px short on purpose, see the note on the science page */}
        <HienDan className="khung flex flex-col gap-5 p-[30px] pr-[26px]">
          <p className="nhan text-[14px] leading-none text-cam">01 / VOLLEYBALL</p>
          <h2 className="font-tieu-de text-[clamp(44px,4.95vw,64px)] leading-none">
            <ChuTach chu="THE VOLLEYBALL ARC" />
          </h2>
          <p className="bg-dem p-[22px] text-[25px] leading-[31px] font-bold text-giay">
            The receive, the set, the spike—everything blended so perfectly. Everyone on the court found their rhythm,
            rising together in beautifully synchronized rallies.
          </p>
          <div className="grid grid-cols-5 gap-3 max-sm:grid-cols-2">
            {anhBongChuyen.map((anh, viTri) => (
              <LienKetNgoai key={anh.src} href={anh.duongDan} className="phong-to block">
                <Anh src={anh.src} alt={`HSGS Volleyball, match photo ${viTri + 1}`} className="vien-anh aspect-[240/185]" />
              </LienKetNgoai>
            ))}
          </div>
          <LienKetNgoai
            href="https://www.facebook.com/hsgsvc"
            className="lien-ket self-start text-[14px] leading-[17px] text-dem"
          >
            {"HSGS VOLLEYBALL  ↗  FACEBOOK.COM/HSGSVC"}
          </LienKetNgoai>
          <LienKetNgoai
            href={`${DRIVE}/drive/folders/1dk_kuj3b1pWd6hRvcddabUI2tzOFukXS?usp=drive_link`}
            className={`${lopLienKet} text-dem`}
          >
            {"VIEW MATCH GALLERY  ↗"}
          </LienKetNgoai>
          <div className="mr-1 grid items-start gap-20 max-lg:gap-8 lg:grid-cols-[844fr_324fr]">
            <div className="flex flex-col gap-5">
              {chuyenBongChuyen.map((doan) => (
                <p key={doan} className="doan">
                  {doan}
                </p>
              ))}
            </div>
            <div>
              <Anh
                src="/hinh/so-thich/bong-chuyen-doc-1.jpg"
                alt="Phillip on court with the HSGS volleyball team"
                cat={[100, 104.169, 0, -4.087]}
                className="aspect-[324/416]"
              />
              <Anh
                src="/hinh/so-thich/bong-chuyen-doc-2.jpg"
                alt="Phillip going up for a spike"
                cat={[100, 104.692, 0, 0.063]}
                className="aspect-[324/550]"
              />
            </div>
          </div>
        </HienDan>

        <section className="grid items-start gap-6 lg:grid-cols-[388fr_900fr]">
          <HienDan className="flex flex-col gap-3 border-2 border-muc bg-cam p-[26px] text-dem">
            <p className="nhan text-[14px] leading-none">02 / FOOTBALL</p>
            <h2 className="font-tieu-de text-[48px] leading-[50px]">ON THE FIELD</h2>
            <LienKetNgoai
              href={`${DRIVE}/drive/folders/1uGPaFtahqgOio1AOLdkWn5E0N8Wl7g8G?usp=drive_link`}
              className={`${lopLienKet} text-muc`}
            >
              {"VIEW FOOTBALL PHOTOS  ↗"}
            </LienKetNgoai>
          </HienDan>
          <HienDan tre={0.12} className="khung p-[26px]">
            <p className="doan">
              Football has been a part of my life since childhood. It is where I play alongside my classmates, build
              connections, and express my creativity on the field as a midfielder. I enjoy reading the game, finding
              unexpected solutions, and turning ideas into plays that bring my team forward.
            </p>
          </HienDan>
        </section>

        <header className="flex flex-col gap-1.5">
          <p className="nhan text-[14px] leading-none text-cam">03 / MUSIC</p>
          <h2 className="font-tieu-de text-[clamp(44px,5.25vw,68px)] leading-none">
            <ChuTach chu="THE ARTISTIC ARC" />
          </h2>
        </header>

        {nhacCu.map((nhac) => (
          <section key={nhac.so} className="grid items-start gap-6 lg:grid-cols-[388fr_900fr]">
            <HienDan className={`flex flex-col gap-[18px] border-2 border-muc p-[26px] text-dem ${nhac.mau}`}>
              <p className="nhan text-[13px] leading-none">{`INSTRUMENT ${nhac.so}`}</p>
              {/* 288px is the mockup's box, it's what pushes DRUM onto its own line */}
              <h3 className="max-w-[288px] font-tieu-de text-[48px] leading-[50px]">{nhac.ten}</h3>
              <p className="nhan text-[15px] leading-none">{nhac.chuDe}</p>
              {nhac.so === "01" && (
                <>
                  <LienKetNgoai
                    href={`${DRIVE}/file/d/1Wqzs47WVpv3FG9bg5viGJL_CgFVgJZPa/view?usp=drive_link`}
                    className="phong-to block"
                  >
                    <Anh
                      src="/hinh/so-thich/sao-truc.jpg"
                      alt="Phillip playing the Vietnamese bamboo flute"
                      className="vien-anh aspect-[610/500]"
                    />
                  </LienKetNgoai>
                  <LienKetNgoai href={`${DRIVE}/drive/folders/1S7IgCv0bxEaS6oLyxBPYur36Bo6nGwrx`} className={lopLienKet}>
                    {"VIEW PHOTOS  ↗"}
                  </LienKetNgoai>
                </>
              )}
            </HienDan>
            <HienDan tre={0.12} className="khung flex flex-col gap-4 p-[26px]">
              {nhac.chuyen.map((doan) => (
                <p key={doan} className="doan">
                  {doan}
                </p>
              ))}
            </HienDan>
          </section>
        ))}
      </main>
      <ChanTrang nhan="BACK TO ORIGIN" duongDan="/" huong={LAT_LUI} />
    </KhungTrang>
  );
}
