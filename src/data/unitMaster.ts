import type { GroupedOption } from '@/data/initialRoutes';
import type { GrowthRateBlock, StatKey } from '@/types/feStats';

export interface UnitLearnableSkill {
  name: string;
  condition?: string; // 例: "Lv5", "Lv15（強化後）"
  replaces?: string; // 強化前スキル名（あれば自動置換に利用可能）
}

export interface UnitBloodmark {
  name: string;
  description?: string;
}

export interface UnitMasterEntry {
  name: string;
  group: string;
  bloodmarks?: UnitBloodmark[];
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
    bloodmarks: [
      {
        name: '預言者の天冠',
        description: '攻撃時、5%で発動、命中+100',
      },
    ],
    personalSkill: {
      name: '救世の光',
      description: '周囲2マスにいる敵の「冥府の加護」を無効化する',
    },
    learnableSkills: [
      {
        name: '烈日の加護',
        condition: 'Lv45',
      },
      {
        name: '烈日の加護+',
        condition: 'Lv60',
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
        condition: 'Lv50',
      },
      {
        name: '魔力増幅+',
        condition: 'Lv60',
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
        condition: 'Lv50',
      },
      {
        name: 'モディファイ+',
        condition: 'Lv60',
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
    bloodmarks: [
      {
        name: '使徒の天冠',
        description: '攻撃時、20%で発動、命中+20',
      },
      {
        name: '魂魄の天冠',
        description: '攻撃時、25%で発動、攻撃力+3',
      },
    ],
    personalSkill: {
      name: '活発',
      description: '移動力+1',
    },
    learnableSkills: [
      {
        name: '冥炎の主',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '軍師の炯眼+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '誤差修正+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '無事の祈り+',
        condition: 'Lv35',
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
    bloodmarks: [
      {
        name: '永遠の天冠',
        description: '攻撃時、10%で発動、自分のHPを中回復する',
      },
    ],
    personalSkill: {
      name: '殺意',
      description: '先攻での戦闘時、必殺+5',
    },
    learnableSkills: [
      {
        name: '獣の衝動',
        condition: 'Lv5',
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
        condition: 'Lv20',
      },
      {
        name: '闇の秘術+',
        condition: 'Lv35',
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
    bloodmarks: [
      {
        name: '勇気の天冠',
        description: '攻撃時、3%で発動、与えるダメージが1.5倍になる',
      },
    ],
    personalSkill: {
      name: '怪力',
      description: '自分が装備している武器、装備品の重さを80%に抑える',
    },
    learnableSkills: [
      {
        name: '槍投げの達人',
        condition: 'Lv20',
      },
      {
        name: '槍投げの達人+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '鉄血+',
        condition: 'Lv35',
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
    bloodmarks: [
      {
        name: '魂魄の天冠',
        description: '攻撃時、25%で発動、攻撃力+3',
      },
    ],
    personalSkill: {
      name: '不退の覚悟',
      description: '攻撃された時、30%で発動受けるダメージを半減する',
    },
    learnableSkills: [
      {
        name: '直撃',
        condition: 'Lv5',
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
        condition: 'Lv20',
      },
      {
        name: '補足説明+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '本気の一発+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '加速+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: 'なんかいい感じ+',
        condition: 'Lv35',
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
    bloodmarks: [
      {
        name: '大地の天冠',
        description: '攻撃時、3%で発動、攻撃力+7',
      },
    ],
    personalSkill: {
      name: '闇討ち',
      description: '先攻での戦闘時、5%で発動反撃されなくなる',
    },
    learnableSkills: [
      {
        name: '即興',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '返礼の一撃+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '風任せ+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '強戦士の血+',
        condition: 'Lv35',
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
        condition: 'Lv20',
      },
      {
        name: '情動のリザイア+',
        condition: 'Lv35',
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
    bloodmarks: [
      {
        name: '勝者の天冠',
        description: '攻撃時、10%で発動、攻撃力+5',
      },
      {
        name: '魂魄の天冠',
        description: '攻撃時、25%で発動、攻撃力+3',
      },
    ],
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
  {
    name: 'ジェスター',
    group: '炎の鬣',
    personalSkill: {
      name: '瞬転',
      description: '「入れ替え」を使用後、守備+3(次の自分のフェイズまで)',
    },
    learnableSkills: [
      {
        name: '瞬刃',
        condition: 'Lv20',
      },
      {
        name: '瞬刃+	+',
        condition: 'Lv35',
        replaces: '瞬刃',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 15,
      spd: 60,
      dex: 45,
      def: 35,
      res: 25,
      lck: 40,
      cha: 40,
    },
  },
  {
    name: 'タリムーン',
    group: '月の嘘',
    personalSkill: {
      name: '冒険王の英運',
      description: '幸運+3',
    },
    learnableSkills: [
      {
        name: '冒険王の英運+',
        condition: 'オーバーブレイズ',
        replaces: '冒険王の英運',
      },
      {
        name: '熟練の砲手',
        condition: 'Lv?',
      },
      {
        name: '勝利の風',
        condition: 'Lv?',
      },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 45,
      spd: 40,
      dex: 45,
      def: 35,
      res: 40,
      lck: 60,
      cha: 50,
    },
  },
  {
    name: 'ウーシュラ',
    group: '月の嘘',
    personalSkill: {
      name: '商会の支配人',
      description: '自分を含め、周囲2マスにいる味方は道具袋を使用できる',
    },
    learnableSkills: [
      {
        name: '好機',
        condition: 'Lv20',
      },
      {
        name: '好機+',
        condition: 'Lv35',
        replaces: '好機',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 35,
      spd: 50,
      dex: 50,
      def: 35,
      res: 30,
      lck: 40,
      cha: 45,
    },
  },
  {
    name: 'シモン',
    group: '月の嘘',
    personalSkill: {
      name: '死にそびれ',
      description:
        '自分のHPが2以上で、HPが0になるようなダメージを受けた時、幸運%で発動 HPが1残る',
    },
    learnableSkills: [
      {
        name: '悪運',
        condition: 'Lv20',
      },
      {
        name: '悪運+',
        condition: 'Lv35',
        replaces: '悪運',
      },
    ],
    growthRates: {
      hp: 50,
      str: 50,
      mag: 20,
      spd: 35,
      dex: 40,
      def: 40,
      res: 25,
      lck: 50,
      cha: 35,
    },
  },
  {
    name: 'ルルディヤー',
    group: '月の嘘',
    personalSkill: {
      name: 'はやぶさ',
      description: '先攻での戦闘時、攻速+3',
    },
    learnableSkills: [
      {
        name: '見切り',
        condition: 'Lv20',
      },
      {
        name: '見切り+',
        condition: 'Lv35',
        replaces: '見切り',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 20,
      spd: 55,
      dex: 45,
      def: 30,
      res: 20,
      lck: 30,
      cha: 30,
    },
  },
  {
    name: 'フィアナ',
    group: '月の嘘',
    personalSkill: {
      name: '淑光',
      description:
        '魔法で味方を回復する時、幸運%で発動魔法の回数が減らなくなる',
    },
    learnableSkills: [
      {
        name: '信仰の賜物',
        condition: 'Lv20',
      },
      {
        name: '信仰の賜物+',
        condition: 'Lv35',
        replaces: '信仰の賜物',
      },
    ],
    growthRates: {
      hp: 30,
      str: 35,
      mag: 55,
      spd: 30,
      dex: 40,
      def: 20,
      res: 45,
      lck: 25,
      cha: 40,
    },
  },
  {
    name: 'オルヘル',
    group: 'リナリアの朝露',
    personalSkill: {
      name: '堅牢堅固',
      description: '守備+5。重装になる。騎兵、飛行の兵種になれない',
    },
    learnableSkills: [
      {
        name: '動体予測',
        condition: '初期',
      },
      {
        name: '調魂',
        condition: 'Lv5',
      },
      {
        name: '調魂+',
        condition: 'Lv20',
        replaces: '調魂',
      },
      {
        name: '自己修復',
        condition: 'Lv35',
      },
    ],
    bloodmarks: [
      {
        name: '使徒の天冠',
        description: '攻撃時、20%で発動、命中+20',
      },
      {
        name: '魂魄の天冠',
        description: '攻撃時、25%で発動、攻撃力+3',
      },
    ],
    growthRates: {
      hp: 30,
      str: 60,
      mag: 45,
      spd: 10,
      dex: 20,
      def: 60,
      res: 60,
      lck: 20,
      cha: 60,
    },
  },
  {
    name: 'ディエゴ',
    group: 'リナリアの朝露',
    personalSkill: {
      name: '用心棒',
      description: '隣接する味方の戦闘時、5%で発動、その味方は追撃されなくなる',
    },
    learnableSkills: [
      {
        name: '容赦無し',
        condition: 'Lv20',
      },
      {
        name: '容赦無し+',
        condition: 'Lv35',
        replaces: '容赦無し',
      },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 20,
      spd: 45,
      dex: 60,
      def: 35,
      res: 20,
      lck: 35,
      cha: 30,
    },
  },
  {
    name: 'ニネ',
    group: 'リナリアの朝露',
    personalSkill: {
      name: '精霊の声',
      description: '戦闘時、敵が魔法なら、命中・回避+10',
    },
    learnableSkills: [
      {
        name: '精霊の導き',
        condition: 'Lv20',
      },
      {
        name: '精霊の導き+',
        condition: 'Lv35',
        replaces: '精霊の導き',
      },
    ],
    bloodmarks: [
      {
        name: '孤高の天冠',
        description: '攻撃時、10%で発動、命中+30',
      },
    ],
    growthRates: {
      hp: 45,
      str: 45,
      mag: 35,
      spd: 35,
      dex: 45,
      def: 35,
      res: 45,
      lck: 50,
      cha: 40,
    },
  },
  {
    name: 'セテス',
    group: 'リナリアの朝露',
    personalSkill: {
      name: '臨戦態勢',
      description: '敵のフェイズ中、1度目の戦闘時、50%で発動、自分が先攻になる',
    },
    learnableSkills: [
      {
        name: '正義の執行',
        condition: 'Lv20',
      },
      {
        name: '正義の執行+',
        condition: 'Lv35',
        replaces: '正義の執行',
      },
    ],
    bloodmarks: [
      {
        name: '天秤の天冠',
        description: '攻撃時、3%で発動、反撃されなくなる',
      },
    ],
    growthRates: {
      hp: 45,
      str: 45,
      mag: 30,
      spd: 40,
      dex: 45,
      def: 40,
      res: 35,
      lck: 30,
      cha: 50,
    },
  },
  {
    name: 'ロレッタ',
    group: 'リナリアの朝露',
    personalSkill: {
      name: '心の余裕',
      description: '戦闘時、自分のHPが半分以上なら、回避+10',
    },
    learnableSkills: [
      {
        name: '絶好調',
        condition: 'Lv20',
      },
      {
        name: '絶好調+',
        condition: 'Lv35',
        replaces: '絶好調',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 35,
      spd: 55,
      dex: 40,
      def: 30,
      res: 40,
      lck: 30,
      cha: 30,
    },
  },
  {
    name: 'アナトリア',
    group: '白鴉の花嫁団',
    personalSkill: {
      name: '流気功',
      description: '回避+3',
    },
    learnableSkills: [
      {
        name: '連貫円滑',
        condition: 'Lv5',
      },
      {
        name: '連貫円滑',
        condition: 'Lv20',
      },
      {
        name: '経路拡張',
        condition: 'Lv35',
      },
    ],
    growthRates: {
      hp: 40,
      str: 35,
      mag: 50,
      spd: 50,
      dex: 45,
      def: 35,
      res: 40,
      lck: 40,
      cha: 50,
    },
  },
  {
    name: 'サラン',
    group: '白鴉の花嫁団',
    personalSkill: {
      name: '引き留め役',
      description: '「引き寄せ」を使用後、補助魔法を使用できる',
    },
    learnableSkills: [
      {
        name: '注意喚起',
        condition: 'Lv20',
      },
      {
        name: '注意喚起+',
        condition: 'Lv35',
        replaces: '注意喚起',
      },
    ],
    growthRates: {
      hp: 35,
      str: 30,
      mag: 45,
      spd: 35,
      dex: 50,
      def: 30,
      res: 45,
      lck: 35,
      cha: 40,
    },
  },
  {
    name: 'ダイトウ',
    group: '白鴉の花嫁団',
    personalSkill: {
      name: '一発勝負',
      description: '戦闘時、自分も敵も追撃できないなら自分の攻撃力+5',
    },
    learnableSkills: [
      {
        name: '全力',
        condition: 'Lv20',
      },
      {
        name: '全力+',
        condition: 'Lv35',
        replaces: '全力',
      },
    ],
    growthRates: {
      hp: 50,
      str: 55,
      mag: 20,
      spd: 30,
      dex: 35,
      def: 45,
      res: 20,
      lck: 25,
      cha: 30,
    },
  },
  {
    name: 'ナジャ',
    group: '白鴉の花嫁団',
    personalSkill: {
      name: '先手必勝',
      description: '先攻での戦闘時、50%で発動、攻撃力+3',
    },
    learnableSkills: [
      {
        name: '俺は止まらねぇ',
        condition: 'Lv20',
      },
      {
        name: '俺は止まらねぇ+',
        condition: 'Lv35',
        replaces: '俺は止まらねぇ',
      },
    ],
    growthRates: {
      hp: 45,
      str: 45,
      mag: 25,
      spd: 45,
      dex: 50,
      def: 35,
      res: 25,
      lck: 30,
      cha: 25,
    },
  },
  {
    name: 'ハルヴィン',
    group: '白鴉の花嫁団',
    personalSkill: {
      name: '順応',
      description: '戦闘後、命中+2（+30が最大）（マップ終了まで）',
    },
    learnableSkills: [
      {
        name: '足止め',
        condition: 'Lv20',
      },
      {
        name: '足止め+',
        condition: 'Lv35',
        replaces: '足止め',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 30,
      spd: 45,
      dex: 60,
      def: 30,
      res: 25,
      lck: 40,
      cha: 35,
    },
  },
  {
    name: 'グザラン',
    group: '無所属/その他',
    personalSkill: {
      name: '気分屋',
      description: '戦闘時、命中・回避・必殺のどれかが+10',
    },
    learnableSkills: [
      { name: '気分は上々', condition: 'Lv20' },
      { name: '気分は上々+', condition: 'Lv35', replaces: '気分は上々' },
    ],
    growthRates: {
      hp: 45,
      str: 45,
      mag: 20,
      spd: 50,
      dex: 45,
      def: 35,
      res: 20,
      lck: 45,
      cha: 30,
    },
  },
  {
    name: 'ヨーカイ',
    group: '無所属/その他',
    personalSkill: {
      name: '破戒僧',
      description: '敵を倒した時、（幸運÷2）%で発動 自分のHPを最大HP分回復する',
    },
    learnableSkills: [
      { name: '活力結界', condition: 'Lv20' },
      { name: '活力結界+', condition: 'Lv35', replaces: '活力結界' },
    ],
    growthRates: {
      hp: 50,
      str: 35,
      mag: 40,
      spd: 35,
      dex: 35,
      def: 30,
      res: 40,
      lck: 40,
      cha: 25,
    },
  },
  {
    name: 'ソフィア',
    group: '無所属/その他',
    personalSkill: {
      name: '治癒の心得',
      description: '魔法で味方を回復する時、回復量+10',
    },
    learnableSkills: [
      { name: '遠隔治癒', condition: 'Lv20' },
      { name: '遠隔治癒+', condition: 'Lv35', replaces: '遠隔治癒' },
    ],
    growthRates: {
      hp: 35,
      str: 30,
      mag: 45,
      spd: 30,
      dex: 40,
      def: 25,
      res: 40,
      lck: 30,
      cha: 40,
    },
  },
  {
    name: 'カターニャ',
    group: '無所属/その他',
    personalSkill: {
      name: '疾風',
      description: '戦闘時、自分の攻速が敵より3以上大きければ、命中+20',
    },
    learnableSkills: [
      { name: '風を味方に', condition: 'Lv20' },
      { name: '風を味方に+', condition: 'Lv35', replaces: '風を味方に' },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 35,
      spd: 55,
      dex: 50,
      def: 30,
      res: 35,
      lck: 40,
      cha: 45,
    },
  },
  {
    name: 'マジーデ',
    group: '無所属/その他',
    personalSkill: {
      name: '暴れ斧',
      description: '斧を装備中、力+3',
    },
    learnableSkills: [
      { name: '恐れ知らず', condition: 'Lv20' },
      { name: '恐れ知らず+', condition: 'Lv35', replaces: '恐れ知らず' },
    ],
    growthRates: {
      hp: 65,
      str: 50,
      mag: 15,
      spd: 20,
      dex: 30,
      def: 40,
      res: 10,
      lck: 25,
      cha: 5,
    },
  },
  {
    name: 'ノクチュラ',
    group: '無所属/その他',
    personalSkill: {
      name: '集中',
      description: '戦闘後、回避+3（次の自分のフェイズまで）',
    },
    learnableSkills: [
      { name: 'ゾーン', condition: 'Lv20' },
      { name: 'ゾーン+', condition: 'Lv35', replaces: 'ゾーン' },
    ],
    growthRates: {
      hp: 50,
      str: 45,
      mag: 20,
      spd: 45,
      dex: 40,
      def: 40,
      res: 20,
      lck: 35,
      cha: 30,
    },
  },
  {
    name: 'ヌディーヌ',
    group: '無所属/その他',
    personalSkill: {
      name: '強行突破',
      description:
        '【騎兵】敵のいるマスを通過して移動できる (自分が大型ユニットなら無効)',
    },
    learnableSkills: [
      { name: '疾駆', condition: 'Lv20' },
      { name: '疾駆+', condition: 'Lv35', replaces: '疾駆' },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 30,
      spd: 45,
      dex: 40,
      def: 30,
      res: 25,
      lck: 35,
      cha: 35,
    },
  },
  {
    name: 'イオ',
    group: '無所属/その他',
    personalSkill: {
      name: '愛馬との連携',
      description: '【騎兵】先攻での戦闘時、防御力+3 必避+30',
    },
    learnableSkills: [
      { name: '騎乗突撃', condition: 'Lv20' },
      { name: '騎乗突撃+', condition: 'Lv35', replaces: '騎乗突撃' },
    ],
    growthRates: {
      hp: 45,
      str: 40,
      mag: 25,
      spd: 35,
      dex: 45,
      def: 40,
      res: 25,
      lck: 35,
      cha: 35,
    },
  },
  {
    name: 'ザーコネ',
    group: '無所属/その他',
    personalSkill: {
      name: '斧包丁',
      description: '斧を装備中、命中+10',
    },
    learnableSkills: [
      { name: '卑劣', condition: 'Lv20' },
      { name: '卑劣+', condition: 'Lv35', replaces: '卑劣' },
    ],
    growthRates: {
      hp: 40,
      str: 30,
      mag: 20,
      spd: 35,
      dex: 60,
      def: 30,
      res: 25,
      lck: 30,
      cha: 15,
    },
  },
  {
    name: 'ベンディッツ',
    group: '無所属/その他',
    personalSkill: {
      name: '車上の戦闘術',
      description: '【騎兵】自分が「戦車兵」なら、命中+20',
    },
    learnableSkills: [
      { name: '戦車乗り', condition: 'Lv20' },
      { name: '戦車乗り+', condition: 'Lv35', replaces: '戦車乗り' },
    ],
    growthRates: {
      hp: 50,
      str: 35,
      mag: 20,
      spd: 35,
      dex: 50,
      def: 35,
      res: 25,
      lck: 30,
      cha: 35,
    },
  },
  {
    name: 'ジャスミン',
    group: '無所属/その他',
    personalSkill: {
      name: '熟練の反撃術',
      description: '後攻での戦闘時、命中+20',
    },
    learnableSkills: [
      { name: '怒涛の反撃', condition: 'Lv20' },
      { name: '怒涛の反撃+', condition: 'Lv35', replaces: '怒涛の反撃' },
    ],
    growthRates: {
      hp: 50,
      str: 40,
      mag: 20,
      spd: 30,
      dex: 45,
      def: 45,
      res: 25,
      lck: 40,
      cha: 45,
    },
  },
  {
    name: 'キロイカ',
    group: '無所属/その他',
    personalSkill: {
      name: '暴虐',
      description: '戦闘時、敵が状態異常なら、攻撃力+3 必殺+10',
    },
    learnableSkills: [
      { name: '威迫', condition: 'Lv20' },
      { name: '威迫+', condition: 'Lv35', replaces: '威迫' },
    ],
    growthRates: {
      hp: 55,
      str: 40,
      mag: 15,
      spd: 55,
      dex: 50,
      def: 30,
      res: 15,
      lck: 30,
      cha: 25,
    },
  },
  {
    name: 'アレキサンドラ',
    group: '無所属/その他',
    personalSkill: {
      name: '白銀の乙女',
      description: '隣接する味方1人につき、自分の命中・回避+5',
    },
    learnableSkills: [
      { name: '飛翔', condition: 'Lv20' },
      { name: '飛翔+', condition: 'Lv35', replaces: '飛翔' },
    ],
    growthRates: {
      hp: 30,
      str: 35,
      mag: 35,
      spd: 55,
      dex: 45,
      def: 30,
      res: 40,
      lck: 50,
      cha: 50,
    },
  },
  {
    name: 'ヌッツォ',
    group: '無所属/その他',
    personalSkill: {
      name: '部族の秘技',
      description: '戦闘時、自分の攻撃が敵に有効・特効なら、攻撃力+3',
    },
    learnableSkills: [
      { name: '秘奥', condition: 'Lv20' },
      { name: '秘奥+', condition: 'Lv35', replaces: '秘奥' },
    ],
    growthRates: {
      hp: 50,
      str: 50,
      mag: 15,
      spd: 55,
      dex: 45,
      def: 20,
      res: 15,
      lck: 25,
      cha: 35,
    },
  },
  {
    name: 'イニオニ',
    group: '無所属/その他',
    personalSkill: {
      name: '強弓使い',
      description: '弓を装備中、力+3',
    },
    learnableSkills: [
      { name: 'ぶち抜き', condition: 'Lv20' },
      { name: 'ぶち抜き+', condition: 'Lv35', replaces: 'ぶち抜き' },
    ],
    growthRates: {
      hp: 40,
      str: 50,
      mag: 20,
      spd: 35,
      dex: 40,
      def: 40,
      res: 30,
      lck: 40,
      cha: 30,
    },
  },
  {
    name: 'ペペ',
    group: '無所属/その他',
    personalSkill: {
      name: '狩人の待ち伏せ',
      description:
        '敵フェイズ中の戦闘時、敵がダメージを受けているなら、30%で発動 自分が先攻になる',
    },
    learnableSkills: [
      { name: '王の威光', condition: 'Lv20' },
      { name: '王の威光+', condition: 'Lv35', replaces: '王の威光' },
    ],
    growthRates: {
      hp: 30,
      str: 30,
      mag: 25,
      spd: 60,
      dex: 45,
      def: 30,
      res: 30,
      lck: 45,
      cha: 30,
    },
  },
  {
    name: 'キリーク',
    group: '無所属/その他',
    personalSkill: {
      name: '冷静沈着',
      description: '後攻での戦闘時、攻速+3 回避+10',
    },
    growthRates: {
      hp: 45,
      str: 50,
      mag: 15,
      spd: 60,
      dex: 50,
      def: 35,
      res: 20,
      lck: 30,
      cha: 35,
    },
  },
  {
    name: 'ネイサン',
    group: '無所属/その他',
    personalSkill: {
      name: '猪突猛進',
      description: '先攻での戦闘時、攻速+3 命中+10',
    },
    growthRates: {
      hp: 55,
      str: 60,
      mag: 15,
      spd: 25,
      dex: 60,
      def: 45,
      res: 15,
      lck: 25,
      cha: 30,
    },
  },
  {
    name: 'セントリオン',
    group: '無所属/その他',
    personalSkill: {
      name: '鋼玉の守護',
      description:
        '敵のフェイズ中、1度目の戦闘だけ戦闘で受けるダメージを半減する',
    },
    growthRates: {
      hp: 45,
      str: 45,
      mag: 25,
      spd: 40,
      dex: 50,
      def: 50,
      res: 30,
      lck: 30,
      cha: 30,
    },
  },
  {
    name: 'アスワン',
    group: '無所属/その他',
    bloodmarks: [
      {
        name: '大地の天冠',
        description: '攻撃時、3%で発動、攻撃力+7',
      },
    ],
    personalSkill: {
      name: '弓姫',
      description: '弓を装備中、命中+20',
    },
    growthRates: {
      hp: 40,
      str: 35,
      mag: 10,
      spd: 40,
      dex: 50,
      def: 30,
      res: 15,
      lck: 30,
      cha: 20,
    },
  },
  {
    name: 'タホウニア',
    group: '無所属/その他',
    personalSkill: {
      name: 'ピュトーンの流儀',
      description: '籠手の戦技を使う戦闘時、15%で発動 攻速に関係なく追撃する',
    },
    growthRates: {
      hp: 65,
      str: 50,
      mag: 5,
      spd: 20,
      dex: 40,
      def: 45,
      res: 35,
      lck: 20,
      cha: 40,
    },
  },
  {
    name: 'クラプカ',
    group: '無所属/その他',
    personalSkill: {
      name: '銀の精神',
      description: '戦闘後、守備%で発動 守備+1（+10が最大）（マップ終了まで）',
    },
    growthRates: {
      hp: 40,
      str: 40,
      mag: 10,
      spd: 25,
      dex: 45,
      def: 50,
      res: 15,
      lck: 25,
      cha: 35,
    },
  },
  {
    name: 'アンナ',
    group: '無所属/その他',
    personalSkill: {
      name: '戦象の進撃',
      description: '	【騎兵】自分が「戦象兵」なら、猛撃の回数+1',
    },
    learnableSkills: [],
    bloodmarks: [
      {
        name: '無明の天冠',
        description: '攻撃時、3%で発動。攻撃力+5、命中+30',
      },
    ],
    growthRates: {
      hp: 35,
      str: 35,
      mag: 35,
      spd: 40,
      dex: 40,
      def: 30,
      res: 35,
      lck: 50,
      cha: 35,
    },
  },
  {
    name: 'アウロラ ',
    group: '神位',
    personalSkill: {
      name: '星瞬の加護',
      description: '戦闘時、敵が冥魔なら、防御力+5',
    },
    bloodmarks: [
      {
        name: '使徒の天冠',
        description: '攻撃時、20%で発動、命中+20',
      },
    ],
    growthRates: {
      hp: 35,
      str: 40,
      mag: 20,
      spd: 35,
      dex: 35,
      def: 35,
      res: 35,
      lck: 30,
      cha: 20,
    },
  },
  {
    name: 'ジュラ ',
    group: '神位',
    bloodmarks: [
      {
        name: '再生の天冠',
        description: '攻撃時、20%で発動、自分のHPを小回復する',
      },
    ],
    growthRates: {
      hp: 0,
      str: 0,
      mag: 0,
      spd: 0,
      dex: 0,
      def: 0,
      res: 0,
      lck: 0,
      cha: 0,
    },
  },
  {
    name: 'スミルノス',
    group: '神位',
    growthRates: {
      hp: 0,
      str: 0,
      mag: 0,
      spd: 0,
      dex: 0,
      def: 0,
      res: 0,
      lck: 0,
      cha: 0,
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

export const getUnitBloodmarks = (unitName: string): UnitBloodmark[] =>
  findUnitMaster(unitName)?.bloodmarks ?? [];
