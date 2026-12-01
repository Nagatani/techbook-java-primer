# <b>付録Q</b> <span>NIO.2の高度な機能</span> <small>ファイルの監視・メモリマップ・非同期の入出力</small>

## 付録Qについて

第14章で学んだ`Path`と`Files`の裏側にあるしくみ（ファイルシステムとプロバイダー、属性のビュー）と、ファイルの監視・メモリマップドファイル・非同期のファイル入出力・ファイルのロックを、実際に観察しながら学ぶ付録です。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. PathとFileSystem（ZIP・jrt）
2. Filesの例外と属性のビュー
3. ATOMIC_MOVE
4. WatchServiceのOSによる違い
5. メモリマップドファイルとMemorySegment
6. AsynchronousFileChannel
7. FileLock

### 関連する章

- 第14章「ファイルI/O」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/nio2-advanced/`
