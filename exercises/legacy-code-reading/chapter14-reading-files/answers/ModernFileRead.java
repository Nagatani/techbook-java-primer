import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.List;

/** LegacyFileReadをjava.nio.fileのFilesとPathで書き換えた例（追加課題の解答例） */
public class ModernFileRead {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("scores", ".csv");
        // 文字コードを明示する（どの版のJava、どのOSでも同じ結果になる）
        Files.writeString(file, "佐藤,80\n鈴木,65\n高橋,90\n", StandardCharsets.UTF_8);

        int total = 0;
        List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
        for (String line : lines) {
            String[] cols = line.split(",");
            total += Integer.parseInt(cols[1]);
        }
        IO.println(lines.size() + "人の合計: " + total);

        Files.delete(file);
        Path missing = file.resolveSibling("no-such-file.csv");
        try {
            Files.delete(missing);
        } catch (NoSuchFileException e) {
            // 失敗したことと、その理由が例外でわかる
            IO.println("ないファイルは消せません: " + e.getClass().getSimpleName());
        }
    }
}
