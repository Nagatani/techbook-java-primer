# <b>付録L</b> <span>コレクションの内部実装</span> <small>HashMap・ArrayList・TreeMapのデータ構造</small>

## 付録Lについて

第9章で使った`HashMap`・`ArrayList`・`TreeMap`などが、内部でどのようなデータ構造を持ち、要素を足したときにどう形を変えるかを、JDKの内部を実際に観察しながら学ぶ付録です。
解説に載せた出力は、観察用のプログラムをJDK 25で実際に動かして得たものです。

### 内容

1. HashMapの表とリサイズ
2. 衝突したバケットの赤黒木化
3. ArrayListの伸び方
4. LinkedHashMapとTreeMap（赤黒木）
5. 変更できないコレクションとfail-fast
6. JOLで測るメモリ量

### 関連する章

- 第9章「コレクションフレームワーク」

### オンライン資料

本付録の解説と、観察用のプログラム（`verify/`）・実装例（`src/`）は、GitHubリポジトリで公開しています。<br>
`https://github.com/Nagatani/techbook-java-primer/tree/main/appendix/collection-internals/`
