'use client';

import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { MOCK_PLAYERS, MOCK_CONDITION_LOGS, type Player } from '@/app/lib/mock-data';

// 過去7日の提出率ダミーデータ
const submissionData = [
  { date: '12/6', rate: 75 },
  { date: '12/7', rate: 88 },
  { date: '12/8', rate: 100 },
  { date: '12/9', rate: 63 },
  { date: '12/10', rate: 88 },
  { date: '12/11', rate: 100 },
  { date: '12/12', rate: 50 },
];

function PlayerFormModal({
  player,
  onClose,
  onSave,
}: {
  player: Player | null;
  onClose: () => void;
  onSave: (p: Player) => void;
}) {
  const isNew = !player;
  const [form, setForm] = useState<Player>(
    player ?? { id: crypto.randomUUID(), name: '', grade: 1, position: '', login_id: '' }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-[#1a2b5e] text-white px-5 py-4 flex items-center justify-between">
          <h3 className="font-black text-lg">{isNew ? '選手を追加' : '選手を編集'}</h3>
          <button onClick={onClose} className="text-white text-2xl">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">名前</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#1a2b5e]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">学年</label>
            <select
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: parseInt(e.target.value) })}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#1a2b5e]"
            >
              <option value={1}>1年生</option>
              <option value={2}>2年生</option>
              <option value={3}>3年生</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">ポジション</label>
            <input
              type="text"
              value={form.position}
              onChange={(e) => setForm({ ...form, position: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#1a2b5e]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">ログインID</label>
            <input
              type="text"
              value={form.login_id}
              onChange={(e) => setForm({ ...form, login_id: e.target.value })}
              required
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#1a2b5e]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#1a2b5e] text-white py-4 rounded-xl font-bold text-lg"
          >
            {isNew ? '追加する' : '保存する'}
          </button>
        </form>
      </div>
    </div>
  );
}

function exportCSV(players: Player[]) {
  const logs = MOCK_CONDITION_LOGS;
  const header = [
    '活動日', '選手名', '学年', 'ポジション',
    '睡眠(分)', '睡眠の質', '疲労度',
    '肩(投)', '肩(グラブ)', '肘(投)', '肘(グラブ)', '手首指', '背腰', '股関節', '膝', '足首すね',
    '気持ち', 'ストレス', '朝食', '食欲', 'メモ',
  ].join(',');

  const rows = logs.map((log) => {
    const player = players.find((p) => p.id === log.player_id);
    return [
      log.activity_date,
      player?.name ?? '',
      player?.grade ?? '',
      player?.position ?? '',
      log.sleep_minutes,
      log.sleep_quality,
      log.fatigue_level,
      log.shoulder_throw, log.shoulder_glove,
      log.elbow_throw, log.elbow_glove,
      log.wrist_fingers, log.back_waist,
      log.hip_buttocks, log.knee, log.ankle_shin,
      log.mental_condition, log.stress_level,
      log.breakfast, log.appetite,
      `"${log.memo}"`,
    ].join(',');
  });

  const csv = [header, ...rows].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ami-boys-condition-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPage() {
  const [players, setPlayers] = useState<Player[]>(MOCK_PLAYERS);
  const [modalPlayer, setModalPlayer] = useState<Player | null | undefined>(undefined);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleSave = (saved: Player) => {
    setPlayers((prev) => {
      const idx = prev.findIndex((p) => p.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [...prev, saved];
    });
  };

  const handleDelete = (id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-[#1a2b5e] text-white px-4 py-4 shadow-md">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚾</span>
            <div>
              <h1 className="font-black text-lg leading-none">阿見ボーイズ</h1>
              <p className="text-blue-200 text-xs">管理者画面</p>
            </div>
          </div>
          <a href="/staff" className="text-blue-200 text-xs underline">スタッフ画面へ</a>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-8">

        {/* 提出率グラフ */}
        <section>
          <h2 className="font-black text-gray-800 text-lg mb-4">📊 過去7日の提出率</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={submissionData} margin={{ top: 5, right: 10, bottom: 5, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  formatter={(v) => [`${v}%`, '提出率']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]}>
                  {submissionData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.rate >= 80 ? '#1a2b5e' : entry.rate >= 60 ? '#3b82f6' : '#93c5fd'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* CSVエクスポート */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-black text-gray-800 text-lg">📋 データ管理</h2>
          </div>
          <button
            onClick={() => exportCSV(players)}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-base transition-colors"
          >
            📥 CSVエクスポート
          </button>
        </section>

        {/* 選手管理 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-black text-gray-800 text-lg">👦 選手管理</h2>
            <button
              onClick={() => setModalPlayer(null)}
              className="bg-[#1a2b5e] text-white px-4 py-2 rounded-xl text-sm font-bold"
            >
              ＋ 追加
            </button>
          </div>

          <div className="space-y-3">
            {[1, 2, 3].map((grade) => {
              const gradePlayerList = players.filter((p) => p.grade === grade);
              if (gradePlayerList.length === 0) return null;
              return (
                <div key={grade}>
                  <h3 className="text-sm font-bold text-gray-500 mb-2 pl-1">{grade}年生</h3>
                  {gradePlayerList.map((player) => (
                    <div
                      key={player.id}
                      className="bg-white rounded-xl border border-gray-200 px-4 py-3 mb-2 flex items-center justify-between shadow-sm"
                    >
                      <div>
                        <span className="font-bold text-gray-800">{player.name}</span>
                        <span className="text-gray-400 text-sm ml-2">{player.position}</span>
                        <p className="text-xs text-gray-400 mt-0.5">ID: {player.login_id}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setModalPlayer(player)}
                          className="text-[#1a2b5e] border-2 border-[#1a2b5e] px-3 py-1.5 rounded-lg text-sm font-semibold"
                        >
                          編集
                        </button>
                        <button
                          onClick={() => setDeleteId(player.id)}
                          className="text-red-500 border-2 border-red-300 px-3 py-1.5 rounded-lg text-sm font-semibold"
                        >
                          削除
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 追加・編集モーダル */}
      {modalPlayer !== undefined && (
        <PlayerFormModal
          player={modalPlayer}
          onClose={() => setModalPlayer(undefined)}
          onSave={handleSave}
        />
      )}

      {/* 削除確認 */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-6 max-w-xs w-full text-center shadow-xl">
            <p className="text-lg font-bold text-gray-800 mb-2">削除しますか？</p>
            <p className="text-sm text-gray-500 mb-6">この操作は取り消せません</p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-semibold text-gray-600"
              >
                キャンセル
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                className="flex-1 py-3 bg-red-500 text-white rounded-xl font-semibold"
              >
                削除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
