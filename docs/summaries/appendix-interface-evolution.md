---
source: manuscripts/appendix-interface-evolution.md
summarized: 2026-12-02
sections:
  - key: "付録Iについて"
    hash: 073ff04a
---

# 付録I インターフェイスの進化 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/interface-evolution/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Iについて（L3–23）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: default・static・privateメソッドのバイトコードと呼び出し命令、メソッドの優先の規則とダイヤモンド問題、関数型インターフェイスの条件、メソッドを足すときの互換性
    + 関連する章: 第7章
    + オンライン資料: `appendix/interface-evolution/`のURL
