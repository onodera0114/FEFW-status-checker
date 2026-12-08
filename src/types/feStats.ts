export type RouteId =
  | 'Cai Route'
  | 'Dietrich Route'
  | 'Theodora Route'
  | 'Leda Route';

export type StatKey =
  | 'hp'
  | 'str'
  | 'mag'
  | 'dex'
  | 'spd'
  | 'lck'
  | 'def'
  | 'res';

export type StatBlock = Record<StatKey, number>;

export type WeaponType =
  | 'sword'
  | 'lance'
  | 'axe'
  | 'bow'
  | 'magic'
  | 'faith'
  | 'brawl';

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
  | 'S';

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
