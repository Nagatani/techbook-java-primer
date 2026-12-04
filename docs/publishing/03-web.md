# Web版の公開をやめたこと（2026-12-04〜）

本文は書籍として出版し、読者には購入してもらう形にしました（著者の判断）。
それまでALPHA版をGitHub Pagesで公開し、`v*`のタグでGitHubのリリースにPDFとEPUBを添付していましたが、どちらもやめました。
大学の講義で配るときは、講義用の版をLMSなどで履修者だけに配ります（[08-lecture.md](08-lecture.md)）。

## やめたもの

| もの | 対応 |
|---|---|
| GitHub Pagesへの公開（`.github/workflows/deploy.yml`） | ワークフローを削除し、リポジトリの設定でPagesの公開を外した |
| GitHubのリリースへのPDF・EPUBの添付（`.github/workflows/release.yml`） | ワークフローを削除し、`v0.9.0-alpha.1`のリリースを消した（タグは残した） |
| READMEのWeb版へのリンク | 消した |
| 表紙・奥付の「Web配布版」の表示 | 「執筆中の版」にした |

`npm run build4web`は残しています。手元でHTMLを確かめるためと、依存を変えたときの確認（`CLAUDE.md`）に使います。出力の`dist/`はリポジトリに入れません。

## 本文を外に出さないための注意

- このリポジトリは公開なので、`manuscripts/`の原稿はGitHub上で読めます。gitの履歴にも過去の版が残っています。原稿を外から見えなくするには、原稿を非公開のリポジトリへ移す必要があります（保留。`TODO.md`）
- 公開リポジトリでは、GitHub Actionsの成果物（Artifacts）も、GitHubにサインインした人ならだれでも取得できます。本文のPDF・EPUB・HTMLを作るワークフローを足さないでください
- PDF・EPUB・講義用の版は手元で作ります。`output/`と`dist/`はリポジトリに入れません（`.gitignore`）
- すでに配ったALPHA版（Pages、リリース、フォーク、各種のキャッシュ）は回収できません

## 戻すとき

Web版を公開し直すときは、削除したワークフローをgitの履歴から戻し、リポジトリの「Settings」→「Pages」で「Source」を「GitHub Actions」にします。

```bash
git log --oneline --diff-filter=D -- .github/workflows/deploy.yml   # 削除したコミットを探す
git checkout <削除したコミット>^ -- .github/workflows/deploy.yml
```

---

最終更新：2026-12-04
