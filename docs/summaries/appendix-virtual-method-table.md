---
source: manuscripts/appendix-virtual-method-table.md
summarized: 2026-12-02
sections:
  - key: "付録Gについて"
    hash: 90879912
---

# 付録G 仮想メソッドテーブル 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/virtual-method-table/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Gについて（L3–22）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: メソッド呼び出しのバイトコード、仮想メソッドテーブル（vtable）と動的ディスパッチ、呼び出し箇所の型とインライン化、クラス階層解析と脱最適化
    + 関連する章: 第5章
    + オンライン資料: `appendix/virtual-method-table/`のURL
