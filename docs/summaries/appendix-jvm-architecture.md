---
source: manuscripts/appendix-jvm-architecture.md
summarized: 2026-12-02
sections:
  - key: "付録Bについて"
    hash: 0f1bb9e2
---

# 付録B JVMアーキテクチャとバイトコード 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/jvm-architecture/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Bについて（L3–26）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: クラスファイルの構造、スタックマシンとしてのバイトコード、クラスローダーと初期化の時期、実行時データ領域とGC、エスケープ解析、CDSとAOTキャッシュ
    + 関連する章: 第1章・第2章
    + オンライン資料: `appendix/jvm-architecture/`のURL
