'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SubmitButton from '@/app/components/SubmitButton';
import {
  BODY_PARTS,
  PAIN_LEVELS,
  SCALE_1_TO_5,
  SCALE_LABELS,
  STRESS_OPTIONS,
  BREAKFAST_OPTIONS,
  APPETITE_OPTIONS,
} from '@/app/lib/constants';

type FormData = {
  activity_date: string;
  position: string;
  sleep_hours: string;
  sleep_minutes_extra: string;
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

// 初期値は空文字 → useEffect で今日の日付を設定
const initialForm: FormData = {
  activity_date: '',
  position: '',
  sleep_hours: '7',
  sleep_minutes_extra: '0',
  sleep_quality: 3,
  fatigue_level: 3,
  shoulder_throw: 'none',
  shoulder_glove: 'none',
  elbow_throw: 'none',
  elbow_glove: 'none',
  wrist_fingers: 'none',
  back_waist: 'none',
  hip_buttocks: 'none',
  knee: 'none',
  ankle_shin: 'none',
  mental_condition: 3,
  stress_level: 'none',
  breakfast: 'full',
  appetite: 'good',
  memo: '',
};

function ScaleButtons({
  field,
  value,
  onChange,
}: {
  field: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const labels = SCALE_LABELS[field] ?? {};
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        {SCALE_1_TO_5.map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`flex-1 h-12 rounded-xl text-xl font-bold border-2 transition-all active:scale-95 ${
              value === n
                ? 'bg-[#1a2b5e] text-white border-[#1a2b5e] shadow-md'
                : 'bg-gray-50 text-gray-500 border-gray-200'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
      {labels[value] && (
        <p className="text-center text-sm text-gray-500">{labels[value]}</p>
      )}
    </div>
  );
}

function PainSelector({
  label,
  field,
  value,
  onChange,
}: {
  label: string;
  field: string;
  value: string;
  onChange: (field: string, v: string) => void;
}) {
  return (
    <div className="mb-4">
      <p className="text-sm font-semibold text-gray-700 mb-2">{label}</p>
      <div className="grid grid-cols-2 gap-2">
        {PAIN_LEVELS.map((pl) => (
          <button
            key={pl.value}
            type="button"
            onClick={() => onChange(field, pl.value)}
            className={`py-3 px-2 rounded-xl text-sm font-medium border-2 transition-all active:scale-95 ${
              value === pl.value
                ? pl.color + ' border-current shadow-sm'
                : 'bg-gray-50 text-gray-500 border-gray-200'
            }`}
          >
            {pl.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#1a2b5e] text-white text-sm font-bold px-4 py-2 rounded-lg mb-4">
      {children}
    </div>
  );
}

export default function ConditionPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setForm((prev) => ({ ...prev, activity_date: today }));
  }, []);

  const setField = (key: keyof FormData, value: string | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const setPainField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 睡眠時間を分換算
    const sleep_minutes =
      parseInt(form.sleep_hours) * 60 + parseInt(form.sleep_minutes_extra);

    const payload = {
      ...form,
      sleep_minutes,
    };

    console.log('送信データ:', payload);

    // TODO: Supabase へ POST する
    // const { error } = await supabase.from('condition_logs').insert(payload);

    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="text-7xl mb-4">✅</div>
          <h2 className="text-2xl font-black text-[#1a2b5e] mb-2">送信完了！</h2>
          <p className="text-gray-600 mb-8">コンディションを記録しました。</p>
          <button
            onClick={() => { setSubmitted(false); setForm(initialForm); }}
            className="bg-[#1a2b5e] text-white px-8 py-3 rounded-xl font-bold"
          >
            もう一度入力する
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <header className="bg-[#1a2b5e] text-white px-4 py-4 sticky top-0 z-10 shadow-md">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <span className="text-2xl">⚾</span>
          <div>
            <h1 className="font-black text-lg leading-none">阿見ボーイズ</h1>
            <p className="text-blue-200 text-xs">コンディション入力</p>
          </div>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="max-w-lg mx-auto px-4 py-6 space-y-6">

        {/* ① 活動日 */}
        <section>
          <SectionTitle>① 活動日</SectionTitle>
          <input
            type="date"
            value={form.activity_date}
            onChange={(e) => setField('activity_date', e.target.value)}
            required
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-[#1a2b5e]"
          />
        </section>

        {/* ② ポジション */}
        <section>
          <SectionTitle>② ポジション</SectionTitle>
          <input
            type="text"
            value={form.position}
            onChange={(e) => setField('position', e.target.value)}
            placeholder="例: ピッチャー"
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:border-[#1a2b5e]"
          />
        </section>

        {/* ③ 睡眠時間 */}
        <section>
          <SectionTitle>③ 昨日、何時間寝ましたか？</SectionTitle>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              max="12"
              value={form.sleep_hours}
              onChange={(e) => setField('sleep_hours', e.target.value)}
              className="w-20 border-2 border-gray-200 rounded-xl px-3 py-3 text-2xl text-center focus:outline-none focus:border-[#1a2b5e]"
            />
            <span className="text-gray-600 font-semibold">時間</span>
            <select
              value={form.sleep_minutes_extra}
              onChange={(e) => setField('sleep_minutes_extra', e.target.value)}
              className="border-2 border-gray-200 rounded-xl px-3 py-3 text-lg focus:outline-none focus:border-[#1a2b5e]"
            >
              {[0, 15, 30, 45].map((m) => (
                <option key={m} value={m}>{m}分</option>
              ))}
            </select>
          </div>
        </section>

        {/* ④ 睡眠の質 */}
        <section>
          <SectionTitle>④ 眠れた感じは？（1〜5）</SectionTitle>
          <ScaleButtons
            field="sleep_quality"
            value={form.sleep_quality}
            onChange={(v) => setField('sleep_quality', v)}
          />
        </section>

        {/* ⑤ 疲労度 */}
        <section>
          <SectionTitle>⑤ 練習後の体の疲れ（1〜5）</SectionTitle>
          <ScaleButtons
            field="fatigue_level"
            value={form.fatigue_level}
            onChange={(v) => setField('fatigue_level', v)}
          />
        </section>

        {/* ⑥ 身体部位 */}
        <section>
          <SectionTitle>⑥ 体の状態（部位ごと）</SectionTitle>
          {BODY_PARTS.map((part) => (
            <PainSelector
              key={part.key}
              label={part.label}
              field={part.key}
              value={form[part.key as keyof FormData] as string}
              onChange={setPainField}
            />
          ))}
        </section>

        {/* ⑦ 気持ち */}
        <section>
          <SectionTitle>⑦ 今日の練習、気持ち（1〜5）</SectionTitle>
          <ScaleButtons
            field="mental_condition"
            value={form.mental_condition}
            onChange={(v) => setField('mental_condition', v)}
          />
        </section>

        {/* ⑧ ストレス */}
        <section>
          <SectionTitle>⑧ 悩みやストレス</SectionTitle>
          <div className="grid grid-cols-3 gap-3">
            {STRESS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setField('stress_level', opt.value)}
                className={`py-4 rounded-xl text-sm font-semibold border-2 transition-all active:scale-95 ${
                  form.stress_level === opt.value
                    ? 'bg-[#1a2b5e] text-white border-[#1a2b5e]'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        {/* ⑨ 朝ごはん */}
        <section>
          <SectionTitle>⑨ 朝ごはん</SectionTitle>
          <div className="space-y-2">
            {BREAKFAST_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setField('breakfast', opt.value)}
                className={`w-full py-4 rounded-xl text-base font-semibold border-2 transition-all active:scale-95 ${
                  form.breakfast === opt.value
                    ? 'bg-[#1a2b5e] text-white border-[#1a2b5e]'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        {/* ⑩ 食欲 */}
        <section>
          <SectionTitle>⑩ 食欲</SectionTitle>
          <div className="grid grid-cols-3 gap-3">
            {APPETITE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setField('appetite', opt.value)}
                className={`py-4 rounded-xl text-sm font-semibold border-2 transition-all active:scale-95 ${
                  form.appetite === opt.value
                    ? 'bg-[#1a2b5e] text-white border-[#1a2b5e]'
                    : 'bg-gray-50 text-gray-600 border-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        {/* ⑪ 伝えたいこと */}
        <section>
          <SectionTitle>⑪ 伝えたいこと（任意）</SectionTitle>
          <textarea
            value={form.memo}
            onChange={(e) => setField('memo', e.target.value)}
            placeholder="コーチへのメモなど…"
            rows={4}
            className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-[#1a2b5e] resize-none"
          />
        </section>

        {/* 送信ボタン */}
        <div className="pb-8">
          <SubmitButton label="コンディションを送信する" loading={loading} />
        </div>
      </form>
    </div>
  );
}
