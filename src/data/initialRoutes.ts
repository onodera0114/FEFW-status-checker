import type {
  RouteId,
  RouteSaveData,
  SkillRank,
  StatKey,
  UnitSkills,
  WeaponType,
} from '@/types/feStats';

export const STAT_LABELS: { key: StatKey; label: string }[] = [
  { key: 'hp', label: 'HP' },
  { key: 'str', label: '力' },
  { key: 'mag', label: '魔力' },
  { key: 'dex', label: '技' },
  { key: 'spd', label: '速さ' },
  { key: 'lck', label: '幸運' },
  { key: 'def', label: '守備' },
  { key: 'res', label: '魔防' },
];

export const WEAPON_TYPES: { key: WeaponType; label: string }[] = [
  { key: 'sword', label: '剣' },
  { key: 'lance', label: '槍' },
  { key: 'axe', label: '斧' },
  { key: 'bow', label: '弓' },
  { key: 'magic', label: '魔法' },
  { key: 'faith', label: '杖/信仰' },
  { key: 'brawl', label: '格闘' },
];

export const SKILL_RANKS: SkillRank[] = [
  '-',
  'E',
  'E+',
  'D',
  'D+',
  'C',
  'C+',
  'B',
  'B+',
  'A',
  'A+',
  'S',
];

export const DEFAULT_SKILLS: UnitSkills = {
  sword: '-',
  lance: '-',
  axe: '-',
  bow: '-',
  magic: '-',
  faith: '-',
  brawl: '-',
};

export interface GroupedOption {
  label: string;
  group: string;
}

export const CHAPTER_OPTIONS: GroupedOption[] = [
  { label: '未開始', group: '進行状況' },
  { label: '序章', group: '共通編' },
  { label: '第1章', group: '共通編' },
  { label: '第2章', group: '共通編' },
  { label: '第3章', group: '本編' },
  { label: '第4章', group: '本編' },
  { label: '第5章', group: '本編' },
  { label: '第6章', group: '本編' },
  { label: '第7章', group: '本編' },
  { label: '第8章', group: '本編' },
  { label: '第9章', group: '本編' },
  { label: '第10章', group: '本編' },
  { label: '終章', group: '本編' },
  { label: '外伝', group: 'その他' },
  { label: 'クリア後', group: 'その他' },
];

export const UNIT_NAME_OPTIONS: GroupedOption[] = [
  // 例：各クラン（所属グループ）ごとのユニット候補
  { label: '主人公A', group: '赤焔クラン' },
  { label: '従者カゲロウ', group: '赤焔クラン' },
  { label: '主人公B', group: '蒼穹クラン' },
  { label: '主人公C', group: '翠風クラン' },
  { label: '主人公D', group: '紫電クラン' },
];

export const CLASS_NAME_OPTIONS: GroupedOption[] = [
  // 未設定・初級職・中級職・上級職などの分類
  { label: '未設定', group: 'その他' },
  { label: 'ロード', group: '初級職' },
  { label: 'ノーブル', group: '初級職' },
  { label: '剣士', group: '初級職' },
  { label: '兵士', group: '初級職' },
  { label: '戦士', group: '初級職' },
  { label: '魔道士', group: '初級職' },
  { label: 'ソシアルナイト', group: '中級職' },
  { label: 'ペガサスナイト', group: '中級職' },
  { label: 'アーチャー', group: '中級職' },
  { label: 'シスター', group: '中級職' },
  { label: 'モンク', group: '中級職' },
  { label: '盗賊', group: '中級職' },
];

export const INITIAL_ROUTES: Record<RouteId, RouteSaveData> = {
  'Cai Route': {
    routeId: 'Cai Route',
    routeName: 'カイ編',
    themeColor: '#4670D4',
    chapter: '第5章',
    units: [
      {
        unitId: 'u1',
        name: '主人公A',
        className: 'ロード',
        level: 5,
        stats: {
          hp: 23,
          str: 9,
          mag: 4,
          dex: 10,
          spd: 11,
          lck: 8,
          def: 7,
          res: 5,
        },
        skills: { ...DEFAULT_SKILLS, sword: 'C' },
        levelUpLogs: [],
        memo: '速さ重視で育成中',
      },
      {
        unitId: 'u2',
        name: '従者カゲロウ',
        className: 'ソシアルナイト',
        level: 4,
        stats: {
          hp: 22,
          str: 8,
          mag: 2,
          dex: 8,
          spd: 8,
          lck: 6,
          def: 8,
          res: 4,
        },
        skills: { ...DEFAULT_SKILLS, lance: 'D', sword: 'E' },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
  'Dietrich Route': {
    routeId: 'Dietrich Route',
    routeName: 'ディートリヒ編',
    themeColor: '#444243',
    chapter: '第3章',
    units: [
      {
        unitId: 'u3',
        name: '主人公B',
        className: 'ノーブル',
        level: 3,
        stats: {
          hp: 20,
          str: 6,
          mag: 9,
          dex: 9,
          spd: 8,
          lck: 7,
          def: 5,
          res: 8,
        },
        skills: { ...DEFAULT_SKILLS, magic: 'D', faith: 'E' },
        levelUpLogs: [],
        memo: '魔法メイン',
      },
    ],
  },
  'Theodora Route': {
    routeId: 'Theodora Route',
    routeName: 'セオドラ編',
    themeColor: '#9C8501',
    chapter: '未開始',
    units: [],
  },
  'Leda Route': {
    routeId: 'Leda Route',
    routeName: 'レダ編',
    themeColor: '#C02F66',
    chapter: '未開始',
    units: [],
  },
};
