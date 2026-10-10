import type { Metadata } from "next";
import Anh from "@/components/Anh";
import ChanTrang from "@/components/ChanTrang";
import KhungTrang from "@/components/KhungTrang";
import LienKetNgoai from "@/components/LienKetNgoai";
import TieuDeTrang from "@/components/TieuDeTrang";
import ChuTach from "@/components/effects/ChuTach";
import HienDan from "@/components/effects/HienDan";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects and prototypes that each started with a real problem, or simply a question.",
};

// paste the YouTube link (or just the id) here. leave it empty and the grey placeholder comes back
const VIDEO_TRAM_UV = "https://youtu.be/ZgXJGZ4oqKo";

// people paste whole links, so fish the 11-character id out of whatever is in there
const layMaVideo = (lienKet: string) =>
  lienKet.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? lienKet;
const ANH_CANH_BAO_LU = "https://drive.google.com/drive/folders/16egTU8JCJphMkjXoXX6EyN9n6gjXd92F?usp=drive_link";
const KHO_MA_WRO = "https://github.com/TungNguyenXachNuocBoCam/XLR8-Future-Engineers-2026";

const nghienCuu = [
  {
    ten: "↗ Integration of sEMG-IMU Signals and Demographic Context for Gait Analysis in Rehabilitation",
    duongDan: "https://drive.google.com/file/d/1QvHZdHPwZVCI191RiwHAr60zvqti1nQE/view?usp=drive_link",
  },
  {
    ten: "↗ An IMU-Based Intelligent Feedback Control Framework for Rehabilitation Motion Assessment Using Vibration Features and CNN-LSTM",
    duongDan: "https://drive.google.com/file/d/1DYPbrpntbhX0bvxL5tOWE9HXhlPe5oD8/view?usp=drive_link",
  },
];

type ThuocTinhDuAn = {
  so: string;
  ten: string;
  loai: string;
  // covers alternate navy / orange down the page
  biaDem?: boolean;
  duoiBia?: React.ReactNode;
  children: React.ReactNode;
};

// cover on the left like a comic spine, story on the right
function DuAn({ so, ten, loai, biaDem = false, duoiBia, children }: ThuocTinhDuAn) {
  return (
    <HienDan className="grid items-start lg:grid-cols-[370fr_942fr]">
      <div className={`flex flex-col gap-5 p-[30px] ${biaDem ? "bg-dem text-giay" : "bg-cam text-dem"}`}>
        <p className={`nhan text-[14px] leading-none ${biaDem ? "text-cam" : ""}`}>{`PROJECT ${so}`}</p>
        <h2 className="font-tieu-de text-[52px] leading-[55px]">{ten}</h2>
        <p className="nhan text-[13px] leading-[17px]">{loai}</p>
        {duoiBia}
      </div>
      {/* pr-7, not 8: the mockup's text runs 4px wide and we want the same line breaks */}
      <div className={`flex flex-col gap-4 border-2 bg-giay p-8 pr-7 ${biaDem ? "border-dem" : "border-cam"}`}>
        {children}
      </div>
    </HienDan>
  );
}

