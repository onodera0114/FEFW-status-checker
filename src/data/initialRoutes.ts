import {
  EMPTY_CLASS_GROWTH_RATES,
  getAllowedMountCategories,
  getClassGrowthRates,
} from '@/data/classMaster';
import { findMountMaster, getMountGrowthRates } from '@/data/mountMaster';
import { getMasterUnitGrowthRates } from '@/data/unitMaster';
import type {
  GrowthRateBlock,
  RouteId,
  RouteSaveData,
  SkillRank,
  StatKey,
  UnitSkills,
  WeaponType,
} from '@/types/feStats';

/** 一覧表示・成長率など全体共通のステータス順（従来の順番を維持） */
export const STAT_LABELS: { key: StatKey; label: string }[] = [
  { key: 'hp', label: 'HP' },
  { key: 'str', label: '力' },
  { key: 'mag', label: '魔力' },
  { key: 'spd', label: '速さ' },
  { key: 'dex', label: '技' },
  { key: 'def', label: '守備' },
  { key: 'res', label: '魔防' },
  { key: 'lck', label: '幸運' },
  { key: 'cha', label: '魅力' },
];

/** 編集ドロワー内のボタン・微調整用（ゲーム内ステータス画面準拠） */
export const DRAWER_STAT_LABELS: { key: StatKey; label: string }[] = [
  { key: 'hp', label: 'HP' },
  { key: 'str', label: '力' },
  { key: 'def', label: '守備' },
  { key: 'mag', label: '魔力' },
  { key: 'res', label: '魔防' },
  { key: 'spd', label: '速さ' },
  { key: 'lck', label: '幸運' },
  { key: 'dex', label: '技' },
  { key: 'cha', label: '魅力' },
];

export const WEAPON_TYPES: { key: WeaponType; label: string }[] = [
  { key: 'sword', label: '剣' },
  { key: 'spear', label: '槍' },
  { key: 'axe', label: '斧' },
  { key: 'bow', label: '弓' },
  { key: 'gauntlet', label: '格闘' },
  { key: 'black_magic', label: '黒魔法' },
  { key: 'write_magic', label: '白魔法' },
  { key: 'authority', label: '指揮' },
  { key: 'infantry', label: '歩行' },
  { key: 'riding', label: '騎乗' },
  { key: 'heavy_armor', label: '重装' },
  { key: 'flying', label: '飛行' },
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
  'S+',
];

export const DEFAULT_SKILLS: UnitSkills = {
  sword: '-',
  spear: '-',
  axe: '-',
  bow: '-',
  gauntlet: '-',
  black_magic: '-',
  write_magic: '-',
  authority: '-',
  infantry: '-',
  riding: '-',
  heavy_armor: '-',
  flying: '-',
};

export interface GroupedOption {
  label: string;
  group: string;
}

export const CHAPTER_OPTIONS: GroupedOption[] = [
  { label: '未開始', group: '進行状況' },
  { label: '1章', group: '序幕・降臨篇' },
  { label: '2章', group: '序幕・降臨篇' },
  { label: 'クリア時点', group: '序幕・降臨篇' },
  { label: '1章', group: '第1部 4人の戦士編' },
  { label: '2章', group: '第1部 4人の戦士編' },
  { label: '3章', group: '第1部 4人の戦士編' },
  { label: '4章', group: '第1部 4人の戦士編' },
  { label: '5章', group: '第1部 4人の戦士編' },
  { label: '6章', group: '第1部 4人の戦士編' },
  { label: '7章', group: '第1部 4人の戦士編' },
  { label: '8章', group: '第1部 4人の戦士編' },
  { label: '9章', group: '第1部 4人の戦士編' },
  { label: '10章', group: '第1部 4人の戦士編' },
  { label: '11章', group: '第1部 4人の戦士編' },
  { label: '12章', group: '第1部 4人の戦士編' },
  { label: 'クリア時点', group: '第1部 4人の戦士編' },
  { label: '1章', group: '第2部  戦争編' },
  { label: '2章', group: '第2部  戦争編' },
  { label: '3章', group: '第2部  戦争編' },
  { label: '4章', group: '第2部  戦争編' },
  { label: '5章', group: '第2部  戦争編' },
  { label: '6章', group: '第2部  戦争編' },
  { label: 'クリア時点', group: '第2部  戦争編' },
  { label: '第1区分', group: '第3部  救世主編' },
  { label: '第2区分', group: '第3部  救世主編' },
  { label: '第3区分', group: '第3部  救世主編' },
  { label: '第4区分', group: '第3部  救世主編' },
  { label: '第5区分', group: '第3部  救世主編' },
  { label: '第6区分', group: '第3部  救世主編' },
  { label: 'クリア時点', group: '第3部  救世主編' },
];

/** 保存・一意識別用の値を生成（例: { group: '第1部', label: '1章' } -> '第1部 1章'） */
export const toChapterValue = (option: GroupedOption): string => {
  if (option.group === '進行状況') {
    return option.label;
  }
  return `${option.group} ${option.label}`;
};

