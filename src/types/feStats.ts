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
  gains: Partial<StatBlock>;
  createdAt: string;
}

export interface UnitRecord {
  unitId: string;
  name: string;
  className: string;
  level: number;
  stats: StatBlock;
  skills: UnitSkills;
  levelUpLogs: LevelUpLog[];
  memo: string;
}

export interface RouteSaveData {
  routeId: RouteId;
  routeName: string;
  themeColor: string;
  chapter: string;
  units: UnitRecord[];
}