export default function TrangDuAn() {
  return (
    <KhungTrang>
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-11 px-5 py-10 md:p-16">
        <TieuDeTrang
          so="ISSUE 03 / THE BUILD ARC"
          ten="IDEAS THAT MOVE."
          moTa="A collection of projects and prototypes I have created or contributed to, each beginning with a real problem, a personal experience, or simply a question: “Could there be a better way?”"
          lopMoTa="max-w-[1100px] text-[24px] leading-[32px]"
        />

        <DuAn so="01" ten="SMART UV & HEAT SAFETY STATION" loai="IDEA / ENVIRONMENT" biaDem>
          <div className="mr-1 grid aspect-video place-items-center bg-[#7e7e7e]">
            {VIDEO_TRAM_UV ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${layMaVideo(VIDEO_TRAM_UV)}`}
                title="Smart UV & Heat Safety Station demo"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                // YouTube refuses to play (error 153) when it can't see who is embedding it
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
                className="h-full w-full"
              />
            ) : (
              <p className="-translate-y-4 text-center text-[24px] leading-[32px] text-[#fcfcfc] underline">Link youtube video</p>
            )}
          </div>
          <p className="doan">
            Living in Hanoi, I have experienced many extremely hot summer days. Going outside without an umbrella,
            sunscreen, or enough preparation can already make me feel exhausted. It became even more personal when I
            thought about my mother, who loves gardening but often finds it difficult to work outside when the
            temperature reaches 40–50°C. This made me wonder if a simple device could help us understand outdoor
            conditions before going outside or starting outdoor work. I developed the idea of a Smart UV & Heat Safety
            Station that provides updated information about outdoor temperature and humidity, helping users prepare for
            hot and uncomfortable weather conditions.
          </p>
        </DuAn>

        <DuAn so="02" ten="ROBOTIC FINGER JOINT FOR REHABILITATION" loai="EXPLORATION / HEALTH">
          <p className="doan">
            My grandfather suffered a stroke following a malignant brain tumor. In his final years, I watched his hands
            slowly lose their strength. He struggled to hold a spoon, and sometimes, I had to feed him. What stayed
            with me was seeing him lose the ability to do even the simplest things by himself.
          </p>
          <p className="doan">
            That memory inspired me to explore how technology could restore not only movement, but also moments of joy
            and self-expression. I began developing the concept of a robotic hand that assists people with limited hand
            mobility in playing the Vietnamese bamboo flute (sáo trúc).
          </p>
          <p className="doan">My idea was inspired by two research projects:</p>
          <div className="flex flex-col gap-2.5 bg-troi p-5">
            <p className="nhan text-[13px] leading-none text-dem">RESEARCH THAT INSPIRED THIS IDEA</p>
            {nghienCuu.map((bai) => (
              <LienKetNgoai
                key={bai.duongDan}
                href={bai.duongDan}
                className="text-[16px] leading-[22px] font-bold underline transition-colors hover:text-cam"
              >
                {bai.ten}
              </LienKetNgoai>
            ))}
          </div>
          <p className="doan">
            These studies introduced me to how sensors can detect movement and provide feedback for rehabilitation. I
            wanted to extend this idea beyond recovery—using robotic fingers to assist flute-playing movements,
            combining assistive technology with traditional music so that people with limited mobility can still
            create, express, and enjoy music.
          </p>
        </DuAn>

        <DuAn so="03" ten="AN ASSISTIVE FLUTE FOR INCLUSIVE MUSIC" loai="EARLY PROTOTYPE / MUSIC" biaDem>
          <p className="doan">This project began with a simple question:</p>
          <p className="doan">
            What if technology could help more people experience the joy of making music? I was inspired by Beethoven,
            who continued creating music despite losing his hearing. His story made me think about people who may not
            experience music through hearing in the same way as others.
          </p>
          <p className="doan">
            From that idea, I explored the concept of a technology-integrated flute that could provide alternative
            sensory feedback through vibration, allowing people with hearing impairments or other disabilities to
            experience music in a different way. The project is still an early prototype, but the idea represents
            something I deeply believe in: everyone should have the opportunity to express creativity, emotions, and
            sensitivity through music.
          </p>
        </DuAn>

        <DuAn so="04" ten="SIMPLE FLOOD-WARNING DEVICES" loai="PROTOTYPE / COMMUNITY">
          <p className="doan">
            In recent years, severe storms and sudden floods have repeatedly affected mountainous areas in Northern
            Vietnam. Many communities live close to rivers and streams, where rising water can become dangerous very
            quickly.
          </p>
          <p className="doan">
            Seeing these situations in the news made me wonder: Could we create a simple and affordable device that
            could provide an early warning to people in vulnerable areas?
          </p>
          <p className="doan">
            I discussed the idea with other members of STEMese, and with support from Lê Vân Vũ, we spent around two
            months developing a simple flood-warning prototype.
          </p>
          <p className="doan">
            The most meaningful part came after the prototype was completed. We brought it to Nàn Xín Commune, Lào
            Cai, where it was installed and tested near a local stream. For me, this project was not only about
            building a device. It was about seeing whether something we created ourselves could be tested against a
            real problem faced by a real community.
          </p>
          <LienKetNgoai href={ANH_CANH_BAO_LU} className="phong-to block">
            <Anh
              src="/hinh/du-an/canh-bao-lu.jpg"
              alt="The flood-warning prototype installed by a stream in Nàn Xín, Lào Cai"
              className="vien-anh h-[760px] max-lg:h-auto max-lg:aspect-[878/760]"
            />
          </LienKetNgoai>
          <LienKetNgoai href={ANH_CANH_BAO_LU} className="lien-ket self-start text-[12px] leading-[20px]">
            {"VIEW PROJECT PHOTOS  ↗"}
          </LienKetNgoai>
        </DuAn>

        <DuAn
          so="05"
          ten="WRO FUTURE ENGINEERS: AUTONOMOUS DRIVING ROBOT"
          loai="BUILT / ROBOTICS"
          biaDem
          duoiBia={
            <LienKetNgoai href={KHO_MA_WRO} className="lien-ket self-start text-[12px] leading-[20px] text-cam">
              {"VIEW ON GITHUB  ↗"}
            </LienKetNgoai>
          }
        >
          <p className="doan">This is one of the projects I am most proud of from high school.</p>
          <p className="doan">
            For the WRO Future Engineers challenge, our team designed and built an autonomous car that used sensors and
            a camera to perceive its surroundings, navigate obstacles, and drive without direct human control.
          </p>
          <p className="doan">
            We had to constantly test the car, identify what went wrong, adjust the design, and try again. Sometimes a
            small change could completely affect how the robot behaved. More than the competition itself, this project
            taught me what engineering really feels like:
          </p>
          <p className="bg-cam p-5 font-tieu-de text-[25px] leading-[29px] text-dem">
            <ChuTach chu="Build. Test. Fail. Understand. Improve. Build again." theoTu />
          </p>
          <p className="doan">
            It showed me that creating something is not about getting everything right on the first try. It is about
            being willing to keep asking “Why?” and finding a better way forward.
          </p>
        </DuAn>
      </main>
      <ChanTrang nhan="NEXT ISSUE / COMMUNITY" duongDan="/community" />
    </KhungTrang>
  );
}
