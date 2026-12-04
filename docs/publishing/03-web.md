# Web版の公開をやめたこと（2026-12-04〜）

本文は書籍として出版し、読者には購入してもらう形にしました（著者の判断）。
それまでALPHA版をGitHub Pagesで公開し、`v*`のタグでGitHubのリリースにPDFとEPUBを添付していましたが、どちらもやめました。
大学の講義で配るときは、講義用の版をLMSなどで履修者だけに配ります（[08-lecture.md](08-lecture.md)）。
GitHub Pagesは、本文を載せない書籍のサポートサイト（正誤表など）に使います（[09-site.md](09-site.md)）。

## やめたもの

| もの | 対応 |
|---|---|
| GitHub Pagesへの公開（`.github/workflows/deploy.yml`） | ワークフローを削除した。Pagesはサポートサイト（`site/`、`.github/workflows/site.yml`）に置き換える |
| GitHubのリリースへのPDF・EPUBの添付（`.github/workflows/release.yml`） | ワークフローを削除した。`v0.9.0-alpha.1`のリリースを消す（タグは残す） |
| READMEのWeb版へのリンク | 消した |
| 表紙・奥付の「Web配布版」の表示 | 「執筆中の版」にした |

`npm run build4web`は残しています。手元でHTMLを確かめるためと、依存を変えたときの確認（`CLAUDE.md`）に使います。出力の`dist/`はリポジトリに入れません。

## GitHubの側で行うこと

ワークフローを消しても、公開済みのページとリリースは残ります。

- Pages: サポートサイトのワークフロー（`site.yml`）が初めて動くと、以前のWeb版はサポートサイトに置き換わる。Pagesの公開を外す必要はない。以前のWeb版のURL（`chapter01-introduction.html`など）は、サイトの`404.html`になる
- リリース: 著者が次のコマンドで消す（「Releases」の画面からも消せる）

```bash
gh release delete v0.9.0-alpha.1 --yes   # リリースと添付のPDF・EPUBを消す（タグは残る）
gh release list                          # 何も出なければ消えている
```

## 本文を外に出さないための注意

- このリポジトリは公開なので、`manuscripts/`の原稿はGitHub上で読めます。gitの履歴にも過去の版が残っています。原稿を外から見えなくするには、原稿を非公開のリポジトリへ移す必要があります（保留。`TODO.md`）
- 公開リポジトリでは、GitHub Actionsの成果物（Artifacts）も、GitHubにサインインした人ならだれでも取得できます。本文のPDF・EPUB・HTMLを作るワークフローを足さないでください
- Pagesへ公開するのは`site/`だけです。サイトに本文を載せないでください（`09-site.md`）
- PDF・EPUB・講義用の版は手元で作ります。`output/`と`dist/`はリポジトリに入れません（`.gitignore`）
- すでに配ったALPHA版（Pages、リリース、フォーク、各種のキャッシュ）は回収できません

## 戻すとき

Web版を公開し直すときは、削除したワークフローをgitの履歴から戻します。Pagesはサポートサイトと共用なので、`site.yml`を止めるか、Web版の出力にサイトを含める形に組み直します。

```bash
git log --oneline --diff-filter=D -- .github/workflows/deploy.yml   # 削除したコミットを探す
git checkout <削除したコミット>^ -- .github/workflows/deploy.yml
```

---

最終更新：2026-12-04
