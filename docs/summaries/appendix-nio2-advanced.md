---
source: manuscripts/appendix-nio2-advanced.md
summarized: 2026-12-02
sections:
  - key: "付録Qについて"
    hash: c9447d0e
---

# 付録Q NIO.2の高度な機能 要約

## 概要

- 2026-12-02に、旧付録B（技術的な詳細解説、Deep Dive）の1節を独立した付録にした。紙面は付録のページの形（付録について・内容・関連する章・オンライン資料）の1ページ
- 本体はGitHubの`appendix/nio2-advanced/`（README.mdの解説、`claims.yml`の主張の台帳、`verify/`の観察用のプログラム）。`check:deep-dive`の対象

## 節ごとの要約

- 付録Qについて（L3–25）
    + 冒頭はGitHubのREADMEの導入の文を写したもので、関連する章で学んだ内容をJDK 25で観察しながら掘り下げると位置づける
    + 内容: PathとFileSystem（ZIP・jrt）、Filesの例外と属性のビュー、ATOMIC_MOVE、WatchServiceのOSによる違い、メモリマップドファイルとMemorySegment、AsynchronousFileChannel、FileLock
    + 関連する章: 第14章
    + オンライン資料: `appendix/nio2-advanced/`のURL
