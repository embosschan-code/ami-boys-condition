// ==========================================
// モックデータ（Supabase接続前の開発用）
// ==========================================

export type Player = {
  id: string;
  name: string;
  grade: number;
  position: string;
  login_id: string;
};

export type ConditionLog = {
  id: string;
  player_id: string;
  activity_date: string;
  submitted_at: string;
  sleep_minutes: number;
  sleep_quality: number;
  fatigue_level: number;
  shoulder_throw: string;
  shoulder_glove: string;
  elbow_throw: string;
  elbow_glove: string;
  wrist_fingers: string;
  back_waist: string;
  hip_buttocks: string;
  knee: string;
  ankle_shin: string;
  mental_condition: number;
  stress_level: string;
  breakfast: string;
  appetite: string;
  memo: string;
};

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: '田中 太郎', grade: 1, position: 'ピッチャー', login_id: 'tanaka01' },
  { id: 'p2', name: '鈴木 次郎', grade: 1, position: 'キャッチャー', login_id: 'suzuki01' },
  { id: 'p3', name: '佐藤 三郎', grade: 2, position: 'ショート', login_id: 'sato01' },
  { id: 'p4', name: '伊藤 四郎', grade: 2, position: 'センター', login_id: 'ito01' },
  { id: 'p5', name: '山田 五郎', grade: 3, position: 'ファースト', login_id: 'yamada01' },
  { id: 'p6', name: '渡辺 六郎', grade: 3, position: 'セカンド', login_id: 'watanabe01' },
  { id: 'p7', name: '中村 七郎', grade: 1, position: 'レフト', login_id: 'nakamura01' },
  { id: 'p8', name: '小林 八郎', grade: 2, position: 'ライト', login_id: 'kobayashi01' },
];

// 固定日付（開発用モック）
const today = '2024-12-12';

export const MOCK_CONDITION_LOGS: ConditionLog[] = [
  {
    id: 'log1', player_id: 'p1', activity_date: today, submitted_at: new Date().toISOString(),
    sleep_minutes: 420, sleep_quality: 4, fatigue_level: 3,
    shoulder_throw: 'pain', shoulder_glove: 'none', elbow_throw: 'slight', elbow_glove: 'none',
    wrist_fingers: 'none', back_waist: 'slight', hip_buttocks: 'none', knee: 'none', ankle_shin: 'none',
    mental_condition: 4, stress_level: 'none', breakfast: 'full', appetite: 'good',
    memo: '昨日の投げ込みで少し肩が重い',
  },
  {
    id: 'log2', player_id: 'p2', activity_date: today, submitted_at: new Date().toISOString(),
    sleep_minutes: 360, sleep_quality: 2, fatigue_level: 4,
    shoulder_throw: 'severe', shoulder_glove: 'slight', elbow_throw: 'none', elbow_glove: 'none',
    wrist_fingers: 'none', back_waist: 'pain', hip_buttocks: 'none', knee: 'none', ankle_shin: 'none',
    mental_condition: 2, stress_level: 'slight', breakfast: 'little', appetite: 'poor',
    memo: '肩がかなり痛い。コーチに相談したい。',
  },
  {
    id: 'log3', player_id: 'p3', activity_date: today, submitted_at: new Date().toISOString(),
    sleep_minutes: 480, sleep_quality: 5, fatigue_level: 2,
    shoulder_throw: 'none', shoulder_glove: 'none', elbow_throw: 'none', elbow_glove: 'none',
    wrist_fingers: 'none', back_waist: 'none', hip_buttocks: 'none', knee: 'none', ankle_shin: 'none',
    mental_condition: 5, stress_level: 'none', breakfast: 'full', appetite: 'good',
    memo: '',
  },
  {
    id: 'log4', player_id: 'p5', activity_date: today, submitted_at: new Date().toISOString(),
    sleep_minutes: 390, sleep_quality: 3, fatigue_level: 3,
    shoulder_throw: 'slight', shoulder_glove: 'none', elbow_throw: 'slight', elbow_glove: 'none',
    wrist_fingers: 'pain', back_waist: 'none', hip_buttocks: 'none', knee: 'slight', ankle_shin: 'none',
    mental_condition: 3, stress_level: 'slight', breakfast: 'full', appetite: 'good',
    memo: '手首が少し痛い',
  },
];
