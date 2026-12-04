# 書籍プロジェクト作業用スクリプト

いずれもリポジトリのルートで実行します。npmスクリプトがあるものは、そちらを使ってください。

## 検査

| スクリプト | npmスクリプト | 役割 |
|---|---|---|
| `check-structure.js` | `check:structure`、`crossref` | 章・演習・付録・用語集・相互参照ガイドの食い違いを検査する（付録は登録表`appendices.js`と、原稿とREADMEの見出し・目次・付録一覧の表・本文の「付録X「題名」」を比べ、登録表の関連する章の本文に付録への案内があるかを両方向で確かめる）。`crossref`で相互参照ガイドを生成する |
| `appendices.js` | なし（ほかのスクリプトが読む） | 付録の登録表。付録の並び（文字はこの順で決まる）・題名・載せる巻・関連する章・Deep Diveかどうかの正 |
| `appendix.js` | `appendix:list`、`appendix:renumber` | 付録の一覧を出す。登録表の並びを変えたあとに、本文・付録・演習・docsの「付録X」を新しい文字に書き換える |
| `check-claude-md-compliance.js` | `check:compliance` | CLAUDE.mdの表記ルール（リストのコロン、太字の見出し的使用など）への違反を検出する |
| `check-java-samples.js` | `check:java`、`check:java:run` | 全文を公開していない番号付きサンプルをjavacでコンパイルし、実行結果を照合する |
| `check-public-code.js` | `check:public-code` | `appendix/`と`exercises/`のコードをJava 25でコンパイルし、テストをJUnitで実行する |
| `check-claims.js` | `check:deep-dive`、`check:claims` | Deep Diveの付録（登録表の`deepDive`）と本文の主張を、台帳（付録は`appendix/<slug>/claims.yml`、本文は`docs/claims/chapterXX.yml`）に書いた方法（`javap`、JVMの実行とログ、フラグの既定値）でJDK 25で確かめる。`--static`は台帳と印の対応とフラグ名だけ（pre-commit）。手順は`docs/guides/claim-verification.md` |
| `check-api-names.js` | `check:api-names` | 本文のインラインコードに書いたJDKのAPI名が、JDK 25に実在し、削除予定・非推奨でないかを確かめる（`java/ApiNames.java`で引く）。例外は`docs/claims/api-names.yml` |
| `sample-code.js` | `check:samples`、`samples:sync`、`samples:extract` | `sample-code/`の全文と本文の抜粋を対応づける（検査、本文への反映、番号の振り直し） |
| `build-book-index.js` | `index`、`index:check` | 節単位の索引（`docs/book-index/`）を作り、要約（`docs/summaries/`）の鮮度を検査する |
| `git-hooks/pre-commit` | なし | 共有のpre-commitフック。`git config core.hooksPath scripts/git-hooks`で有効にする |

## ビルド

