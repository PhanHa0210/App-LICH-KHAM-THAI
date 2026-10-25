export type TwinKey = "don" | "dcda" | "mcda" | "mcma";
export type ParityKey = "so" | "da";

export interface MilestoneTag {
  l: string;
  c: string;
}

export interface Milestone {
  w: number;
  /** Số ngày cộng thêm vào đầu tuần. Mốc NIPT dùng 1 để ra đúng 9w1d. */
  off?: number;
  rng: string;
  imp: boolean;
  sf: string[] | null | undefined;
  nm: string;
  tg: MilestoneTag[];
  us: string[];
  us_tw?: string[] | null;
  us_dc?: string[] | null;
  us_mc?: string[] | null;
  us_mm?: string[] | null;
  bl_s: string[];
  bl_d: string[];
  ex: string[];
  ex_d?: string[];
  vx: string[];
  nt: string;
  nt_d?: string;
  nt_dc?: string | null;
  nt_mc?: string | null;
  nt_mm?: string | null;
  xtra?: boolean;
}

export interface CalendarEvent {
  ti: string;
  dt: Date;
  rng: string;
  us: string[];
  bl: string[];
  ex: string[];
  vx: string[];
  note: string;
  dc: string;
}

export interface BuiltRow extends Milestone {
  dt: Date;
  d: number;
  isPast: boolean;
  cls: string;
  st: string;
  us: string[];
  bl: string[];
  ex: string[];
  noteStr: string;
  tgHtml: string;
  calIndex: number;
}

export interface BuildScheduleResult {
  visSched: Milestone[];
  rows: BuiltRow[];
  cal: CalendarEvent[];
  scrollToIndex: number;
  summary: {
    gaStr: string;
    nR: number;
    nU: number;
    nVx: number;
    fdEdd: string;
    fdTd: string;
    twinLabel: string;
    parityLabel: string;
  };
}
