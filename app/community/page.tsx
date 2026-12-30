import type { Metadata } from "next";
import Anh from "@/components/Anh";
import ChanTrang from "@/components/ChanTrang";
import KhungTrang from "@/components/KhungTrang";
import TieuDeTrang from "@/components/TieuDeTrang";
import DemSo from "@/components/effects/DemSo";
import HienDan from "@/components/effects/HienDan";

export const metadata: Metadata = {
  title: "Community",
  description: "Learning, building, and passing support forward.",
};

const anhKhoiLy = [
  { src: "/hinh/cong-dong/khoi-ly-1.jpg", alt: "The Physics Specialized cohort together", tiLe: "aspect-[900/600]" },
  { src: "/hinh/cong-dong/khoi-ly-2.jpg", alt: "A moment with the Physics community", tiLe: "aspect-[338/600]" },
  { src: "/hinh/cong-dong/khoi-ly-3.jpg", alt: "Welcoming new Physics students", tiLe: "col-span-2 aspect-[1252/750]" },
];

const anhLopHoc = [
  { src: "/hinh/cong-dong/stemese-day-hoc.jpg", alt: "Showing a project poster to a group of students at the blackboard" },
  { src: "/hinh/cong-dong/stemese-lop-hoc.jpg", alt: "A STEMese session in a full classroom" },
  { src: "/hinh/cong-dong/stemese-hoc-sinh.jpg", alt: "Students and STEMese members with a project poster in the school yard" },
];

const anhThucDia = [
  { src: "/hinh/cong-dong/stemese-pin-mat-troi.jpg", alt: "Unpacking a solar panel with the team in the mountains" },
  { src: "/hinh/cong-dong/stemese-ca-doi.jpg", alt: "The STEMese team with local children in front of the mountains" },
];

const lopSoLon = "text-[44px] leading-[52px] font-extrabold [font-optical-sizing:none]";
const lopChuSoLieu = "text-[19px] leading-[26px] font-bold";
// pr-4 instead of 5: same 4px story as everywhere else, keeps the line breaks honest
const lopTheSoLieu = "flex flex-col gap-2.5 border-2 border-muc p-5 pr-4";

