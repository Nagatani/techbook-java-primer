import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

/** LegacyMailboxをExecutorServiceとBlockingQueueで書き換えた例（追加課題の解答例） */
public class ModernMailbox {
    public static void main(String[] args) throws InterruptedException, ExecutionException {
        // 待ち合わせ（満杯なら待つ、空なら待つ）はBlockingQueueが引き受ける
        BlockingQueue<Integer> box = new ArrayBlockingQueue<>(1);

        // try-with-resourcesを抜けるとき、ExecutorServiceはタスクの終わりを待って閉じる
        try (ExecutorService executor = Executors.newFixedThreadPool(2)) {
            executor.submit(() -> {
                for (int i = 1; i <= 5; i++) {
                    box.put(i);
                }
                return null;
            });
            // 結果はFutureで受け取るので、配列に書き込む工夫は要らない
            Future<Integer> sum = executor.submit(() -> {
                int total = 0;
                for (int i = 0; i < 5; i++) {
                    total += box.take();
                }
                return total;
            });
            IO.println("受け取った値の合計: " + sum.get());
        }
    }
}
