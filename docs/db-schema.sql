-- チームテーブル
CREATE TABLE teams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 選手テーブル
CREATE TABLE players (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  grade TEXT NOT NULL,
  position TEXT,
  login_id TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- スタッフテーブル
CREATE TABLE staff (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT,
  login_id TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- コンディション記録テーブル
CREATE TABLE condition_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  player_id UUID REFERENCES players(id) ON DELETE CASCADE,
  activity_date DATE NOT NULL,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  sleep_minutes INTEGER,
  sleep_quality INTEGER CHECK (sleep_quality BETWEEN 1 AND 5),
  fatigue_level INTEGER CHECK (fatigue_level BETWEEN 1 AND 5),
  shoulder_throw TEXT,
  shoulder_glove TEXT,
  elbow_throw TEXT,
  elbow_glove TEXT,
  wrist_fingers TEXT,
  back_waist TEXT,
  hip_buttocks TEXT,
  knee TEXT,
  ankle_shin TEXT,
  mental_condition INTEGER CHECK (mental_condition BETWEEN 1 AND 5),
  stress_level TEXT,
  breakfast TEXT,
  appetite TEXT,
  memo TEXT
);

-- メッセージテーブル（将来用）
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL,
  sender_type TEXT NOT NULL CHECK (sender_type IN ('player', 'staff')),
  receiver_id UUID NOT NULL,
  receiver_type TEXT NOT NULL CHECK (receiver_type IN ('player', 'staff')),
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- インデックス
CREATE INDEX idx_condition_logs_player_id ON condition_logs(player_id);
CREATE INDEX idx_condition_logs_activity_date ON condition_logs(activity_date);
CREATE INDEX idx_players_team_id ON players(team_id);
CREATE INDEX idx_players_login_id ON players(login_id);

-- 初期データ（阿見ボーイズ）
INSERT INTO teams (id, name) VALUES 
  ('00000000-0000-0000-0000-000000000001', '阿見ボーイズ');
