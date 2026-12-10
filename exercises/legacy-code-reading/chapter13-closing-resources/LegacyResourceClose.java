import java.io.IOException;

/**
 * 古いコードを読む練習の教材（第13章のあと）
 *
 * Java 7（try-with-resources）より前によく書かれた、finallyで資源を閉じるコード。
 * 誤りを含んだまま残しているので、自分のコードに写さないこと。
 */
public class LegacyResourceClose {
    public static void main(String[] args) {
        try {
            copy();
        } catch (IOException e) {
            IO.println("呼び出し側に届いた例外: " + e.getMessage());
        }
    }

    static void copy() throws IOException {
        Channel in = null;
        Channel out = null;
        try {
            in = new Channel("入力");
            out = new Channel("出力");
            String data = in.read();
            out.write(data);
        } finally {
            if (in != null) {
                in.close();
            }
            if (out != null) {
                out.close();
            }
        }
    }

    // 読み込みにも、閉じるのにも失敗する資源（動きを確かめるための作り物）
    static class Channel {
        private final String name;

        Channel(String name) {
            this.name = name;
            IO.println(name + "を開きました");
        }

        String read() throws IOException {
            throw new IOException(name + "の読み込みに失敗しました");
        }

        void write(String data) {
            IO.println(name + "に書きました: " + data);
        }

        void close() throws IOException {
            IO.println(name + "を閉じます");
            throw new IOException(name + "を閉じるのに失敗しました");
        }
    }
}
