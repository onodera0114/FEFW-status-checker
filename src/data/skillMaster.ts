import { CLASS_MASTER } from '@/data/classMaster';
import type { GroupedOption } from '@/data/initialRoutes';
import { findUnitMaster } from '@/data/unitMaster';

export interface SkillMasterEntry {
  name: string;
  category: '技能スキル' | '共通スキル';
  condition?: string;
  description?: string;
}

export const COMMON_SKILL_MASTER: SkillMasterEntry[] = [
  // 剣
  { name: '剣術Lv1', category: '技能スキル', condition: '剣D+' },
  { name: '剣術Lv2', category: '技能スキル', condition: '剣C+' },
  { name: '剣術Lv3', category: '技能スキル', condition: '剣B+' },
  { name: '剣術Lv4', category: '技能スキル', condition: '剣A+' },
  { name: '剣術の深奥', category: '技能スキル', condition: '剣S+' },
  // 槍
  { name: '槍術Lv1', category: '技能スキル', condition: '槍D+' },
  { name: '槍術Lv2', category: '技能スキル', condition: '槍C+' },
  { name: '槍術Lv3', category: '技能スキル', condition: '槍B+' },
  { name: '槍術Lv4', category: '技能スキル', condition: '槍A+' },
  { name: '槍術の深奥', category: '技能スキル', condition: '槍S+' },
  // 斧
  { name: '斧術Lv1', category: '技能スキル', condition: '斧D+' },
  { name: '斧術Lv2', category: '技能スキル', condition: '斧C+' },
  { name: '斧術Lv3', category: '技能スキル', condition: '斧B+' },
  { name: '斧術Lv4', category: '技能スキル', condition: '斧A+' },
  { name: '斧術の深奥', category: '技能スキル', condition: '斧S+' },
  // 弓
  { name: '弓術Lv1', category: '技能スキル', condition: '弓D+' },
  { name: '弓術Lv2', category: '技能スキル', condition: '弓C+' },
  { name: '弓術Lv3', category: '技能スキル', condition: '弓B+' },
  { name: '弓術Lv4', category: '技能スキル', condition: '弓A+' },
  { name: '弓術の深奥', category: '技能スキル', condition: '弓S+' },
  // 格闘
  { name: '格闘術Lv1', category: '技能スキル', condition: '格闘D+' },
  { name: '格闘術Lv2', category: '技能スキル', condition: '格闘C+' },
  { name: '格闘術Lv3', category: '技能スキル', condition: '格闘B+' },
  { name: '格闘術Lv4', category: '技能スキル', condition: '格闘A+' },
  { name: '格闘術の深奥', category: '技能スキル', condition: '格闘S+' },
  // 黒魔術
  { name: '黒魔術Lv1', category: '技能スキル', condition: '黒魔D+' },
  { name: '黒魔術Lv2', category: '技能スキル', condition: '黒魔C+' },
  { name: '黒魔術Lv3', category: '技能スキル', condition: '黒魔B+' },
  { name: '黒魔術Lv4', category: '技能スキル', condition: '黒魔A+' },
  { name: '黒魔術の深奥', category: '技能スキル', condition: '黒魔S+' },
  // 白魔術
  { name: '白魔術Lv1', category: '技能スキル', condition: '白魔D+' },
  { name: '白魔術Lv2', category: '技能スキル', condition: '白魔C+' },
  { name: '白魔術Lv3', category: '技能スキル', condition: '白魔B+' },
  { name: '白魔術Lv4', category: '技能スキル', condition: '白魔A+' },
  { name: '白魔術の深奥', category: '技能スキル', condition: '白魔S+' },

  // 指揮術
  { name: '陽動', category: '技能スキル', condition: '' },
  { name: '陽動+', category: '技能スキル', condition: '' },
  { name: '牽制', category: '技能スキル', condition: '' },
  { name: '牽制+', category: '技能スキル', condition: '' },
  { name: '威嚇', category: '技能スキル', condition: '' },
  { name: '威嚇+', category: '技能スキル', condition: '' },
  { name: '攻撃陣形', category: '技能スキル', condition: '' },
  { name: '攻撃陣形+', category: '技能スキル', condition: '' },
  { name: '防御陣形', category: '技能スキル', condition: '' },
  { name: '防御陣形+', category: '技能スキル', condition: '' },
  { name: '対騎兵戦術', category: '技能スキル', condition: '' },
  { name: '対騎兵戦術+', category: '技能スキル', condition: '' },
  { name: '対狙撃戦術', category: '技能スキル', condition: '' },
  { name: '対狙撃戦術+', category: '技能スキル', condition: '' },
  { name: '対魔法戦術', category: '技能スキル', condition: '' },
  { name: '対魔法戦術+', category: '技能スキル', condition: '' },
  { name: '対飛行戦術', category: '技能スキル', condition: '' },
  { name: '対飛行戦術+', category: '技能スキル', condition: '' },
  { name: '前線計略術', category: '技能スキル', condition: '' },
  { name: '計略の達人', category: '技能スキル', condition: 'S+(全)' },

  // 歩行術
  { name: '致命避け', category: '技能スキル', condition: '' },
  { name: '致命避け+', category: '技能スキル', condition: '' },
  { name: '白兵の間合い', category: '技能スキル', condition: '' },
  { name: '白兵の間合い+', category: '技能スキル', condition: '' },
  { name: '身躱し', category: '技能スキル', condition: '' },
  { name: '身躱し+', category: '技能スキル', condition: '' },
  { name: '咄嗟の回避', category: '技能スキル', condition: '' },
  { name: '咄嗟の回避+', category: '技能スキル', condition: '' },
  { name: '窮地の回避', category: '技能スキル', condition: '' },
  { name: '陣取り', category: '技能スキル', condition: '' },
  { name: '陣取り+', category: '技能スキル', condition: '' },
  { name: '防御力+3', category: '技能スキル', condition: '' },
  { name: '奇襲', category: '技能スキル', condition: '' },
  { name: '射撃安定', category: '技能スキル', condition: '' },
  { name: '射撃安定+', category: '技能スキル', condition: '' },
  { name: '狙撃回避', category: '技能スキル', condition: '' },
  { name: '狙撃回避+', category: '技能スキル', condition: '' },
  { name: '歩行移動術', category: '技能スキル', condition: 'A(全)' },
  { name: '歩行移動術+', category: '技能スキル', condition: 'S+(全)' },
  { name: '歩行再移動', category: '技能スキル', condition: '' },
  { name: '優位戦闘術', category: '技能スキル', condition: '' },
  { name: 'すり抜け', category: '技能スキル', condition: '' },

  // 騎行術
  { name: '騎士の感覚', category: '技能スキル', condition: 'D(全)' },
  { name: '騎士の先陣', category: '技能スキル', condition: 'C+(全)' },
  { name: '騎士の先陣+', category: '技能スキル', condition: 'S(全)' },
  { name: '騎兵移動術', category: '技能スキル', condition: 'A(全)' },
  { name: '騎兵移動術+', category: '技能スキル', condition: 'S+(全)' },

  // 重装術
  { name: '重装戦闘術', category: '技能スキル', condition: '' },
  { name: '重装戦闘術+', category: '技能スキル', condition: '' },
  { name: '鎧飛び', category: '技能スキル', condition: '' },
  { name: '鎧飛び+', category: '技能スキル', condition: '' },
  { name: '抵抗魔装', category: '技能スキル', condition: '' },
  { name: '抵抗魔装+', category: '技能スキル', condition: '' },
  { name: '重装移動術', category: '技能スキル', condition: '' },
  { name: '重装移動術+', category: '技能スキル', condition: '' },
  { name: '必殺守備', category: '技能スキル', condition: '' },
  { name: '直前防御', category: '技能スキル', condition: '' },
  { name: 'ヘビーブレイク', category: '技能スキル', condition: '' },
  { name: 'ヘビーブレイク+', category: '技能スキル', condition: '' },
  { name: '絶対防御', category: '技能スキル', condition: '' },
  { name: '絶対防御+', category: '技能スキル', condition: '' },
  { name: '防槍術', category: '技能スキル', condition: '' },
  { name: '防弓術', category: '技能スキル', condition: '' },
  { name: '強化防弓盾', category: '技能スキル', condition: '' },
  { name: '体格', category: '技能スキル', condition: 'A(全)' },
  { name: '体格+', category: '技能スキル', condition: 'S+(全)' },
  { name: 'ヒールアーマー', category: '技能スキル', condition: '' },
  { name: '追撃防御', category: '技能スキル', condition: '' },
  { name: '力の大防御', category: '技能スキル', condition: '' },
  { name: '技の大防御', category: '技能スキル', condition: '' },
  { name: '守備の大防御', category: '技能スキル', condition: '' },
  { name: '魔力の大防御', category: '技能スキル', condition: '' },
  { name: '幸運の大防御', category: '技能スキル', condition: '' },
  { name: '多重反撃術', category: '技能スキル', condition: '' },

  // 飛行術
  { name: '風読み', category: '技能スキル', condition: 'D(全)' },
  { name: '高速飛行術', category: '技能スキル', condition: 'C+(全)' },
  { name: '高速飛行術+', category: '技能スキル', condition: 'S(全)' },
  { name: '飛行戦闘術', category: '技能スキル', condition: 'A(全)' },
  { name: '飛行戦闘術+', category: '技能スキル', condition: 'S+(全)' },
];

