---
source: manuscripts/appendix-environment-setup.md
summarized: 2026-11-16
sections:
  - key: "付録Aについて"
    hash: c7577e3c
---

# 付録A 開発環境の構築 要約

行番号の正確な対応は `docs/book-index/appendix-environment-setup.md` を参照する。

## 概要

- 第1章の環境構築を、OSごとの違いとトラブルへの対処まで詳しくした資料。本体はGitHubの`appendix/environment-setup/`

## 節ごとの要約

- 付録Aについて（L3–36）
    + 内容6項目（SDKMANとJDK 25、IDE、コマンドライン、OS別、トラブルシューティング、Docker）、IntelliJ IDEAの製品統合（2025.3）、関連する章（第1・2章）、資料の場所と、識別子や版が変わる旨

## 2026-11-16の再編

- 付録V（統合プロジェクト）と付録P（データベース）を本文の第24〜26章へ移し、残りの付録をA・B・C・D（java.time）・E（ビルド）・F（エラー）に振り直した。GitHubのディレクトリ名も`d-java-time-api`・`e-build-and-deploy`・`f-common-errors`に改めた
- すべての付録のページを同じ形（付録Xについて／内容／関連する章／オンライン資料）にそろえた。中身の少ない「学習のポイント」「実践への応用」と、各ページに繰り返していた「問題や質問がある場合」を削り、問い合わせ先は付録一覧に1か所だけ置いた
- 2026-12-02（付録への参照の点検）: 第22章が「付録Aの手順でMavenをインストール」と案内しているのに手順がなかったので、GitHubのREADMEにMavenのインストールを足し、紙面の内容と関連する章に第22章を加えた
