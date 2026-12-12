'use client';

import { PAIN_LEVELS } from '@/app/lib/constants';

type Props = {
  value: string;
  size?: 'sm' | 'md';
};

export default function ConditionBadge({ value, size = 'md' }: Props) {
  const level = PAIN_LEVELS.find((l) => l.value === value);
  if (!level) return null;

  const sizeClass = size === 'sm'
    ? 'text-xs px-2 py-0.5'
    : 'text-sm px-3 py-1';

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${level.color} ${sizeClass}`}
    >
      {level.label}
    </span>
  );
}

// 最高の痛みレベルを取得するユーティリティ
export function getMaxPainLevel(values: string[]): string {
  const order = ['none', 'slight', 'pain', 'severe'];
  let max = 0;
  for (const v of values) {
    const idx = order.indexOf(v);
    if (idx > max) max = idx;
  }
  return order[max];
}

// アラートカラーを返すユーティリティ
export function getAlertColor(maxPain: string): string {
  if (maxPain === 'severe') return 'bg-red-50 border-red-300';
  if (maxPain === 'pain')   return 'bg-orange-50 border-orange-300';
  if (maxPain === 'slight') return 'bg-yellow-50 border-yellow-200';
  return 'bg-white border-gray-200';
}
