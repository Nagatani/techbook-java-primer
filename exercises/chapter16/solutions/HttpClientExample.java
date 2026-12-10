package chapter16.solutions;

import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;

/**
 * HttpClientでGETリクエストを送る（基礎課題2の解答例）
 *
 * 引数にURLを渡すと、そのURLから取得する。引数を省くと、手元で小さなHTTPサーバーを立て、
 * 200を返すページと404を返すページに順にアクセスする（ネットワークにつながっていなくても試せる）。
 */
public class HttpClientExample {
    private static final Duration TIMEOUT = Duration.ofSeconds(5);

    // HttpClientは使い回せるので、1つだけ作る。接続のタイムアウトはここで決める
    private static final HttpClient CLIENT = HttpClient.newBuilder()
            .connectTimeout(TIMEOUT)
            .build();

    public static void main(String[] args) throws IOException, InterruptedException {
        if (args.length > 0) {
            fetch(args[0]);
            return;
        }
        HttpServer server = startLocalServer();
        try {
            int port = server.getAddress().getPort();
            fetch("http://localhost:" + port + "/hello");
            IO.println();
            fetch("http://localhost:" + port + "/missing");
        } finally {
            server.stop(0);
        }
    }

    static void fetch(String address) throws InterruptedException {
        IO.println("GET " + address.replaceFirst(":\\d+/", ":(ポート)/"));
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(address))
                // 応答を待つ時間の上限（指定しないと、いつまでも待つ）
                .timeout(TIMEOUT)
                .GET()
                .build();
        try {
            HttpResponse<String> response = CLIENT.send(request,
                    HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
            // HttpClientは404や500でも例外をスローしないので、自分で確かめる
            int status = response.statusCode();
            IO.println("ステータス: " + status);
            if (status != 200) {
                IO.println("200ではないので、本文は表示しません");
                return;
            }
            response.body().lines().forEach(line -> IO.println("本文: " + line));
        } catch (IOException e) {
            // つながらない、タイムアウトした（HttpTimeoutException）、などの失敗
            System.err.println("取得できませんでした: " + e);
        }
    }

    // /helloだけに200で答え、ほかのパスには404を返すサーバー。ポート0を渡すと、空いているポートが選ばれる
    private static HttpServer startLocalServer() throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress("localhost", 0), 0);
        server.createContext("/", exchange -> {
            boolean found = exchange.getRequestURI().getPath().equals("/hello");
            byte[] body = (found ? "こんにちは、HTTP！\n2行目の本文です\n" : "見つかりません\n")
                    .getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "text/plain; charset=UTF-8");
            exchange.sendResponseHeaders(found ? 200 : 404, body.length);
            try (OutputStream out = exchange.getResponseBody()) {
                out.write(body);
            }
        });
        server.start();
        return server;
    }
}