export interface SkillOption extends GroupedOption {
  condition?: string;
}

/**
 * 選択中ユニット向けのスキル選択肢を生成
 * 優先表示順: ①ユニット固有スキル → ②現在兵種のマスタースキル → ③他兵種のマスタースキル → ④共通・技能スキル
 */
export const buildAvailableSkillOptions = (
  unitName: string,
  currentClassName: string,
): SkillOption[] => {
  const options: SkillOption[] = [];
  const seen = new Set<string>();

  const pushUnique = (label: string, group: string, condition?: string) => {
    const trimmed = label.trim();
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    options.push({ label: trimmed, group, condition });
  };

  // 1. 選択中ユニットの固有レベル習得スキル
  const unitMaster = findUnitMaster(unitName);
  unitMaster?.learnableSkills?.forEach((s) => {
    pushUnique(s.name, `${unitMaster.name} 固有スキル`, s.condition);
  });

  // 2. 現在兵種のマスタースキルを先頭に
  const currentClass = CLASS_MASTER.find((c) => c.name === currentClassName);
  if (currentClass?.masterSkill) {
    pushUnique(
      currentClass.masterSkill,
      `兵種マスター（現兵種: ${currentClass.name}）`,
      `${currentClass.name} マスター`,
    );
  }

  // 3. その他の兵種マスタースキル
  CLASS_MASTER.forEach((cls) => {
    if (cls.masterSkill && cls.name !== currentClassName) {
      pushUnique(
        cls.masterSkill,
        '兵種マスター（その他兵種）',
        `${cls.name} マスター`,
      );
    }
  });

  // 4. 共通・技能スキル
  COMMON_SKILL_MASTER.forEach((s) => {
    pushUnique(s.name, s.category, s.condition);
  });

  return options;
};
