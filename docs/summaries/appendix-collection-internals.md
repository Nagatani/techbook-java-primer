---
source: manuscripts/appendix-collection-internals.md
summarized: 2026-12-02
sections:
  - key: "付録Lについて"
    hash: e8ed672b
---

# 付録L コレクションの内部実装 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/collection-internals/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Lについて（L3–24）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: HashMapの表とリサイズ、衝突したバケットの赤黒木化、ArrayListの伸び方、LinkedHashMapとTreeMap（赤黒木）、変更できないコレクションとfail-fast、JOLで測るメモリ量
    + 関連する章: 第9章
    + オンライン資料: `appendix/collection-internals/`のURL
