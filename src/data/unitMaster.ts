import type { GroupedOption } from '@/data/initialRoutes';
import type { GrowthRateBlock, StatKey } from '@/types/feStats';

export interface UnitLearnableSkill {
  name: string;
  condition?: string; // 例: "Lv.5", "Lv.15（強化後）"
  replaces?: string; // 強化前スキル名（あれば自動置換に利用可能）
}

export interface UnitMasterEntry {
  name: string;
  group: string;
  defaultClass?: string;
  personalSkill?: {
    name: string;
    description?: string;
  };
  learnableSkills?: UnitLearnableSkill[];
  growthRates: GrowthRateBlock;
}

export const UNIT_MASTER: UnitMasterEntry[] = [
  {
    name: '救世主',
    group: '救世主軍',
    personalSkill: {
      name: '救世の光',
      description: '周囲2マスにいる敵の「冥府の加護」を無効化する',
    },
    learnableSkills: [
      {
        name: '烈日の加護',
        condition: 'Lv.45',
      },
      {
        name: '烈日の加護+',
        condition: 'Lv.60',
        replaces: '烈日の加護',
      },
    ],
    growthRates: {
      hp: 50,
      str: 45,
      mag: 45,
      spd: 45,
      dex: 45,
      def: 35,
      res: 35,
      lck: 40,
      cha: 50,
    },
  },
  {
    name: 'コウカ',
    group: '救世主軍',
    personalSkill: {
      name: '朱明',
      description: '魔法を装備中、命中+10',
    },
    learnableSkills: [
      {
        name: '魔力増幅',
        condition: 'Lv.50',
      },
      {
        name: '魔力増幅+',
        condition: 'Lv.60',
        replaces: '魔力増幅',
      },
    ],
    growthRates: {
      hp: 40,
      str: 30,
      mag: 45,
      spd: 45,
      dex: 45,
      def: 30,
      res: 45,
      lck: 30,
      cha: 40,
    },
  },
  {
    name: 'トロイア',
    group: '救世主軍',
    personalSkill: {
      name: '雲手',
      description: '籠手を装備中、命中+10',
    },
    learnableSkills: [
      {
        name: 'モディファイ',
        condition: 'Lv.50',
      },
      {
        name: 'モディファイ+',
        condition: 'Lv.60',
        replaces: 'モディファイ',
      },
    ],
    growthRates: {
      hp: 40,
      str: 45,
      mag: 45,
      spd: 50,
      dex: 40,
      def: 30,
      res: 30,
      lck: 30,
      cha: 30,
    },
  },
  {
    name: 'カイ',
    group: 'リベイラの風',
    personalSkill: {
      name: '活発',
      description: '移動力+1',
    },
    learnableSkills: [
      {
        name: '冥炎の主',
        condition: 'Lv.35',
      },
    ],
    growthRates: {
      hp: 45,
      str: 45,
      mag: 40,
      spd: 45,
      dex: 45,
      def: 35,
      res: 35,
      lck: 40,
      cha: 40,
    },
  },
  {
    name: 'ティアラ',
    group: 'リベイラの風',
    personalSkill: {
      name: '軍師の才',
      description: '味方に使用可能な戦技の射程+1',
    },
    learnableSkills: [
      {
        name: '軍師の炯眼',
        condition: 'Lv.20',
      },
      {
        name: '軍師の炯眼+',
        condition: 'Lv.35',
        replaces: '軍師の炯眼',
      },
    ],
    growthRates: {
      hp: 30,
      str: 25,
      mag: 45,
      spd: 35,
      dex: 40,
      def: 20,
      res: 40,
      lck: 50,
      cha: 45,
    },
  },
  {
    name: 'ピーテル',
    group: 'リベイラの風',
    personalSkill: {
      name: '狙い射ち',
      description: '弓の戦技を使う時、射程+1',
    },
    learnableSkills: [
      {
        name: '誤差修正',
        condition: 'Lv.20',
      },
      {
        name: '誤差修正+',
        condition: 'Lv.35',
        replaces: '誤差修正',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 20,
      spd: 45,
      dex: 60,
      def: 30,
      res: 25,
      lck: 35,
      cha: 30,
    },
  },
  {
    name: 'ウルタンド',
    group: 'リベイラの風',
    personalSkill: {
      name: '応急手当',
      description: '隣接する味方の戦闘後、その味方のHPを小回復する',
    },
    learnableSkills: [
      {
        name: '無事の祈り',
        condition: 'Lv.20',
      },
      {
        name: '無事の祈り+',
        condition: 'Lv.35',
        replaces: '無事の祈り',
      },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 40,
      spd: 35,
      dex: 40,
      def: 35,
      res: 45,
      lck: 55,
      cha: 50,
    },
  },
  {
    name: 'ディートリヒ',
    group: 'ラミーヌ一家',
    personalSkill: {
      name: '殺意',
      description: '先攻での戦闘時、必殺+5',
    },
    learnableSkills: [
      {
        name: '獣の衝動',
        condition: 'Lv.5',
      },
    ],
    growthRates: {
      hp: 50,
      str: 45,
      mag: 30,
      spd: 50,
      dex: 60,
      def: 40,
      res: 30,
      lck: 50,
      cha: 60,
    },
  },
  {
    name: 'ファビオ',
    group: 'ラミーヌ一家',
    personalSkill: {
      name: '闇呼び',
      description: '隣接する敵の必避-5',
    },
    learnableSkills: [
      {
        name: '闇の秘術',
        condition: 'Lv.20',
      },
      {
        name: '闇の秘術+',
        condition: 'Lv.35',
        replaces: '闇の秘術',
      },
    ],
    growthRates: {
      hp: 40,
      str: 25,
      mag: 50,
      spd: 35,
      dex: 40,
      def: 30,
      res: 45,
      lck: 35,
      cha: 30,
    },
  },
  {
    name: 'エスメラルダ',
    group: 'ラミーヌ一家',
    personalSkill: {
      name: '怪力',
      description: '自分が装備している武器、装備品の重さを80%に抑える',
    },
    learnableSkills: [
      {
        name: '槍投げの達人',
        condition: 'Lv.20',
      },
      {
        name: '槍投げの達人+',
        condition: 'Lv.35',
        replaces: '槍投げの達人',
      },
    ],
    growthRates: {
      hp: 55,
      str: 55,
      mag: 20,
      spd: 35,
      dex: 35,
      def: 45,
      res: 25,
      lck: 35,
      cha: 30,
    },
  },
  {
    name: 'ミカエラ',
    group: 'ラミーヌ一家',
    personalSkill: {
      name: '歴戦の強者',
      description: '隣接する敵との戦闘時、命中+10',
    },
    learnableSkills: [
      {
        name: '鉄血',
        condition: 'Lv.20',
      },
      {
        name: '鉄血+',
        condition: 'Lv.35',
        replaces: '鉄血',
      },
    ],
    growthRates: {
      hp: 50,
      str: 45,
      mag: 30,
      spd: 40,
      dex: 35,
      def: 40,
      res: 25,
      lck: 30,
      cha: 40,
    },
  },
  {
    name: 'セオドラ',
    group: 'メガエラの灯火',
    personalSkill: {
      name: '不退の覚悟',
      description: '攻撃された時、30%で発動受けるダメージを半減する',
    },
    learnableSkills: [
      {
        name: '直撃',
        condition: 'Lv.5',
      },
    ],
    growthRates: {
      hp: 70,
      str: 50,
      mag: 30,
      spd: 40,
      dex: 40,
      def: 40,
      res: 30,
      lck: 30,
      cha: 50,
    },
  },
  {
    name: 'ボナパルテ',
    group: 'メガエラの灯火',
    personalSkill: {
      name: '入れ知恵',
      description: '隣接する味方の技+3',
    },
    learnableSkills: [
      {
        name: '補足説明',
        condition: 'Lv.20',
      },
      {
        name: '補足説明+',
        condition: 'Lv.35',
        replaces: '補足説明',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 45,
      spd: 40,
      dex: 50,
      def: 30,
      res: 40,
      lck: 35,
      cha: 40,
    },
  },
  {
    name: 'トビヤス',
    group: 'メガエラの灯火',
    personalSkill: {
      name: '大技',
      description: '戦技での攻撃時、攻撃力+3',
    },
    learnableSkills: [
      {
        name: '本気の一発',
        condition: 'Lv.20',
      },
      {
        name: '本気の一発+',
        condition: 'Lv.35',
        replaces: '本気の一発',
      },
    ],
    growthRates: {
      hp: 55,
      str: 60,
      mag: 15,
      spd: 25,
      dex: 30,
      def: 45,
      res: 20,
      lck: 40,
      cha: 35,
    },
  },
  {
    name: 'ライサンダー',
    group: 'メガエラの灯火',
    personalSkill: {
      name: '疾走攻撃',
      description: '先攻での戦闘時、回避+15',
    },
    learnableSkills: [
      {
        name: '加速',
        condition: 'Lv.20',
      },
      {
        name: '加速+',
        condition: 'Lv.35',
        replaces: '加速',
      },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 25,
      spd: 50,
      dex: 35,
      def: 40,
      res: 25,
      lck: 30,
      cha: 30,
    },
  },
  {
    name: 'リリアン',
    group: 'メガエラの灯火',
    personalSkill: {
      name: '安全策',
      description: '戦闘時、敵が反撃できないなら、命中+10',
    },
    learnableSkills: [
      {
        name: 'なんかいい感じ',
        condition: 'Lv.20',
      },
      {
        name: 'なんかいい感じ+',
        condition: 'Lv.35',
        replaces: 'なんかいい感じ',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 30,
      spd: 40,
      dex: 55,
      def: 30,
      res: 35,
      lck: 50,
      cha: 25,
    },
  },
  {
    name: 'レダ',
    group: '薔薇の嵐',
    personalSkill: {
      name: '闇討ち',
      description: '先攻での戦闘時、5%で発動反撃されなくなる',
    },
    learnableSkills: [
      {
        name: '即興',
        condition: 'Lv.35',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 35,
      spd: 65,
      dex: 50,
      def: 30,
      res: 35,
      lck: 25,
      cha: 55,
    },
  },
  {
    name: 'バッカニア',
    group: '薔薇の嵐',
    personalSkill: {
      name: '守護騎士の務め',
      description: '攻撃された時、受けるダメージを90%に抑える',
    },
    learnableSkills: [
      {
        name: '返礼の一撃',
        condition: 'Lv.20',
      },
      {
        name: '返礼の一撃+',
        condition: 'Lv.35',
        replaces: '返礼の一撃',
      },
    ],
    growthRates: {
      hp: 50,
      str: 50,
      mag: 20,
      spd: 25,
      dex: 40,
      def: 45,
      res: 20,
      lck: 30,
      cha: 35,
    },
  },
  {
    name: 'シロッコ',
    group: '薔薇の嵐',
    personalSkill: {
      name: '女神の恩寵',
      description: '戦闘後、自分のHPを5回復する',
    },
    learnableSkills: [
      {
        name: '風任せ',
        condition: 'Lv.20',
      },
      {
        name: '風任せ+',
        condition: 'Lv.35',
        replaces: '風任せ',
      },
    ],
    growthRates: {
      hp: 40,
      str: 40,
      mag: 40,
      spd: 45,
      dex: 50,
      def: 35,
      res: 35,
      lck: 50,
      cha: 45,
    },
  },
  {
    name: 'ムウ',
    group: '薔薇の嵐',
    personalSkill: {
      name: '成長の兆し',
      description: 'レベルアップした時、基本能力が成長しやすい',
    },
    learnableSkills: [
      {
        name: '強戦士の血',
        condition: 'Lv.20',
      },
      {
        name: '強戦士の血+',
        condition: 'Lv.35',
        replaces: '強戦士の血',
      },
    ],
    growthRates: {
      hp: 30,
      str: 30,
      mag: 5,
      spd: 30,
      dex: 30,
      def: 20,
      res: 10,
      lck: 10,
      cha: 20,
    },
  },
  {
    name: 'オリンピア',
    group: '薔薇の嵐',
    personalSkill: {
      name: '負けず嫌い',
      description: '魔法を装備中、必殺+10',
    },
    learnableSkills: [
      {
        name: '情動のリザイア',
        condition: 'Lv.20',
      },
      {
        name: '情動のリザイア+',
        condition: 'Lv.35',
        replaces: '情動のリザイア',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 50,
      spd: 35,
      dex: 35,
      def: 30,
      res: 40,
      lck: 40,
      cha: 40,
    },
  },
  {
    name: 'ベルトラン',
    group: '炎の鬣',
    personalSkill: {
      name: '鎧葬流',
      description: '戦闘時、5%で発動攻速に関係なく追撃する',
    },
    learnableSkills: [
      {
        name: '後の先',
        condition: 'Lv5',
      },
      {
        name: '先の先',
        condition: 'Lv35',
      },
    ],
    growthRates: {
      hp: 50,
      str: 55,
      mag: 15,
      spd: 45,
      dex: 50,
      def: 45,
      res: 20,
      lck: 30,
      cha: 50,
    },
  },
  {
    name: 'ゲイツ',
    group: '炎の鬣',
    personalSkill: {
      name: '助太刀',
      description: '隣接する味方の守備+3',
    },
    learnableSkills: [
      {
        name: '牙閃',
        condition: 'Lv20',
      },
      {
        name: '牙閃+',
        condition: 'Lv35',
        replaces: '牙閃',
      },
    ],
    growthRates: {
      hp: 50,
      str: 50,
      mag: 20,
      spd: 40,
      dex: 45,
      def: 45,
      res: 25,
      lck: 40,
      cha: 45,
    },
  },
  {
    name: 'ダンテ',
    group: '炎の鬣',
    personalSkill: {
      name: '戦場の作劇',
      description:
        '周囲2マスにいる味方の戦闘時、その味方の(魅力÷2)%で発動その味方の必避+10',
    },
    learnableSkills: [
      {
        name: '追加演出',
        condition: 'Lv20',
      },
      {
        name: '追加演出+',
        condition: 'Lv35',
        replaces: '追加演出',
      },
    ],
    growthRates: {
      hp: 30,
      str: 30,
      mag: 45,
      spd: 40,
      dex: 40,
      def: 20,
      res: 40,
      lck: 45,
      cha: 30,
    },
  },
  {
    name: 'ゴライアス',
    group: '炎の鬣',
    personalSkill: {
      name: '重量級の戦士',
      description: '騎兵、飛行の兵種になれない体格+5',
    },
    learnableSkills: [
      {
        name: '抑えつけ',
        condition: 'Lv20',
      },
      {
        name: '抑えつけ+',
        condition: 'Lv35',
        replaces: '抑えつけ',
      },
    ],
    growthRates: {
      hp: 55,
      str: 60,
      mag: 5,
      spd: 15,
      dex: 30,
      def: 50,
      res: 20,
      lck: 35,
      cha: 20,
    },
  },
];

/** 名前から高速に引けるMap */
const UNIT_MASTER_MAP = new Map<string, UnitMasterEntry>(
  UNIT_MASTER.map((entry) => [entry.name, entry]),
);

/** 既存の Autocomplete 用オプション（グループ付き）を自動生成 */
export const UNIT_NAME_OPTIONS: GroupedOption[] = UNIT_MASTER.map((entry) => ({
  label: entry.name,
  group: entry.group,
}));

/** ユニット名からマスタ情報を取得 */
export const findUnitMaster = (name: string): UnitMasterEntry | undefined =>
  UNIT_MASTER_MAP.get(name.trim());

/** ユニット名から所属グループを取得 */
export const getUnitGroup = (name: string): string =>
  findUnitMaster(name)?.group ?? 'その他・自由入力';

/** ユニット名から初期成長率を取得 */
export const getMasterUnitGrowthRates = (
  name: string,
): Partial<Record<StatKey, number>> | undefined =>
  findUnitMaster(name)?.growthRates;
