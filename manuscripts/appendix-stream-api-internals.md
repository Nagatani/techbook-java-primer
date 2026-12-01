# <b>付録N</b> <span>Stream APIの内部実装</span> <small>パイプラインと並列ストリームの分割</small>

## 付録Nについて

第12章で学んだStream APIが、内部でどのように要素を流し、並列ストリームでどう仕事を分けているかを、実際に観察しながら学ぶ付録です。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. パイプラインの構造と遅延評価
2. Spliteratorの特性と分割
3. 並列ストリームと共通プール
4. 並列で結果を変えないための約束
5. Stream Gatherers

### 関連する章

- 第12章「Stream APIと高度なコレクション操作」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/stream-api-internals/`
