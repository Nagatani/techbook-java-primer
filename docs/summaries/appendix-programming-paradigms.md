---
source: manuscripts/appendix-programming-paradigms.md
summarized: 2026-12-02
sections:
  - key: "付録Dについて"
    hash: c73ca88f
---

# 付録D プログラミングパラダイム 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/programming-paradigms/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Dについて（L3–24）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: パラダイムの歴史（ソフトウェア危機・構造化・オブジェクト指向・関数型）と関数型の数学的基礎（ラムダ計算、圏論、ファンクター、モナド）、ラムダ式のコンパイル結果、OptionalとStreamで法則が成り立つ場合と崩れる場合、設計パターン（イベントのハンドラー、ミドルウェア、テンプレートメソッド、イベントソーシング、ファクトリ、ビルダー）を関数で書く例
    + 関連する章: 第3章・第11章
    + オンライン資料: `appendix/programming-paradigms/`のURL
