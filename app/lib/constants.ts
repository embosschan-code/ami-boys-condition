// ==========================================
// 阿見ボーイズ コンディショニング管理 定数定義
// ==========================================

export const PAIN_LEVELS = [
  { value: 'none',   label: '違和感なし',   color: 'bg-green-100 text-green-800 border-green-300' },
  { value: 'slight', label: '少し気になる', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  { value: 'pain',   label: '痛みあり',     color: 'bg-orange-100 text-orange-800 border-orange-300' },
  { value: 'severe', label: 'かなり痛い',   color: 'bg-red-100 text-red-800 border-red-300' },
] as const;

export type PainLevel = typeof PAIN_LEVELS[number]['value'];

export const BODY_PARTS = [
  { key: 'shoulder_throw', label: '肩（投げる側）' },
  { key: 'shoulder_glove', label: '肩（グラブ側）' },
  { key: 'elbow_throw',    label: '肘（投げる側）' },
  { key: 'elbow_glove',    label: '肘（グラブ側）' },
  { key: 'wrist_fingers',  label: '手首・指' },
  { key: 'back_waist',     label: '背中・腰' },
  { key: 'hip_buttocks',   label: '股関節・お尻' },
  { key: 'knee',           label: '膝' },
  { key: 'ankle_shin',     label: '足首・すね' },
] as const;

export type BodyPartKey = typeof BODY_PARTS[number]['key'];

export const SCALE_1_TO_5 = [1, 2, 3, 4, 5] as const;

export const SCALE_LABELS: Record<string, Record<number, string>> = {
  sleep_quality: {
    1: 'ぜんぜん眠れなかった',
    2: 'あまり眠れなかった',
    3: 'まあまあ',
    4: 'よく眠れた',
    5: 'とてもよく眠れた',
  },
  fatigue_level: {
    1: '疲れなし',
    2: '少し疲れた',
    3: 'まあまあ疲れた',
    4: 'かなり疲れた',
    5: 'ものすごく疲れた',
  },
  mental_condition: {
    1: '最悪',
    2: 'あまりよくない',
    3: 'ふつう',
    4: 'よい',
    5: '最高！',
  },
};

export const STRESS_OPTIONS = [
  { value: 'none',   label: 'ない' },
  { value: 'slight', label: '少しある' },
  { value: 'high',   label: 'かなりある' },
] as const;

export const BREAKFAST_OPTIONS = [
  { value: 'full',   label: 'しっかり食べた' },
  { value: 'little', label: '少し食べた' },
  { value: 'none',   label: '食べていない' },
] as const;

export const APPETITE_OPTIONS = [
  { value: 'good', label: 'ある' },
  { value: 'poor', label: 'あまりない' },
  { value: 'none', label: 'ない' },
] as const;

export const GRADE_OPTIONS = [
  { value: 0, label: '全学年' },
  { value: 1, label: '1年生' },
  { value: 2, label: '2年生' },
  { value: 3, label: '3年生' },
] as const;

// 痛みの重症度スコア（アラート判定用）
export const PAIN_SEVERITY: Record<string, number> = {
  none:   0,
  slight: 1,
  pain:   2,
  severe: 3,
};

export const ALERT_THRESHOLD = {
  RED:    3, // severe が1箇所でも → 赤アラート
  YELLOW: 2, // pain が1箇所でも → 黄アラート
};
