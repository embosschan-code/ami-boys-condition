export type PainLevel = '違和感・痛みはなし' | '少し気になる（プレーはできた）' | '痛みがあった（プレーはできた）' | 'かなり痛い・動かしにくい'

export type Player = {
  id: string
  team_id: string
  name: string
  grade: string
  position: string
  login_id: string
  is_active: boolean
  created_at: string
}

export type ConditionLog = {
  id: string
  player_id: string
  activity_date: string
  submitted_at: string
  sleep_minutes: number
  sleep_quality: number
  fatigue_level: number
  shoulder_throw: PainLevel
  shoulder_glove: PainLevel
  elbow_throw: PainLevel
  elbow_glove: PainLevel
  wrist_fingers: PainLevel
  back_waist: PainLevel
  hip_buttocks: PainLevel
  knee: PainLevel
  ankle_shin: PainLevel
  mental_condition: number
  stress_level: string
  breakfast: string
  appetite: string
  memo: string | null
}

export type Staff = {
  id: string
  team_id: string
  name: string
  role: string
  login_id: string
  is_admin: boolean
}