| スクリプト | npmスクリプト | 役割 |
|---|---|---|
| `build-volumes.js` | `build`、`build:release`、`build:kdp`、`build:epub`、`build:press`、`build:lecture` | 上巻・下巻を順にビルドする（巻ごとに`BOOK_VOLUME`を付けて`npx vivliostyle build`を呼ぶ。EPUBでは巻ごとに`epub-assets.js`も動かす）。`--volume 2`で片方だけ |
| `book-volumes.js` | なし（`vivliostyle.config.js`と`vfm-volume.js`が読む） | 上巻・下巻に入れる章と付録の定義。`BOOK_VOLUME`（`1`・`2`・`all`、既定は`all`）と、章を選ぶ`BOOK_CHAPTERS`（`1-5,7`）を読む |
| `convert-mermaid-to-images.js` | `mermaid:convert`（`build`から呼ばれる） | `docs/diagrams/*.mmd`を`manuscripts/images/diagrams/`のSVGに変換する。元ファイルか設定が変わったときだけ変換する |
| `diagram-size.js` | `check:diagrams`（CI） | 図を紙面に載せる大きさ（いちばん小さい文字が10Qになる倍率、本文の幅と高さ150mmが上限）を決める。直接実行すると、元データ・画像・原稿の対応、図ごとの文字の大きさ（9Q未満は注意）、線と文字の重なりなどを検査する |
| `diagram-metrics.js` | `mermaid:convert`から呼ばれる | 図をブラウザで開き、いちばん小さい文字の大きさ、線が文字の上を通る箇所、文字が箱からはみ出す箇所、ラベルどうしの重なりを測って`docs/diagrams/.diagram-metrics.json`に書く |
| `vfm-section-label.js` | `build`（`vivliostyle.config.js`の`documentProcessor`） | 章タイトルの`<b>5章</b>`を読み、章の中のh2に`data-chapter`属性を付ける（テーマが「5章 - 3」の形で番号を出す）。下の`vfm-*.js`をまとめて組み込む |
| `vfm-edition.js` | `build`（`documentProcessor`） | 版（`BOOK_EDITION`: `alpha`・`release`・`lecture`）ごとに`class="edition-…"`の要素を出し分け、ビルドした日付・年と講義用の版の配布先（`BOOK_LECTURE`）を入れる。講義用の版では各ページの下中央に配布先と「再配布禁止」を出す（`docs/publishing/08-lecture.md`） |
| `vfm-code-lines.js` | `build`（`documentProcessor`） | コードブロックを1行ずつの`span.code-line`に分け、折り返した続きの行を字下げ＋4文字の位置から始め、縞模様を行ごとに付ける |
| `vfm-index-entries.js` | `build`（`documentProcessor`） | 索引・用語集（`manuscripts/glossary.md`）の「- **用語** - 第N章」を用語と参照先に分ける |
| `vfm-volume.js` | `build`（`documentProcessor`） | 巻ごとに原稿を出し分ける。`data-appendix-range`の要素にその巻の付録の範囲（「付録A〜P」）を入れる。`class="volume-1"`などの要素を選び、目次・索引・相互参照ガイドからその巻にない章と付録を取り除き、ほかの巻へのリンクを文字だけにする |
| `vfm-links.js` | `build`（`documentProcessor`） | 本の中へのリンク`xxx.md#...`を`.html`に直し、本文にインラインコードで書いたURLをリンク（`a.code-url`）にする |
| `vfm-figure-size.js` | `build`（`documentProcessor`） | 図の`<img>`に`diagram-size.js`で決めた幅と高さを書き込む |
| `vfm-line-breaks.js` | `build`（`documentProcessor`） | 両端揃えで字間が大きく開かないようにする。和文に接する原稿の改行（HTMLではスペースになる）を取り除き、インラインコード・URL・本文に書いた長い名前に折り返し位置（`<wbr>`）を入れる |

## 修正の補助

自動で書き換えるため、実行後は`git diff`で全変更箇所を確かめてください。

| スクリプト | npmスクリプト | 役割 |
|---|---|---|
| `fix-claude-md-violations.js` | `fix:compliance` | `check:compliance`の違反のうち、機械的に直せるもの（リスト導入文のコロンなど）を直す。対象ファイルの横に`backup/`を作る。正規表現による書き換えなので、原稿の校正には使わない（`docs/guides/proofreading-workflow.md`） |
| `fix-title-colon-lists.js` | なし | 「- 項目： 説明」形式のリストを階層化リストに変換する（`fix:compliance`の対象外のもの） |

## 削除したスクリプト（2026-11-09）

2025-07〜08に1回だけ使った変換・分析スクリプトと、`tools/`の分割校正ツールは削除しました。
内容は`git log -- scripts tools`で確認できます。

- 番号付け・番号の重複修正（`add_code_listing_numbers.py`ほか）は`sample-code.js number`と`check:samples`に置き換えた
- 構造の分析（`analyze_*.py`）は`build-book-index.js`と`check-structure.js`に置き換えた
- 文体・長文・コロンの一括変換（`fix_dearu_style.py`、`fix_long_sentences.py`、`tools/convert_colon_patterns*.py`ほか）は、文言の欠落（Issue #013）の原因になったため再利用しない。校正は`docs/guides/proofreading-workflow.md`の手順で行う
