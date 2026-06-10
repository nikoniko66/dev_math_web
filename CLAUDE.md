# CLAUDE.md — ぴたり（行列式 検算ツール）

> このファイルはプロジェクトの不変ルール。毎セッション最初に読むこと。ここに書いてあることは再導出せず前提にする。

## プロダクト
- 「ぴたり」= 2×2・3×3 の**行列式を検算**するユーティリティ。Next.js App Router / TypeScript。
- ユーザーは「自分の手計算が合っているか」を数秒で確かめに来る。**ツールが主役、説明は脇役**。

## 絶対に守る不変条件（INVARIANTS）
1. **計算に LLM / 外部 API を使わない。** すべて純粋関数で確定的に。ネットワーク通信ゼロ・オフライン動作・毎回同じ結果。
2. **浮動小数点で計算しない。** BigInt ベースの有理数 `Fraction`（`lib/fraction.ts`）のみ。答えは**整数か既約分数**。
3. **途中式は「Fraction で計算 → LaTeX 文字列を機械生成 → KaTeX で描画」。** 画像生成 AI は使わない。
4. **二重符号を出さない。** `− −64328` や `+ −589831` は禁止。各項は「演算子(+/−) + 絶対値」に正規化して表示。
5. **UX はツール・ファースト。** 計算機をトップに置き、答えはスクロールせず見える。途中式はデフォルト折りたたみ。
6. **モバイルファースト。** タップ領域 44px 以上、フォーカスリング可視、`prefers-reduced-motion` 尊重。
7. 仮名「ぴたり」は**定数化**（`const APP_NAME = "ぴたり"`）して後で一括変更可能に。
8. 広告枠は `{/* AD SLOT (未実装) */}` のコメント予約のみ。実装しない。
9. **受け入れテスト（下記）は常に緑**に保つ。

## 技術スタック
- Next.js App Router + TypeScript / Tailwind CSS
- KaTeX（`katex.renderToString(latex, { throwOnError:false })` を `components/Katex.tsx` でラップ。CSS は `layout.tsx` で import）
- 画像書き出し：`html-to-image` の `toPng`
- フォント：表示=Space Grotesk、本文(JP)=Zen Kaku Gothic New、数式=KaTeX 組版
- バックエンド・DB なし（全クライアントサイド）。デプロイは Vercel 想定。

## デザイントークン（CSS変数 or tailwind.config に定義）
| 役割 | 値 |
| --- | --- |
| bg | `#F7F8FA` |
| ink | `#14161A` |
| muted | `#5B6470` |
| line | `#E2E5EA` |
| accent（答え・主要CTAのみ） | `#FF5A36` |
| exact（正確さバッジ） | `#1F8A5B` |

差し色 accent は「行列式の値」と主要ボタンだけに使う。他は ink/muted/line で静かに。

## ファイル対応表（編集時はここだけ触る＝トークン節約）
```
app/
  layout.tsx                 # フォント, KaTeX CSS, metadata
  page.tsx                   # ページ配置（ツール・ファースト）
  determinant/page.tsx       # 計算機の専用ページ
  globals.css
components/
  Katex.tsx                  # KaTeX ラッパー（安定・滅多に触らない）
  MatrixInput.tsx            # 入力グリッド＋行列式の縦棒＋フォーカス移動
  MatrixKeypad.tsx           # 自作キーパッド（将来用スタブ。今は未使用）
  AnswerDisplay.tsx          # 行列式の値＋「✓ 正確」バッジ
  StepList.tsx               # 途中式（折りたたみ）
  DeterminantCalculator.tsx  # 状態＋配線だけの薄い司令塔
  UseCases.tsx / Differentiators.tsx / HowItWorks.tsx / Footer.tsx
lib/
  fraction.ts                # 有理数型＋演算＋parse＋toLatex（安定地帯）
  determinant.ts             # 余因子展開＋途中式 LaTeX 生成
  determinant.test.ts        # 受け入れテスト
```

**編集ルーティング**（依頼内容 → 触るファイル）
- 入力の見た目・操作 → `MatrixInput.tsx`
- 答えの表示 → `AnswerDisplay.tsx`
- 途中式の見た目 → `StepList.tsx` ／ 式の中身の文字列生成 → `determinant.ts`
- 計算ロジック → `determinant.ts` / `fraction.ts`（変更時は `determinant.test.ts` も更新）
- ページ全体の構成 → `app/page.tsx`

## 受け入れテスト（`determinant.test.ts`・常に緑）
| 入力 | det |
| --- | --- |
| `[[1,2],[3,4]]` | `-2` |
| `[[1,2,3],[4,5,6],[7,8,10]]` | `-3` |
| `[[2,0,1],[3,0,0],[5,1,1]]` | `3` |
| `[["1/2",1],[1,"1/2"]]` | `-3/4` |
| `[[1,1,1],[1,2,3],[1,4,9]]` | `2` |

## 作業の進め方（Pro 利用枠を節約）
- 1 つの依頼で触るファイルを最小化する。関係ないファイルは読まない。
- ロジック変更時は必ずテストを走らせて緑を確認してから次へ。
- 大きな変更の前に git commit。失敗時は revert で戻す（プロンプトで直すより安い）。

## 今やらないこと（将来）
4×4 以上（行基本変形で途中式）、自作キーパッドの本実装、逆行列・クラメル・固有値、収益化・解析・履歴保存。
