# ⚾ 阿見ボーイズ コンディション管理システム

中学硬式野球チーム「阿見ボーイズ」向けのコンディショニング管理Webアプリ。

---

## 画面構成

| URL | 説明 |
|-----|------|
| `/player/login` | 選手ログイン画面（トップ） |
| `/player/condition` | 選手コンディション入力フォーム |
| `/staff` | スタッフ向け提出状況・アラート画面 |
| `/admin` | 管理者向け選手管理・グラフ・CSVエクスポート |

---

## 技術スタック

- **Next.js 16**（App Router）
- **TypeScript**
- **Tailwind CSS**（スマホ優先デザイン）
- **Recharts**（グラフ）
- **Supabase**（予定 - 現在はモックデータ）

---

## 開発環境セットアップ

```bash
cd ami-boys-condition
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く（→ `/player/login` へリダイレクト）

---

## 開発用ログイン情報（モック）

| ロール | ログインID | パスワード |
|--------|-----------|-----------|
| 選手（田中太郎） | tanaka01 | pass123 |

---

## ファイル構成

```
ami-boys-condition/
├── app/
│   ├── layout.tsx                    # 共通レイアウト
│   ├── page.tsx                      # / → /player/login へリダイレクト
│   ├── components/
│   │   ├── ConditionBadge.tsx        # 痛みレベルバッジ
│   │   └── SubmitButton.tsx          # 送信ボタン
│   ├── lib/
│   │   ├── constants.ts              # 定数定義（痛みレベル・選択肢等）
│   │   └── mock-data.ts              # 開発用モックデータ
│   ├── player/
│   │   ├── login/page.tsx            # 選手ログイン
│   │   └── condition/page.tsx        # コンディション入力フォーム
│   ├── staff/page.tsx                # スタッフ用提出状況画面
│   └── admin/page.tsx                # 管理者画面
└── docs/
    └── db-schema.sql                 # Supabase用DBスキーマ
```

---

## 次のステップ：Supabase接続

### 1. Supabaseプロジェクト作成

1. [supabase.com](https://supabase.com) でプロジェクト作成
2. `docs/db-schema.sql` をSQL Editorで実行
3. プロジェクトURL と anon key を取得

### 2. 環境変数設定

```bash
cp .env.example .env.local
```

`.env.local` を編集：

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Supabaseクライアント追加

```bash
npm install @supabase/supabase-js
```

`app/lib/supabase.ts` を作成：

```typescript
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

### 4. モックデータをSupabaseに差し替え

各ページで `MOCK_*` を使っている箇所を `supabase.from(...)` に順次差し替える。

### 5. 認証実装

- Supabase Auth でカスタム認証（login_id + password_hash）
- または JWT + RLS で行レベルセキュリティを設定

---

## デザイン方針

- メインカラー：紺（`#1a2b5e`）
- スマホ優先（max-w-lg、大きなタップターゲット）
- 中学生でも迷わないシンプルUI
- 日本語のみ

---

## アラートロジック

身体部位の痛みレベルに応じて自動アラート：

| 状態 | 条件 |
|------|------|
| 🔴 要注意（赤） | いずれかの部位が「かなり痛い」 |
| 🟠 注意（橙） | いずれかの部位が「痛みあり」 |
| 🟡 観察（黄） | いずれかの部位が「少し気になる」 |
| ✅ 正常（緑） | 全部位「違和感なし」 |
