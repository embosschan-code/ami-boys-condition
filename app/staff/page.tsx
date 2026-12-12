'use client';

import { useState, useEffect } from 'react';
import ConditionBadge, { getMaxPainLevel, getAlertColor } from '@/app/components/ConditionBadge';
import { MOCK_PLAYERS, MOCK_CONDITION_LOGS, type Player, type ConditionLog } from '@/app/lib/mock-data';
import { BODY_PARTS, GRADE_OPTIONS, PAIN_LEVELS, SCALE_LABELS, STRESS_OPTIONS, BREAKFAST_OPTIONS, APPETITE_OPTIONS } from '@/app/lib/constants';

function formatSleepTime(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}時間${m}分` : `${h}時間`;
}

function getBodyPartValues(log: ConditionLog): string[] {
  return [
    log.shoulder_throw, log.shoulder_glove,
    log.elbow_throw, log.elbow_glove,
    log.wrist_fingers, log.back_waist,
    log.hip_buttocks, log.knee, log.ankle_shin,
  ];
}

function ScoreBar({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <div
          key={i}
          className={`h-3 flex-1 rounded-full ${i < value ? 'bg-[#1a2b5e]' : 'bg-gray-200'}`}
        />
      ))}
    </div>
  );
}

function PlayerDetailModal({
  player,
  log,
  onClose,
}: {
  player: Player;
  log: ConditionLog;
  onClose: () => void;
}) {
  const bodyValues = getBodyPartValues(log);
  const maxPain = getMaxPainLevel(bodyValues);

  return (
    <div
      className="fixed inset-0 bg-black/60 flex items-end justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg rounded-t-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* モーダルヘッダー */}
        <div className="sticky top-0 bg-[#1a2b5e] text-white px-5 py-4 rounded-t-2xl flex items-center justify-between">
          <div>
            <h3 className="font-black text-lg">{player.name}</h3>
            <p className="text-blue-200 text-sm">{player.grade}年生 / {player.position}</p>
          </div>
          <button onClick={onClose} className="text-white text-2xl leading-none">✕</button>
        </div>

        <div className="p-5 space-y-5">
          {/* 睡眠 */}
          <div>
            <h4 className="font-bold text-gray-700 mb-2">🛌 睡眠</h4>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">睡眠時間</span>
                <span className="font-semibold">{formatSleepTime(log.sleep_minutes)}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <span className="text-gray-500">眠れた感じ</span>
                <div className="w-32"><ScoreBar value={log.sleep_quality} /></div>
              </div>
              <p className="text-xs text-gray-400 text-right">{SCALE_LABELS.sleep_quality[log.sleep_quality]}</p>
            </div>
          </div>

          {/* 疲労・気持ち */}
          <div>
            <h4 className="font-bold text-gray-700 mb-2">💪 コンディション</h4>
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">疲労度</span>
                  <span className="text-xs text-gray-400">{SCALE_LABELS.fatigue_level[log.fatigue_level]}</span>
                </div>
                <ScoreBar value={log.fatigue_level} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">気持ち</span>
                  <span className="text-xs text-gray-400">{SCALE_LABELS.mental_condition[log.mental_condition]}</span>
                </div>
                <ScoreBar value={log.mental_condition} />
              </div>
            </div>
          </div>

          {/* 身体部位 */}
          <div>
            <h4 className="font-bold text-gray-700 mb-2">🏃 身体部位</h4>
            <div className="space-y-2">
              {BODY_PARTS.map((part) => {
                const val = log[part.key as keyof ConditionLog] as string;
                if (val === 'none') return null;
                return (
                  <div key={part.key} className="flex justify-between items-center bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-sm text-gray-700">{part.label}</span>
                    <ConditionBadge value={val} size="sm" />
                  </div>
                );
              })}
              {bodyValues.every((v) => v === 'none') && (
                <div className="text-sm text-gray-400 bg-green-50 rounded-lg px-3 py-2 text-center">
                  ✅ 全部位：違和感なし
                </div>
              )}
            </div>
          </div>

          {/* 生活 */}
          <div>
            <h4 className="font-bold text-gray-700 mb-2">🍚 生活</h4>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">ストレス</span>
                <span className="font-medium">{STRESS_OPTIONS.find((o) => o.value === log.stress_level)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">朝食</span>
                <span className="font-medium">{BREAKFAST_OPTIONS.find((o) => o.value === log.breakfast)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">食欲</span>
                <span className="font-medium">{APPETITE_OPTIONS.find((o) => o.value === log.appetite)?.label}</span>
              </div>
            </div>
          </div>

          {/* メモ */}
          {log.memo && (
            <div>
              <h4 className="font-bold text-gray-700 mb-2">📝 伝えたいこと</h4>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-gray-700">
                {log.memo}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function StaffPage() {
  const [gradeFilter, setGradeFilter] = useState(0);
  const [todayLabel, setTodayLabel] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<{ player: Player; log: ConditionLog } | null>(null);

  useEffect(() => {
    setTodayLabel(new Date().toLocaleDateString('ja-JP'));
  }, []);

  const filteredPlayers = gradeFilter === 0
    ? MOCK_PLAYERS
    : MOCK_PLAYERS.filter((p) => p.grade === gradeFilter);

  const getLog = (playerId: string): ConditionLog | undefined =>
    MOCK_CONDITION_LOGS.find((l) => l.player_id === playerId);

  const submittedCount = filteredPlayers.filter((p) => getLog(p.id)).length;

  const alertPlayers = MOCK_PLAYERS.filter((p) => {
    const log = getLog(p.id);
    if (!log) return false;
    const values = getBodyPartValues(log);
    return values.some((v) => v === 'severe' || v === 'pain');
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-[#1a2b5e] text-white px-4 py-4 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚾</span>
            <div>
              <h1 className="font-black text-lg leading-none">阿見ボーイズ</h1>
              <p className="text-blue-200 text-xs">スタッフ画面</p>
            </div>
          </div>
          <a href="/admin" className="text-blue-200 text-xs underline">管理画面</a>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* サマリーカード */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-200">
            <p className="text-3xl font-black text-[#1a2b5e]">{submittedCount}</p>
            <p className="text-xs text-gray-500 mt-1">提出済み</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-200">
            <p className="text-3xl font-black text-gray-400">{filteredPlayers.length - submittedCount}</p>
            <p className="text-xs text-gray-500 mt-1">未提出</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-red-200">
            <p className="text-3xl font-black text-red-500">{alertPlayers.length}</p>
            <p className="text-xs text-gray-500 mt-1">要注意</p>
          </div>
        </div>

        {/* アラート */}
        {alertPlayers.length > 0 && (
          <div className="bg-red-50 border border-red-300 rounded-xl p-4">
            <h3 className="font-bold text-red-700 mb-2">⚠️ 要注意選手</h3>
            <div className="space-y-1">
              {alertPlayers.map((p) => {
                const log = getLog(p.id)!;
                const vals = getBodyPartValues(log);
                const max = getMaxPainLevel(vals);
                return (
                  <div key={p.id} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-800">{p.name}</span>
                    <ConditionBadge value={max} size="sm" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 学年フィルター */}
        <div className="flex gap-2">
          {GRADE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setGradeFilter(opt.value)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${
                gradeFilter === opt.value
                  ? 'bg-[#1a2b5e] text-white border-[#1a2b5e]'
                  : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* 選手リスト */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-700">
            今日の提出状況
            <span className="text-sm font-normal text-gray-400 ml-2">
              （{todayLabel}）
            </span>
          </h3>
          {filteredPlayers.map((player) => {
            const log = getLog(player.id);
            const bodyVals = log ? getBodyPartValues(log) : [];
            const maxPain = log ? getMaxPainLevel(bodyVals) : 'none';
            const alertColor = log ? getAlertColor(maxPain) : 'bg-white border-gray-200';

            return (
              <div
                key={player.id}
                className={`rounded-xl border-2 p-4 ${alertColor} ${log ? 'cursor-pointer' : ''}`}
                onClick={() => log && setSelectedPlayer({ player, log })}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">{player.name}</span>
                      <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
                        {player.grade}年 / {player.position}
                      </span>
                    </div>
                    {log && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {bodyVals.some((v) => v !== 'none') && (
                          <ConditionBadge value={maxPain} size="sm" />
                        )}
                        {log.memo && (
                          <span className="text-xs bg-yellow-100 text-yellow-700 rounded-full px-2 py-0.5">
                            📝 メモあり
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    {log ? (
                      <span className="text-green-600 font-bold text-sm">✅ 提出済</span>
                    ) : (
                      <span className="text-gray-400 text-sm">⏳ 未提出</span>
                    )}
                    {log && (
                      <p className="text-xs text-gray-400 mt-1">タップで詳細</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* 詳細モーダル */}
      {selectedPlayer && (
        <PlayerDetailModal
          player={selectedPlayer.player}
          log={selectedPlayer.log}
          onClose={() => setSelectedPlayer(null)}
        />
      )}
    </div>
  );
}