export default function TrangCongDong() {
  return (
    <KhungTrang>
      <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-11 px-5 py-10 md:p-16">
        <TieuDeTrang
          so="ISSUE 04 / IMPACT"
          ten="THE COMMUNITY ARC."
          moTa="Learning, building, and passing support forward."
        />

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <HienDan className={`${lopTheSoLieu} bg-cam`}>
            <p className="nhan text-[12px] leading-none text-dem">IMPACT 01</p>
            <p className={lopSoLon}>
              <DemSo den={280} hauTo="+" />
            </p>
            <p className={lopChuSoLieu}>mountainous students reached through STEM Fair</p>
          </HienDan>

          <HienDan tre={0.1} className={`${lopTheSoLieu} bg-troi`}>
            <p className="nhan text-[12px] leading-none text-dem">IMPACT 02</p>
            <p className="mr-1 flex gap-2.5">
              <span className="text-[52px] leading-[52px] font-extrabold [font-optical-sizing:none]">
                <DemSo den={4} />
              </span>
              <span className={`flex-1 ${lopChuSoLieu}`}>STEM classes delivered and</span>
            </p>
            <p className="mr-1 flex gap-2.5">
              <span className="text-[52px] leading-[52px] font-extrabold [font-optical-sizing:none]">
                <DemSo den={2} />
              </span>
              <span className={`flex-1 ${lopChuSoLieu}`}>schools supported through hands-on STEM classes</span>
            </p>
          </HienDan>

          <HienDan tre={0.2} className={`${lopTheSoLieu} bg-cam`}>
            <p className="nhan text-[12px] leading-none text-dem">IMPACT 03</p>
            <p className={lopSoLon}>
              <DemSo den={10} />
            </p>
            <p className={lopChuSoLieu}>solar-powered lights installed</p>
          </HienDan>

          <HienDan tre={0.3} className={`${lopTheSoLieu} bg-troi`}>
            <p className="nhan text-[12px] leading-none text-dem">IMPACT 04</p>
            <p className={lopSoLon}>
              <DemSo den={2} hauTo="+" />
            </p>
            <p className={lopChuSoLieu}>mountainous locations reached: Sín Chéng, Lào Cai & Mộc Châu, Sơn La</p>
          </HienDan>
        </section>

        <HienDan className="khung flex flex-col gap-[18px] p-[30px] pr-[26px]">
          <h2 className="nhan text-[14px] leading-none text-cam">01 / STEMESE CLUB</h2>
          <p className="doan">
            {
              "When I joined STEMese, I simply wanted to use science and engineering to create something useful. But spending time with children slowly gave that idea a much deeper meaning. I remember teaching STEM classes at Sín Chéng Primary School, where the students built simple models with their own hands. Their eyes lit up when they finally saw their ideas turn into something real, and I could feel how much they wanted to learn, try, and discover. At our STEM Fair, I saw the same excitement as children moved from one activity to another, asked questions, made mistakes, and tried again. In many of our other activities, what stayed with me was not the lesson itself, but the children's curiosity and the happiness they found in simply being given the chance to explore. Later, when I travelled with the team to Mộc Châu to install solar-powered lights, I thought about the children we had met along the way. Watching the lights turn on after months of planning and building made me realize that engineering could bring more than a working product. It could bring a child a new experience, a community a little more light, and perhaps a small reminder that someone cares. That is what I want my work with science to mean."
            }
          </p>
          <div className="grid gap-3.5 sm:grid-cols-3">
            {anhLopHoc.map((anh) => (
              <Anh key={anh.src} src={anh.src} alt={anh.alt} className="aspect-[408/510]" />
            ))}
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {anhThucDia.map((anh) => (
              <Anh key={anh.src} src={anh.src} alt={anh.alt} className="aspect-[619/413]" />
            ))}
          </div>
        </HienDan>

        <HienDan className="khung flex flex-col gap-[18px] p-[30px] pr-[26px]">
          <h2 className="nhan text-[14px] leading-none text-cam">02 / THE PHYSICS SPECIALIZED COMMUNITY</h2>
          <p className="doan">
            When I first stepped into the Physics Specialized class at VNU High School for the Gifted, feeling
            unfamiliar and overwhelmed was inevitable. New subjects, new expectations, and a completely new environment
            sometimes made me wonder if I could truly keep up. Fortunately, unity and mutual support have always been a
            cherished tradition of the Physics Specialized Community. Older students shared their experiences, answered
            my endless questions, and helped me find my way not only in studying Physics, but also in becoming part of
            the community. Their kindness stayed with me. So when I reached Grade 11 and was elected by the Physics
            cohort to become the team leader of The Visa, a program supporting new students entering the school, I felt
            that I had been given a chance to give back. I wanted the younger students to have someone they could turn
            to when everything felt unfamiliar, just as I once did. What I received from my seniors became the support
            I wanted to pass on.
          </p>
          <div className="grid grid-cols-[900fr_338fr] gap-3.5">
            {anhKhoiLy.map((anh) => (
              <Anh key={anh.src} src={anh.src} alt={anh.alt} className={`vien-anh ${anh.tiLe}`} />
            ))}
          </div>
        </HienDan>

        <HienDan className="khung flex flex-col gap-[18px] p-[30px] pr-[26px]">
          <h2 className="nhan text-[14px] leading-none text-cam">03 / AGEWELL TECH SOLUTION CLUB</h2>
          <p className="doan">
            I had wanted to explore how technology could support older adults for a long time, so when Hải Long
            invited me to join this project, I was eager to contribute. In June 2026, I spent a week at the Department
            of Rehabilitation, learning from doctors and nurses and working directly with older patients. I spent time
            practicing simple cognitive exercises with Mr. Lân, a patient with Alzheimer’s, and his slow progress
            often reminded me of my own grandfather and the time I spent caring for him. I also talked with other
            patients and guided them through basic meditation and yoga with a professional instructor. This experience
            brought back many memories of my grandfather and strengthened my wish to develop meaningful products in
            the future that can make rehabilitation and everyday life a little easier for older adults like them.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Anh
              src="/hinh/cong-dong/agewell.jpg"
              alt="Working with older patients at the Department of Rehabilitation"
              className="vien-anh aspect-[618/464]"
            />
            <Anh
              src="/hinh/cong-dong/agewell-bai-tap.png"
              alt="Guiding a patient through a cognitive exercise with coloured beads"
              cat={[120.482, 122.511, -10.241, -14.211]}
              className="aspect-[618/464]"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-[426fr_810fr]">
            <Anh
              src="/hinh/cong-dong/agewell-ho-tro.png"
              alt="Helping a patient with a hand exercise at a table"
              cat={[116.279, 109.169, -8.14, -4.585]}
              className="aspect-[426/567]"
            />
            <Anh
              src="/hinh/cong-dong/agewell-chung-nhan.png"
              alt="National Geriatric Hospital certificate for the volunteer program at the Department of Rehabilitation, June 15–21, 2026"
              className="aspect-[810/567]"
            />
          </div>
        </HienDan>
      </main>
      <ChanTrang nhan="NEXT ISSUE / INTERESTS" duongDan="/interests" />
    </KhungTrang>
  );
}