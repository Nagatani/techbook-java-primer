# 第16章 ネットワークプログラミング - 演習課題

## 概要
本章ではJavaでのネットワークプログラミングについて学習しました。ソケット通信、HTTP通信、サーバー・クライアントモデルの実装を通じて、ネットワーク経由でのデータ通信の基礎を身につけましょう。

## 課題構成

### 基礎課題（basic/）
- **課題1**: TCPクライアント・サーバー通信の実装（解答例は`solutions/`の`SimpleServer.java`・`SimpleClient.java`）
- **課題2**: HttpClientを使用したHTTP通信（解答例は`solutions/`の`HttpClientExample.java`）
- **課題3**: UDPソケット通信の基礎（解答例は`solutions/`の`UdpServer.java`・`UdpClient.java`）
- **課題4**: マルチスレッドサーバーの実装（解答例は`solutions/`の`EchoServer.java`・`EchoClient.java`）

### 発展課題（advanced/）
- **課題1**: チャットアプリケーションの実装（解答例は`solutions/`の`ChatServer.java`・`ChatClient.java`）
- **課題2**: ファイル転送プロトコルの実装（解答例は`advanced/task2-file-transfer/`）
- **課題3**: RESTful APIクライアントの作成（解答例は`advanced/task3-rest-client/`）

### チャレンジ課題（challenge/）
- **課題1**: HTTPサーバーの実装（簡易Webサーバー）
- このフォルダーのJavaファイルは解答例です

## 実行方法
各課題のディレクトリに移動し、README.mdの指示に従ってください。
ネットワークプログラムを実行する際は、ファイアウォールの設定に注意してください。

## 評価基準
- コードの正確性
- 適切な例外処理（ネットワーク例外の処理）
- リソースの適切な管理（ソケットのクローズ処理）
- 並行処理の適切な実装
- プロトコルの理解と実装の正確性

## 追加の教材：古いコードを読む

本書の書き方が広まる前に書かれた、`HttpURLConnection`を使うコードを読み、問いに答えて、本書の書き方に書き換える教材です。
本には載せていない、GitHubだけの教材です。
この章の基礎課題を済ませてから取り組んでください（[古いコードを読む：HTTP通信](../legacy-code-reading/chapter16-http/)）。

## この課題での生成AIの使い方

- 基礎課題はコードを生成させずに手で書き、発展課題は書いたあとのレビューにだけ使い、チャレンジ課題は生成してもよいがやりとりと採否の理由を残す（[演習全体のREADME](../README.md#生成aiの使い方)）
- 生成されたコードを読むときは、古い`HttpURLConnection`を使っていないか、ソケットを閉じているか、タイムアウトを決めているかを確かめる
