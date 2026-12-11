import type { GroupedOption } from './initialRoutes';

export type MagicSchool = 'black_magic' | 'white_magic';

export interface MagicMasterEntry {
  name: string;
  school: MagicSchool;
  rank?: string; // 例: "初級", "中級", "上級" など任意
}

export const MAGIC_MASTER: MagicMasterEntry[] = [
  // 黒魔法（24種）
  { name: 'ファイアー', school: 'black_magic' },
  { name: 'ボルガノン', school: 'black_magic' },
  { name: 'アグネアの矢', school: 'black_magic' },
  { name: 'サンダー', school: 'black_magic' },
  { name: 'トロン', school: 'black_magic' },
  { name: 'サンダーストーム', school: 'black_magic' },
  { name: 'ウィンド', school: 'black_magic' },
  { name: 'シェイバー', school: 'black_magic' },
  { name: 'エクスカリバー', school: 'black_magic' },
  { name: 'ブリザー', school: 'black_magic' },
  { name: 'アイスブレード', school: 'black_magic' },
  { name: 'アロー', school: 'black_magic' },
  { name: 'フィンブルの夜', school: 'black_magic' },
  { name: '彷徨える壁', school: 'black_magic' },
  { name: '硝子の車輪', school: 'black_magic' },
  { name: '裁きの剣', school: 'black_magic' },
  { name: '大地の顎', school: 'black_magic' },
  { name: 'ドーラΔ', school: 'black_magic' },
  { name: 'スライムB', school: 'black_magic' },
  { name: 'バンシーΘ', school: 'black_magic' },
  { name: 'ウォームZ', school: 'black_magic' },
  { name: 'デスΓ', school: 'black_magic' },
  { name: 'ルナΛ', school: 'black_magic' },
  { name: 'ダークスパイクT', school: 'black_magic' },

  // 白魔法（21種）
  { name: 'ライブ', school: 'white_magic' },
  { name: 'ライア', school: 'white_magic' },
  { name: 'リカバー', school: 'white_magic' },
  { name: 'リブロー', school: 'white_magic' },
  { name: 'リザーブ', school: 'white_magic' },
  { name: 'レスト', school: 'white_magic' },
  { name: 'トーチ', school: 'white_magic' },
  { name: 'レスキア', school: 'white_magic' },
  { name: 'レスキュー', school: 'white_magic' },
  { name: 'ワープ', school: 'white_magic' },
  { name: 'リジェネラ', school: 'white_magic' },
  { name: 'バリアー', school: 'white_magic' },
  { name: 'マジックシールド', school: 'white_magic' },
  { name: 'エマージス', school: 'white_magic' },
  { name: 'サイレス', school: 'white_magic' },
  { name: 'バサーク', school: 'white_magic' },
  { name: 'フリーズ', school: 'white_magic' },
  { name: 'エンジェル', school: 'white_magic' },
  { name: 'オーラ', school: 'white_magic' },
  { name: 'スターライト', school: 'white_magic' },
  { name: 'リザイア', school: 'white_magic' },
];

export const getMagicOptionsBySchool = (
  school: MagicSchool,
): GroupedOption[] => {
  const groupLabel = school === 'black_magic' ? '黒魔法' : '白魔法';
  return MAGIC_MASTER.filter((m) => m.school === school).map((m) => ({
    label: m.name,
    group: groupLabel,
  }));
};
