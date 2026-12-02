import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;

/**
 * 古いコードを読む練習の教材（第14章のあと）
 *
 * Java 7（java.nio.file）より前によく書かれた、FileとFileReaderでファイルを扱うコード。
 * 誤りを含んだまま残しているので、自分のコードに写さないこと。
 */
public class LegacyFileRead {
    public static void main(String[] args) throws IOException {
        File file = File.createTempFile("scores", ".csv");
        FileWriter writer = new FileWriter(file);
        try {
            writer.write("佐藤,80\n鈴木,65\n高橋,90\n");
        } finally {
            writer.close();
        }

        int total = 0;
        int count = 0;
        BufferedReader reader = null;
        try {
            reader = new BufferedReader(new FileReader(file));
            String line;
            while ((line = reader.readLine()) != null) {
                String[] cols = line.split(",");
                total += Integer.parseInt(cols[1]);
                count++;
            }
        } finally {
            if (reader != null) {
                reader.close();
            }
        }
        IO.println(count + "人の合計: " + total);

        file.delete();
        File missing = new File(file.getParent(), "no-such-file.csv");
        IO.println("ないファイルを消せたか: " + missing.delete());
    }
}
