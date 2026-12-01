# <b>付録H</b> <span>不変性の設計パターン</span> <small>Stringの内部・変更できないコレクション・構造共有</small>

## 付録Hについて

第6章で学んだ不変オブジェクト・`final`・防御的コピーを、JDKの内部で実際にどう扱われているかを観察しながら掘り下げる付録です。
`String`の内部の表現、`final`フィールドの意味、変更できないコレクションのビューとコピー、オブジェクトの共有（`Integer`のキャッシュ）、Copy-on-Write、永続的データ構造（構造共有）を扱います。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. Stringの内部とfinalフィールドの意味
2. 変更できないコレクション（ビューとコピー）
3. Integerのキャッシュ
4. Copy-on-Write
5. 永続的データ構造（構造共有）

### 関連する章

- 第6章「不変性とfinalキーワード」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/immutability-patterns/`