/** 以前のバージョンで保存された「1章」などの単体表記を最新の形式へ自動補正するマイグレーション関数 */
export const migrateChapterValue = (rawChapter: string): string => {
  if (!rawChapter) return '未開始';
  // すでに '第1部 1章' 形式や '未開始' で一致していればそのまま返す
  const exactMatch = CHAPTER_OPTIONS.find(
    (opt) => toChapterValue(opt) === rawChapter,
  );
  if (exactMatch) {
    return rawChapter;
  }
  // 旧形式（'1章' などグループなし）で保存されていた場合は最初に見つかったグループを補完
  const labelOnlyMatch = CHAPTER_OPTIONS.find(
    (opt) => opt.label === rawChapter,
  );
  if (labelOnlyMatch) {
    return toChapterValue(labelOnlyMatch);
  }
  return rawChapter;
};

export const normalizeGrowthRates = (
  raw?: Partial<Record<StatKey, number>>,
  fallbackName?: string,
): GrowthRateBlock => {
  const base = fallbackName
    ? getMasterUnitGrowthRates(fallbackName)
    : undefined;
  const result: GrowthRateBlock = { ...EMPTY_CLASS_GROWTH_RATES };

  (Object.keys(EMPTY_CLASS_GROWTH_RATES) as StatKey[]).forEach((key) => {
    const val = raw?.[key] ?? base?.[key] ?? 0;
    result[key] = typeof val === 'number' && !Number.isNaN(val) ? val : 0;
  });

  return result;
};

export const getEffectiveMountGrowthRates = (
  className = '',
  mountedAnimal = '',
): GrowthRateBlock => {
  if (!mountedAnimal) return { ...EMPTY_CLASS_GROWTH_RATES };

  const allowedCategories = getAllowedMountCategories(className);
  if (allowedCategories) {
    // 騎乗不可兵種なら補正0
    if (allowedCategories.length === 0) {
      return { ...EMPTY_CLASS_GROWTH_RATES };
    }
    // マスタ登録済みの動物で、現在の兵種で乗れないカテゴリなら補正0
    const mountEntry = findMountMaster(mountedAnimal);
    if (mountEntry && !allowedCategories.includes(mountEntry.category)) {
      return { ...EMPTY_CLASS_GROWTH_RATES };
    }
  }

  return getMountGrowthRates(mountedAnimal);
};

/** ユニット成長率 + 兵種成長率 + 騎乗動物成長率 = 現在の合算成長率 */
export const getEffectiveGrowthRates = (
  unitGrowth?: Partial<Record<StatKey, number>>,
  className = '',
  unitName = '',
  mountedAnimal = '',
): GrowthRateBlock => {
  const uGrowth = normalizeGrowthRates(unitGrowth, unitName);
  const cGrowth = getClassGrowthRates(className);
  const mGrowth = getEffectiveMountGrowthRates(className, mountedAnimal);
  const total: GrowthRateBlock = { ...EMPTY_CLASS_GROWTH_RATES };

  (Object.keys(EMPTY_CLASS_GROWTH_RATES) as StatKey[]).forEach((key) => {
    total[key] =
      (uGrowth[key] ?? 0) + (cGrowth[key] ?? 0) + (mGrowth[key] ?? 0);
  });

  return total;
};

