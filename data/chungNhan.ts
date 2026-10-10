const THU_MUC = "/hinh/khoa-hoc/chung-nhan";
const DRIVE = "https://drive.google.com";

export type ChungNhan = {
  tieuDe: string;
  anh: string;
  tepGoc: string;
  // only the AMC pair needs its own footer label
  nhanTrang?: string;
};

// one entry = one certificate you can open full size
export const cacChungNhan = {
  wro: {
    tieuDe: "Gold Medal, WRO, National Round, Category B7",
    anh: `${THU_MUC}/wro-quoc-gia.jpg`,
    tepGoc: `${DRIVE}/drive/folders/1b44X5tHCUU70GukB_JkeVjvdA8KIjq5u`,
  },
  ipc: {
    tieuDe: "Bronze Honour, International Physics Competition",
    anh: `${THU_MUC}/ipc-dong.png`,
    tepGoc: `${DRIVE}/file/d/1Kot4UAuVTIbnK9xubLsv7SeVQepIRzO5/view?usp=drive_link`,
  },
  harvardChauADoi: {
    tieuDe: "Harvard Crimson / Asia Pacific - Team",
    anh: `${THU_MUC}/harvard-chau-a-dong-doi.png`,
    tepGoc: `${DRIVE}/file/d/1GFkICZiICJ9mmD3nn_8nwsjQkN_9BK1J/view?usp=drive_link`,
  },
  harvardVietNamDoi: {
    tieuDe: "Harvard Crimson / Vietnam - Team",
    anh: `${THU_MUC}/harvard-viet-nam-dong-doi.png`,
    tepGoc: `${DRIVE}/file/d/1XYEPW_YUQiHR80dd5PqO8zs6kf3FVpOZ/view?usp=drive_link`,
  },
  harvardBanKet: {
    tieuDe: "Harvard Crimson / Global Semi-Finalist - Team",
    anh: `${THU_MUC}/harvard-ban-ket-toan-cau.png`,
    tepGoc: `${DRIVE}/file/d/1MY4boKT0RQcfimoyCMVLzyAq-ft5Pl08/view?usp=drive_link`,
  },
  harvardChauACaNhan: {
    tieuDe: "Harvard Crimson / Asia Pacific - Individual",
    anh: `${THU_MUC}/harvard-chau-a-ca-nhan.png`,
    tepGoc: `${DRIVE}/file/d/1ApolB_wd-6sktsBcdjiC2KiBDZKZJw7l/view?usp=drive_link`,
  },
  harvardVietNamCaNhan: {
    tieuDe: "Harvard Crimson / Vietnam - Individual",
    anh: `${THU_MUC}/harvard-viet-nam-ca-nhan.png`,
    tepGoc: `${DRIVE}/file/d/1Qt87_oUiUN1sLggmQigF592dfoUZnKoy/view?usp=drive_link`,
  },
  physicsBrawl: {
    tieuDe: "Physics Brawl 2025 / Team diploma",
    anh: `${THU_MUC}/physics-brawl.png`,
    tepGoc: `${DRIVE}/file/d/1GgZsbe2plAS_lGSzCdvLMeqggW_6_yd8/view?usp=drive_link`,
  },
  ican: {
    tieuDe: "iCAN / Gold Medal",
    anh: `${THU_MUC}/ican-vang.jpg`,
    tepGoc: `${DRIVE}/file/d/1UxTTdlbHMfObnrA9vVGxrYT6Wr1uo-OM/view?usp=drive_link`,
  },
  stemco: {
    tieuDe: "StemCo Summer 2025 / Gold",
    anh: `${THU_MUC}/stemco-vang.png`,
    tepGoc: `${DRIVE}/file/d/1E8ymlfGS-IoaGNczRdzCRnc4bymi3cPw/view?usp=drive_link`,
  },
  fermat: {
    tieuDe: "Fermat Mathematical Olympiad / Silver Award",
    anh: `${THU_MUC}/fermat-bac.png`,
    tepGoc: `${DRIVE}/file/d/10Y5Zperk4BTX3HxyPAdp4wj6wh0zJC70/view?usp=drive_link`,
  },
  amcChungNhan: {
    tieuDe: "AMC / Credit Award certificate",
    anh: `${THU_MUC}/amc-chung-nhan.png`,
    tepGoc: `${DRIVE}/file/d/1QHNjoSrWlRFpEQ-OdTKVBc8W_n3-kwMH/view?usp=drive_link`,
    nhanTrang: "AMC / CERTIFICATE · 1 OF 2",
  },
  amcBangDiem: {
    tieuDe: "AMC / Score sheet",
    anh: `${THU_MUC}/amc-bang-diem.png`,
    tepGoc: `${DRIVE}/file/d/1QHNjoSrWlRFpEQ-OdTKVBc8W_n3-kwMH/view?usp=drive_link`,
    nhanTrang: "AMC / SCORE SHEET · 2 OF 2",
  },
  aimo: {
    tieuDe: "AIMO / Participation certificate",
    anh: `${THU_MUC}/aimo.png`,
    tepGoc: `${DRIVE}/file/d/1jr1cp3rn3FZ5ERlX_lqFbREwTYrxHDxX/view?usp=drive_link`,
  },
  scienceFair: {
    tieuDe: "Science Fair 2025 / Third Prize",
    anh: `${THU_MUC}/science-fair-giai-ba.png`,
    tepGoc: `${DRIVE}/file/d/1sULt61oV8t-KH1p4D5hu7ZA5F8KhacmG/view?usp=drive_link`,
  },
  vatLyQuan: {
    tieuDe: "District-level Physics / Third Prize",
    anh: `${THU_MUC}/vat-ly-cap-quan.png`,
    tepGoc: `${DRIVE}/file/d/1f5bMdsWODJzupwtxNICWZb57bbWchn8Q/view?usp=drive_link`,
  },
} satisfies Record<string, ChungNhan>;

