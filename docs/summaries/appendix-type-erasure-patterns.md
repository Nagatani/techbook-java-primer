---
source: manuscripts/appendix-type-erasure-patterns.md
summarized: 2026-12-02
sections:
  - key: "付録Mについて"
    hash: d2c8452d
---

# 付録M 型消去とジェネリクス 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/type-erasure-patterns/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Mについて（L3–25）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: 型消去の規則とキャストの挿入、Signature属性とリフレクション、ブリッジメソッド、消去による制限、ヒープ汚染と@SafeVarargs、型トークンとワイルドカード
    + 関連する章: 第10章
    + オンライン資料: `appendix/type-erasure-patterns/`のURL
