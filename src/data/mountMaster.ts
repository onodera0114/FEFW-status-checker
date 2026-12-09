import type { GrowthRateBlock, StatKey } from '@/types/feStats';
import type { GroupedOption } from './initialRoutes';

export type MountCategory = '飛駝' | '馬' | '天馬' | '飛竜' | '象';

export interface MountMasterEntry {
  name: string;
  category: MountCategory;
  growthRates: Partial<GrowthRateBlock>;
}

export const EMPTY_MOUNT_GROWTH_RATES: GrowthRateBlock = {
  hp: 0,
  str: 0,
  mag: 0,
  spd: 0,
  dex: 0,
  def: 0,
  res: 0,
  lck: 0,
  cha: 0,
};

export const MOUNT_MASTER: MountMasterEntry[] = [
  // 飛駝
  {
    name: '野生のオルニウス',
    category: '飛駝',
    growthRates: { spd: 10, dex: 15 },
  },
  {
    name: '白羽のオルニウス',
    category: '飛駝',
    growthRates: { spd: 5, dex: 5, res: 15 },
  },
  {
    name: 'メガニウス',
    category: '飛駝',
    growthRates: { str: 5, dex: 5, def: 15 },
  },
  {
    name: '赤羽のメガニウス',
    category: '飛駝',
    growthRates: { str: 15, dex: 5, def: 5 },
  },
  {
    name: 'マジニウス',
    category: '飛駝',
    growthRates: { mag: 15, dex: 10 },
  },
  {
    name: '黒羽のマジニウス',
    category: '飛駝',
    growthRates: { mag: 10, spd: 10, dex: 5 },
  },
  // 馬
  {
    name: '野生の馬',
    category: '馬',
    growthRates: { hp: 5, spd: 5, dex: 5, def: 5, res: 5 },
  },
  {
    name: '汗血馬',
    category: '馬',
    growthRates: { hp: 5, str: 5, dex: 5, def: 10 },
  },
  {
    name: 'モノケロース',
    category: '馬',
    growthRates: { hp: 5, spd: 5, dex: 5, res: 10 },
  },
  {
    name: '黒馬',
    category: '馬',
    growthRates: { hp: 5, str: 5, spd: 10, dex: 5 },
  },
  {
    name: 'ロシナン',
    category: '馬',
    growthRates: { hp: 5, spd: 5, dex: 5, def: 10, res: 5 },
  },
  {
    name: 'ロシナンの兄弟',
    category: '馬',
    growthRates: { hp: 5, spd: 5, dex: 5, def: 10, res: 5 },
  },
  // 天馬
  {
    name: '野生のペガサス',
    category: '天馬',
    growthRates: { spd: 15, res: 10 },
  },
  {
    name: 'ダークペガサス',
    category: '天馬',
    growthRates: { mag: 15, spd: 10 },
  },
  {
    name: 'ファルコン',
    category: '天馬',
    growthRates: { str: 5, spd: 15, dex: 5 },
  },
  {
    name: 'レッドファルコン',
    category: '天馬',
    growthRates: { str: 10, spd: 10, dex: 5 },
  },
  {
    name: 'ブーケパラス',
    category: '天馬',
    growthRates: { str: 5, spd: 15, res: 10 },
  },
  {
    name: 'ブーケパラスの子',
    category: '天馬',
    growthRates: { str: 5, spd: 15, res: 10 },
  },
  // 飛竜
  {
    name: '野生のバウ',
    category: '飛竜',
    growthRates: { str: 10, spd: 5, dex: 10 },
  },
  {
    name: 'レッドバウ',
    category: '飛竜',
    growthRates: { str: 15, dex: 10 },
  },
  {
    name: 'ブラックバウ',
    category: '飛竜',
    growthRates: { str: 10, spd: 15 },
  },
  // 象
  {
    name: 'サラミス戦象',
    category: '象',
    growthRates: { hp: 5, str: 5, dex: 5, def: 5, cha: 5 },
  },
];

const MOUNT_MASTER_MAP = new Map<string, MountMasterEntry>(
  MOUNT_MASTER.map((entry) => [entry.name, entry]),
);

export const MOUNT_NAME_OPTIONS: GroupedOption[] = MOUNT_MASTER.map(
  (entry) => ({
    label: entry.name,
    group: entry.category,
  }),
);

export const findMountMaster = (name?: string): MountMasterEntry | undefined =>
  name ? MOUNT_MASTER_MAP.get(name.trim()) : undefined;

export const getMountGrowthRates = (mountName?: string): GrowthRateBlock => {
  const entry = findMountMaster(mountName);
  const result: GrowthRateBlock = { ...EMPTY_MOUNT_GROWTH_RATES };

  if (!entry) return result;

  (Object.keys(EMPTY_MOUNT_GROWTH_RATES) as StatKey[]).forEach((key) => {
    const val = entry.growthRates[key];
    result[key] = typeof val === 'number' && !Number.isNaN(val) ? val : 0;
  });

  return result;
};
