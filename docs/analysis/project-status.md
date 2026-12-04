# プロジェクトの現状

最終更新：2026-12-04

作業の状態（開いているタスク）は`TODO.md`、課題は`docs/analysis/issues-tracking.md`で管理します。
ルールとコマンドの正は`CLAUDE.md`です。

## 構成

- 上下巻の2冊（2026-12-01〜）。上巻「言語とオブジェクト指向編」は第1〜13章と付録A〜P、下巻「アプリケーション開発編」は第14〜26章と付録P〜W。前付けの「はじめに」は両方の巻に入る。Web版（GitHub Pages）の公開とGitHubのリリースでの配布は2026-12-04にやめた（`docs/publishing/03-web.md`）。Pagesには本文を載せないサポートサイト（`site/`、正誤表・コードの案内・問い合わせ）を置く（`docs/publishing/09-site.md`）
- 本文は全26章・7部。章タイトルの正は`manuscripts/chapterXX-*.md`の1行目、順序の正は`vivliostyle.config.js`。章ごとの節構成は`docs/summaries/`、全体の見取り図は`docs/summaries/overview.md`
- 付録はA〜Wの23。並び・題名・載せる巻の正は`scripts/appendices.js`、一覧は`npm run appendix:list`。中身は`appendix/<slug>/`（ディレクトリ名に文字を入れない）。うち15はJDKの内部を観察して確かめるDeep Diveの付録
- 演習は`exercises/chapter01`〜`chapter26`（章番号と一致）と、古いコードを読む教材`exercises/legacy-code-reading/`。本文の章末には演習へのリンクだけを置く
- サンプルコードは「サンプルコードX-Y」の番号で、本文には抜粋を載せ、全文を`sample-code/`に置く（308件、2026-12-04）。統合プロジェクトの初版のコードは`sample-code/integrated-project/`。対象はJava 25で、標準入出力は`IO`クラス
- 図はMermaidの元データ`docs/diagrams/*.mmd`（66枚）から作るSVG
- ページ数（2026-12-03のビルド）: 上巻371ページ、下巻279ページ

## 検査

- pre-commitフック: `check:structure`・`check:compliance`・`check-claims.js --static`・`check:api-names`（主張とAPI名はコミットする節・章・原稿だけ）
- CI: 軽い検査だけ（`check.yml`）と、コードを変えたときのコンパイル（`code.yml`）。時間のかかる検査は`npm run check:local`（手元、約20分）
- 主張の検証（`node scripts/check-claims.js`、手元だけ）: Deep Diveの付録617件（機械で確認513件）、本文295件（機械で確認219件）。2026-12-04に失敗0件（集計は`deep-dive-claims.md`・`manuscript-claims.md`、しくみは`docs/guides/claim-verification.md`）
- `check:api-names`: 本文のインラインコードに書いたJDKのAPI名がJDK 25に実在し、削除予定でないか
- `check:style`: AIが書いた文章に見える箇所の候補（2026-12-04に4件。`ai-style-report.md`）

## このディレクトリの生成物

次のファイルはスクリプトが書き出します。手で編集せず、古くなったらコマンドで作り直します。

| ファイル | 作り直すコマンド |
|---|---|
| `deep-dive-claims.md`・`manuscript-claims.md` | `node scripts/check-claims.js --report`（約4分半） |
| `ai-style-report.md` | `npm run check:style -- --report` |
| `java-sample-check.md` | `npm run check:java -- --report` |
