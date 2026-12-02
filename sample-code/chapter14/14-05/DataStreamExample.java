import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class DataStreamExample {
    public static void main(String[] args) throws IOException {
        String filename = "data.bin";

        // 書き込み：値を文字列にせず、バイト列のまま保存する
        try (DataOutputStream out = new DataOutputStream(
                new BufferedOutputStream(
                        new FileOutputStream(filename)))) {
            out.writeInt(12345);
            out.writeLong(9876543210L);
            out.writeDouble(3.14159);
            out.writeBoolean(true);
            out.writeUTF("こんにちは、世界！");
        }
        long size = Files.size(Path.of(filename));
        IO.println("ファイルの大きさ: " + size + "バイト");

        // 読み込み：書いたときと同じ順序・同じ型で読む
        try (DataInputStream in = new DataInputStream(
                new BufferedInputStream(
                        new FileInputStream(filename)))) {
            int i = in.readInt();
            long l = in.readLong();
            double d = in.readDouble();
            boolean b = in.readBoolean();
            String s = in.readUTF();
            IO.println("読み込んだ値: %d, %d, %.5f, %b, %s"
                    .formatted(i, l, d, b, s));
        }

        // 型を取り違えて読むと、例外にならずに別の値になる
        try (DataInputStream in = new DataInputStream(
                new FileInputStream(filename))) {
            IO.println("先頭をlongとして読んだ値: " + in.readLong());
        }
    }
}
