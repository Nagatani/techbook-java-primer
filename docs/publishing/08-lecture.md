# 講義用の版

大学の講義で、履修者だけに本文のPDFを配るときに使う版です（2026-12-04〜）。
本文は書籍として出版するので、Webには公開しません（[03-web.md](03-web.md)）。
講義用の版は、どこへ配ったものかがわかるように、表紙・奥付・各ページに配布先を入れます。

## 作る

配布先を`BOOK_LECTURE`に書いて、`npm run build:lecture`を流します。

```bash
BOOK_LECTURE="○○大学 ○○演習 2027年度" npm run build:lecture
# → output/techbook-java-primer-lecture-vol1.pdf・-vol2.pdf
```

講義で使う章だけを入れるときは、`BOOK_CHAPTERS`に章の番号を書きます。範囲は「-」、区切りは「,」です。

```bash
BOOK_LECTURE="○○大学 ○○演習 2027年度" BOOK_CHAPTERS=1-5 npm run build:lecture
# → output/techbook-java-primer-lecture-vol1-ch1-5.pdf（第1〜5章は上巻なので、下巻は作らない）

BOOK_LECTURE="○○大学 ○○演習 2027年度" BOOK_CHAPTERS=14-16,21 npm run build:lecture
# → output/techbook-java-primer-lecture-vol2-ch14-16_21.pdf
```

- 選んだ章を1つも含まない巻は作らない。片方の巻だけを作るときは`npm run build:lecture -- --volume 2`のように巻も指定できる
- 目次・索引・相互参照ガイドからは、選ばなかった章を取り除く。選ばなかった章へのリンクは文字だけにする
- 付録はその巻のものをすべて入れる（どれも短いページで、演習のREADMEから案内しているため）
- 「はじめに」は入れる。本文の「第N章で学びます」のような、入れなかった章への言及はそのまま残る
- ノンブルは、入れた最初の章を1ページとして数える
- `BOOK_CHAPTERS`はほかの版（`npm run build`など）でも使える。章を選ぶしくみは`scripts/book-volumes.js`

## 講義用の版で変わるところ

| 場所 | 表示 |
|---|---|
| 表紙 | 上端に「LECTURE EDITION｜講義資料・再配布禁止」、書名の下に「（配布先）　講義資料」 |
| 各ページの下中央 | 「（配布先）　講義資料・再配布禁止」（表紙を除くすべてのページ。章の最初のページにも出す） |
| 奥付 | ビルドした日と「講義資料（配布先）」、履修者以外への再配布とWebへの掲載を禁じる注意書き |

ALPHA版の「ALPHA VERSION」と「執筆中のALPHA版です」の注意書きは出ません。中身はビルドしたときの原稿です。

しくみは`scripts/vfm-edition.js`です。原稿の`class="edition-lecture"`の要素を講義用の版だけに出し、`<span data-lecture-label></span>`を`BOOK_LECTURE`に置き換えます。各ページの文字は、テーマで使っていないページ下中央の欄（`@bottom-center`）に出します。

## 確かめる

- 表紙と奥付の配布先が正しい（年度の書き間違いに気づきにくい）
- 各ページの下中央に配布先が出ている
- `BOOK_CHAPTERS`を使ったときは、目次に選んだ章だけが並び、ページ番号が合っている

## 配る

- 大学のLMS（Moodle・Google Classroomなど）で、履修者だけが取得できる場所に置く
- GitHub・Webの公開の場所には置かない。このリポジトリにも入れない（`output/`は`.gitignore`の対象）
- 年度や科目が変わったら、`BOOK_LECTURE`を変えて作り直す

## 使えない組み合わせ

- 講義用の版はPDFだけを作る。EPUB（`BOOK_TARGET=epub`）とKDPの本文PDF（`BOOK_TARGET=kdp`）とは組み合わせられない
- `BOOK_LECTURE`がないと止まる。`"`・`\`・改行は使えない

---

最終更新：2026-12-04