export type MaChungNhan = keyof typeof cacChungNhan;

type CotMoc = {
  so: string;
  ten: string;
  xem: MaChungNhan[];
  nhan: string;
  // first row is the short version: one-line title, underlined label
  gon?: boolean;
};

export const mocDau: CotMoc[] = [
  { so: "01", ten: "Gold Medal, WRO, National Round, Category B7", xem: ["wro"], nhan: "VIEW CERTIFICATE  +", gon: true },
  { so: "02", ten: "Bronze Honour, International Physics Competition", xem: ["ipc"], nhan: "VIEW CERTIFICATE  +", gon: true },
];

// yes, 05 is missing. that one is the Harvard block
export const mocSau: CotMoc[] = [
  {
    so: "04",
    ten: "Top 3% (36th Place) among 1,228 teams (4,912 competitors), Category B, Physics Brawl 2025",
    xem: ["physicsBrawl"],
    nhan: "VIEW CERTIFICATE  +",
  },
  {
    so: "06",
    ten: "Gold Medal, iCAN - International Invention Innovation Competition in Canada",
    xem: ["ican"],
    nhan: "VIEW CERTIFICATE  +",
  },
  {
    so: "07",
    ten: "Gold Medal, StemCo Summer - Sciences International Competitions 2025 (Physics)",
    xem: ["stemco"],
    nhan: "VIEW CERTIFICATE  +",
  },
  { so: "08", ten: "Silver Award, Fermat Mathematical Olympiad | National Round", xem: ["fermat"], nhan: "VIEW CERTIFICATE  +" },
  {
    so: "09",
    ten: "Awardee - Top 15, Australia Mathematics Competition | National Round",
    xem: ["amcChungNhan", "amcBangDiem"],
    nhan: "CERTIFICATE + SCORE SHEET",
  },
  {
    so: "10",
    ten: "Bronze Medal, Asia International Mathematical Olympiad, National Final Round",
    xem: ["aimo"],
    nhan: "SUPPLIED PARTICIPATION CERTIFICATE",
  },
  { so: "11", ten: "Third Prize, Science Fair 2025 Grand Finale", xem: ["scienceFair"], nhan: "VIEW CERTIFICATE  +" },
  { so: "12", ten: "Third Prize, District-level Physics Competition Awardee", xem: ["vatLyQuan"], nhan: "VIEW CERTIFICATE  +" },
];
