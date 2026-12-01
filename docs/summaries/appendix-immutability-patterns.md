---
source: manuscripts/appendix-immutability-patterns.md
summarized: 2026-12-02
sections:
  - key: "付録Hについて"
    hash: 382e4c7b
---

# 付録H 不変性の設計パターン 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/immutability-patterns/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Hについて（L3–24）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: Stringの内部とfinalフィールドの意味、変更できないコレクション（ビューとコピー）、Integerのキャッシュ、Copy-on-Write、永続的データ構造（構造共有）
    + 関連する章: 第6章
    + オンライン資料: `appendix/immutability-patterns/`のURL
