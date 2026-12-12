'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import SubmitButton from '@/app/components/SubmitButton';

export default function PlayerLoginPage() {
  const router = useRouter();
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // TODO: Supabase認証に差し替える
    // モック認証（開発用）
    await new Promise((r) => setTimeout(r, 800));
    if (loginId === 'tanaka01' && password === 'pass123') {
      // セッション情報をlocalStorageに保存（後でJWTに差し替え）
      localStorage.setItem('player_id', 'p1');
      localStorage.setItem('player_name', '田中 太郎');
      router.push('/player/condition');
    } else {
      setError('ログインIDまたはパスワードが違います');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2b5e] to-[#2a3f8f] flex flex-col items-center justify-center px-4">
      {/* ロゴ・チーム名 */}
      <div className="mb-10 text-center">
        {/* 野球ボールアイコン */}
        <div className="mx-auto mb-4 w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg">
          <span className="text-4xl">⚾</span>
        </div>
        <h1 className="text-white text-3xl font-black tracking-wide">阿見ボーイズ</h1>
        <p className="text-blue-200 text-sm mt-1">コンディション管理システム</p>
      </div>

      {/* ログインカード */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-[#1a2b5e] text-xl font-bold mb-6 text-center">選手ログイン</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* ログインID */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              ログインID
            </label>
            <input
              type="text"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder="例: tanaka01"
              required
              autoComplete="username"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-[#1a2b5e] transition-colors"
            />
          </div>

          {/* パスワード */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              パスワード
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワードを入力"
              required
              autoComplete="current-password"
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-[#1a2b5e] transition-colors"
            />
          </div>

          {/* エラーメッセージ */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-3 border border-red-200">
              {error}
            </div>
          )}

          <SubmitButton label="ログイン" loading={loading} />
        </form>

        {/* 開発用ヒント */}
        <p className="text-gray-400 text-xs text-center mt-4">
          ※開発用: tanaka01 / pass123
        </p>
      </div>

      {/* スタッフログインリンク */}
      <a
        href="/staff"
        className="mt-6 text-blue-200 text-sm underline underline-offset-2"
      >
        スタッフ・コーチの方はこちら
      </a>
    </div>
  );
}
