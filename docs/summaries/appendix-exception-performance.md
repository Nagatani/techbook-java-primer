---
source: manuscripts/appendix-exception-performance.md
summarized: 2026-12-02
sections:
  - key: "付録Oについて"
    hash: a15d5988
---

# 付録O 例外処理のパフォーマンス 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/exception-performance/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Oについて（L3–26）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: 例外表とfinally・try-with-resourcesのバイトコード、スタックトレースの記録と抜けるフレームのコスト、スタックトレースを作らない例外、OmitStackTraceInFastThrow、詳しいNullPointerExceptionのメッセージ、StackWalker、例外の代わりに値で返す設計
    + 関連する章: 第13章
    + オンライン資料: `appendix/exception-performance/`のURL
