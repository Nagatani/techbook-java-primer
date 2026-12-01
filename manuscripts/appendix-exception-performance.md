# <b>付録O</b> <span>例外処理のパフォーマンス</span> <small>例外のコストとJVMの最適化</small>

## 付録Oについて

第13章で学んだ例外処理が、バイトコードとJVMでどう表され、どこに時間がかかるのかを、実際に観察しながら学ぶ付録です。
あわせて、スタックトレースを作らない例外、JVMが例外に対して行う最適化、例外を調べる道具（詳しい`NullPointerException`のメッセージ、`StackWalker`、JFR）、例外の代わりに結果を値で返す書き方を扱います。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. 例外表とfinally・try-with-resourcesのバイトコード
2. スタックトレースの記録と抜けるフレームのコスト
3. スタックトレースを作らない例外
4. OmitStackTraceInFastThrow
5. 詳しいNullPointerExceptionのメッセージ
6. StackWalker
7. 例外の代わりに値で返す設計

### 関連する章

- 第13章「例外処理」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/exception-performance/`
