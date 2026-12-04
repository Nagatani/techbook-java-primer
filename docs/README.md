# ドキュメント管理ディレクトリ

このディレクトリには、書籍プロジェクトの管理資料を置きます。書籍の本文は`manuscripts/`にあり、このディレクトリの内容は書籍に含まれません。

作業のルールの正は、リポジトリ直下の`CLAUDE.md`です。この文書は、どの資料がどこにあるかの案内です。

## プロジェクト概要（2026-12-04時点）

- 書籍名：Java入門（大学2年生のための実践的プログラミング入門 オブジェクト指向言語 Java）
- 著者：Hidehiro Nagatani
- 対象読者：C言語で手続き型プログラミングを学んだ学生
- 構成：上下巻の2冊。全26章（上巻は第1〜13章、下巻は第14〜26章）と付録A〜W（上巻に付録A〜P、下巻に付録P〜W。並び・題名・巻の正は`scripts/appendices.js`）。章タイトルの正は各章ファイル（`manuscripts/chapterXX-*.md`）の1行目
- 対象のJava：Java 25（公開するコードはJava 25でコンパイル・実行できる状態を保つ）
- 組版：Vivliostyle（設定は`vivliostyle.config.js`、テーマは`theme/my-theme/theme.css`、出力は`output/techbook-java-primer-vol1.pdf`・`-vol2.pdf`）

## ディレクトリの分類（2026-12-04に整理）

| 分類 | ディレクトリ | 内容 |
|---|---|---|
| 出版で読む | `publishing/` | 著者向けの出版作業マニュアル（検査、PDF、Web版をやめたこと、KDPのペーパーバック、EPUBとKindle、入稿用PDF、出版の日の書き換え、講義用の版） |
| 校閲で読む | `guides/` | 文章の規約・校正の手順・コードの確かめ方・表記の検査・箇条書き／コードブロック／コラムの書き方 |
| 校閲で読む | `summaries/` | 章・付録ごとの要約（索引のハッシュで古くなったことを検出する） |
| 校閲で読む | `analysis/` | 開いている課題（`issues-tracking.md`）、解決済みの課題と作業の記録（`issues-resolved.md`）、現状の要約（`project-status.md`）、検査のレポート（`java-sample-check.md`・`deep-dive-claims.md`・`manuscript-claims.md`・`ai-style-report.md`、生成物。作り直し方は`project-status.md`） |
| 検査の入力 | `claims/` | 本文の事実の主張の台帳（`chapterXX.yml`）と観察用のプログラム（`chapterXX/`）、API名の例外（`api-names.yml`）。`check:claims`・`check:api-names`が読む（`guides/claim-verification.md`） |
| 生成物 | `book-index/` | 原稿の節ごとの行範囲（`npm run index`で生成。手で編集しない） |
| ビルドの入力 | `diagrams/` | 図の元データ（Mermaidの`chapterXX-内容.mmd`）と設定。`npm run mermaid:convert`が`manuscripts/images/diagrams/`のSVGを作る。本で使わない図は`diagrams/unused/` |

`summaries/`・`book-index/`・`diagrams/`・`claims/`と、`analysis/`の生成物の場所はスクリプトが前提にしているので、移さないでください。

## まず読む資料

| 資料 | 内容 |
|---|---|
| `../CLAUDE.md` | 執筆・コード・Git・依存関係のルール、コマンド一覧 |
| `../TODO.md` | 開いているタスク（出版までに必要なもの、Claudeが進められるもの、著者が書けば良くなるもの） |
| `publishing/README.md` | 出版作業マニュアルの目次（出力ごとのコマンドと確かめ方） |
| `guides/writing-guidelines-textlint-compliance.md` | 原稿を書く・直すときの文章の規約（必読） |
| `guides/proofreading-workflow.md` | 校正の手順と注意点 |
| `guides/code-verification.md` | 公開コードをJava 25で確かめる手順と、見つかった誤りのパターン |
| `guides/claim-verification.md` | 本文とDeep Diveの付録の主張を台帳（claims.yml）と観察用のプログラムで確かめるしくみと手順 |
| `guides/claude-md-compliance-guide.md` | `npm run check:compliance`（pre-commitフックで実行する表記ルールの検査）の内容と使い方 |
| `guides/bullet-point-usage-guide.md` | 箇条書きにする内容と文章で書く内容の目安 |
| `guides/code-styling-guide.md` | コードブロックの書き方とビルドで付く見た目 |
| `guides/column-guidelines.md` | コラムの書き方 |
| `guides/book-defaults.md` | 同じ目的に複数の書き方があるときに本書が使うもの（JSONはGson、など） |
| `guides/ai-style-rules.yml` | `npm run check:style`のルール（AIが書いた文章に見える語・文の形、直さない箇所） |
| `summaries/README.md` | 章ごとの要約と、章全体を読まずに作業する方法 |
| `analysis/issues-tracking.md` | 開いている課題と、継続して見直す点 |

## 主なコマンド

```bash
npm run build                    # PDFを生成する（上巻・下巻）
npm run build4web                # 2冊を合わせたHTMLを生成する（手元での確認用。公開しない）
npm run preview                  # プレビュー
npm run lint                     # textlintで原稿を検査する
npm run check:compliance         # CLAUDE.mdの表記ルールへの違反を検査する（pre-commitフックでも実行）
npm run check:structure          # 章・演習・付録・用語集・相互参照の食い違いを検査する
npm run check:samples -- --no-run   # サンプルコードの抜粋の一致とコンパイルを検査する
npm run check:public-code -- --no-test   # 付録・演習のコードのコンパイルを検査する
npm run check:diagrams           # 図の元データ・画像・原稿の対応と文字の大きさを検査する
npm run index && npm run index:check  # 索引を作り直し、要約が古くなっていないか確かめる
```

コマンドの詳細は`CLAUDE.md`の「Commands」を参照してください。

---

最終更新：2026-12-04
