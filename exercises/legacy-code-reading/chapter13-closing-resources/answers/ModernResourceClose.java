import java.io.IOException;

/** LegacyResourceCloseをtry-with-resourcesで書き換えた例（追加課題の解答例） */
public class ModernResourceClose {
    public static void main(String[] args) {
        try {
            copy();
        } catch (IOException e) {
            IO.println("呼び出し側に届いた例外: " + e.getMessage());
            for (Throwable suppressed : e.getSuppressed()) {
                IO.println("  抑制された例外: " + suppressed.getMessage());
            }
        }
    }

    static void copy() throws IOException {
        // 開いた順と逆の順（出力→入力）に、必ず両方が閉じられる
        try (Channel in = new Channel("入力");
             Channel out = new Channel("出力")) {
            String data = in.read();
            out.write(data);
        }
    }

    // AutoCloseableを実装すると、try-with-resourcesで使える
    static class Channel implements AutoCloseable {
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

        @Override
        public void close() throws IOException {
            IO.println(name + "を閉じます");
            throw new IOException(name + "を閉じるのに失敗しました");
        }
    }
}