export const INITIAL_ROUTES: Record<RouteId, RouteSaveData> = {
  'Cai Path': {
    routeId: 'Cai Path',
    routeName: 'カイ編',
    themeColor: '#4670D4',
    chapter: '未開始',
    units: [
      {
        unitId: 'u1',
        name: 'カイ',
        className: '平民',
        level: 1,
        stats: {
          hp: 27,
          str: 10,
          mag: 7,
          spd: 8,
          dex: 8,
          def: 6,
          res: 5,
          lck: 6,
          cha: 5,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u2',
        name: 'ティアラ',
        className: '平民',
        level: 1,
        stats: {
          hp: 24,
          str: 5,
          mag: 8,
          spd: 6,
          dex: 6,
          def: 4,
          res: 6,
          lck: 7,
          cha: 5,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u3',
        name: 'ピーテル',
        className: '平民',
        level: 1,
        stats: {
          hp: 25,
          str: 9,
          mag: 3,
          spd: 6,
          dex: 10,
          def: 5,
          res: 4,
          lck: 5,
          cha: 4,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u4',
        name: 'ウルタンド',
        className: '呪い師',
        level: 13,
        stats: {
          hp: 30,
          str: 11,
          mag: 16,
          spd: 10,
          dex: 10,
          def: 9,
          res: 12,
          lck: 15,
          cha: 15,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
  'Dietrich Path': {
    routeId: 'Dietrich Path',
    routeName: 'ディートリヒ編',
    themeColor: '#444243',
    chapter: '未開始',
    units: [
      {
        unitId: 'u5',
        name: 'ディートリヒ',
        className: '平民',
        level: 1,
        stats: {
          hp: 27,
          str: 11,
          mag: 6,
          spd: 10,
          dex: 11,
          def: 6,
          res: 4,
          lck: 9,
          cha: 10,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u6',
        name: 'ファビオ',
        className: '平民',
        level: 1,
        stats: {
          hp: 25,
          str: 6,
          mag: 10,
          spd: 7,
          dex: 6,
          def: 4,
          res: 8,
          lck: 6,
          cha: 5,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u7',
        name: 'エスメラルダ',
        className: '平民',
        level: 1,
        stats: {
          hp: 28,
          str: 12,
          mag: 4,
          spd: 6,
          dex: 5,
          def: 7,
          res: 3,
          lck: 7,
          cha: 6,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u8',
        name: 'ミカエラ',
        className: '闘士',
        level: 5,
        stats: {
          hp: 29,
          str: 13,
          mag: 4,
          spd: 7,
          dex: 8,
          def: 7,
          res: 5,
          lck: 7,
          cha: 9,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
  'Theodora Path': {
    routeId: 'Theodora Path',
    routeName: 'セオドラ編',
    themeColor: '#9C8501',
    chapter: '未開始',
    units: [
      {
        unitId: 'u9',
        name: 'セオドラ',
        className: '貴族',
        level: 1,
        stats: {
          hp: 30,
          str: 6,
          mag: 6,
          spd: 6,
          dex: 6,
          def: 7,
          res: 5,
          lck: 6,
          cha: 8,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u10',
        name: 'ボナパルテ',
        className: '貴族',
        level: 1,
        stats: {
          hp: 25,
          str: 7,
          mag: 10,
          spd: 7,
          dex: 8,
          def: 6,
          res: 8,
          lck: 5,
          cha: 7,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u11',
        name: 'トビヤス',
        className: '貴族',
        level: 1,
        stats: {
          hp: 28,
          str: 14,
          mag: 4,
          spd: 5,
          dex: 5,
          def: 8,
          res: 3,
          lck: 6,
          cha: 5,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u12',
        name: 'リリアン',
        className: '猟兵',
        level: 5,
        stats: {
          hp: 25,
          str: 8,
          mag: 6,
          spd: 10,
          dex: 11,
          def: 6,
          res: 5,
          lck: 7,
          cha: 6,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u13',
        name: 'ライサンダー',
        className: '飛駝兵',
        level: 5,
        stats: {
          hp: 28,
          str: 9,
          mag: 6,
          spd: 11,
          dex: 9,
          def: 8,
          res: 6,
          lck: 9,
          cha: 7,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
  'Leda Path': {
    routeId: 'Leda Path',
    routeName: 'レダ編',
    themeColor: '#C02F66',
    chapter: '未開始',
    units: [
      {
        unitId: 'u14',
        name: 'レダ',
        className: '貴族',
        level: 1,
        stats: {
          hp: 25,
          str: 8,
          mag: 6,
          spd: 12,
          dex: 8,
          def: 6,
          res: 6,
          lck: 5,
          cha: 10,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u15',
        name: 'バッカニア',
        className: '平民',
        level: 1,
        stats: {
          hp: 29,
          str: 12,
          mag: 4,
          spd: 5,
          dex: 6,
          def: 8,
          res: 3,
          lck: 6,
          cha: 6,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u16',
        name: 'シロッコ',
        className: '平民',
        level: 1,
        stats: {
          hp: 26,
          str: 8,
          mag: 8,
          spd: 9,
          dex: 8,
          def: 6,
          res: 7,
          lck: 8,
          cha: 8,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u17',
        name: 'ムウ',
        className: '平民',
        level: 1,
        stats: {
          hp: 27,
          str: 7,
          mag: 3,
          spd: 7,
          dex: 8,
          def: 5,
          res: 5,
          lck: 4,
          cha: 4,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u18',
        name: 'オリンピア',
        className: '呪い師',
        level: 5,
        stats: {
          hp: 25,
          str: 6,
          mag: 14,
          spd: 8,
          dex: 7,
          def: 6,
          res: 8,
          lck: 8,
          cha: 9,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
  'Door of Destiny Path': {
    routeId: 'Door of Destiny Path',
    routeName: '救世主編',
    themeColor: '#2E8B57',
    chapter: '未開始',
    units: [
      {
        unitId: 'u19',
        name: '救世主',
        className: 'ガーディアン',
        level: 40,
        stats: {
          hp: 53,
          str: 34,
          mag: 24,
          spd: 27,
          dex: 38,
          def: 26,
          res: 23,
          lck: 25,
          cha: 29,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u20',
        name: 'コウカ',
        className: 'ウァテス',
        level: 40,
        stats: {
          hp: 46,
          str: 15,
          mag: 38,
          spd: 29,
          dex: 34,
          def: 21,
          res: 34,
          lck: 18,
          cha: 21,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
      {
        unitId: 'u21',
        name: 'トロイア',
        className: 'バトルモンク',
        level: 45,
        stats: {
          hp: 57,
          str: 33,
          mag: 32,
          spd: 38,
          dex: 30,
          def: 25,
          res: 32,
          lck: 24,
          cha: 21,
        },
        skills: { ...DEFAULT_SKILLS },
        levelUpLogs: [],
        memo: '',
      },
    ],
  },
};
