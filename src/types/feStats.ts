export type RouteId =
  | 'Cai Path'
  | 'Dietrich Path'
  | 'Theodora Path'
  | 'Leda Path'
  | 'Door of Destiny Path';

export type StatKey =
  | 'hp'
  | 'str'
  | 'mag'
  | 'spd'
  | 'dex'
  | 'def'
  | 'res'
  | 'lck'
  | 'cha';

export type StatBlock = Record<StatKey, number>;
export type GrowthRateBlock = Record<StatKey, number>;

export type WeaponType =
  | 'sword'
  | 'spear'
  | 'axe'
  | 'bow'
  | 'gauntlet'
  | 'black_magic'
  | 'write_magic'
  | 'authority'
  | 'infantry'
  | 'riding'
  | 'heavy_armor'
  | 'flying';

export type SkillRank =
  | '-'
  | 'E'
  | 'E+'
  | 'D'
  | 'D+'
  | 'C'
  | 'C+'
  | 'B'
  | 'B+'
  | 'A'
  | 'A+'
  | 'S'
  | 'S+';

export type UnitSkills = Record<WeaponType, SkillRank>;

export interface LevelUpLog {
  id: string;
  fromLevel: number;
  toLevel: number;
  gains: Partial<Record<StatKey, number>>;
  chapter?: string;
  timestamp: string;
}

export interface ClassChangeLog {
  id: string;
  level: number;
  fromClass: string;
  toClass: string;
  chapter?: string;
  timestamp: string;
}

export interface UnitMagicList {
  black_magic?: string[]; // 習得・所持している黒魔法
  white_magic?: string[]; // 習得・所持している白魔法
}

export interface UnitRecord {
  unitId: string;
  name: string;
  className: string;
  mountedAnimal?: string;
  level: number;
  stats: StatBlock;
  skills: Record<WeaponType, SkillRank>;
  acquiredSkills?: string[]; // 取得済み戦闘スキル
  equippedSkills?: string[]; // 装備中（アクティブ）戦闘スキル
  magics?: UnitMagicList; // 白・黒魔法
  levelUpLogs: LevelUpLog[];
  classChangeLogs?: ClassChangeLog[];
  growthRates?: Partial<GrowthRateBlock>;
  memo: string;
}

export interface RouteSaveData {
  routeId: RouteId;
  routeName: string;
  themeColor: string;
  chapter: string;
  units: UnitRecord[];
}
