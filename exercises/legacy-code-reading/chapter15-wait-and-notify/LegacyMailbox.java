/**
 * 古いコードを読む練習の教材（第15章のあと）
 *
 * Java 5（java.util.concurrent）より前によく書かれた、Threadを直接作り、
 * synchronized・wait・notifyAllでスレッドの間で値を受け渡すコード。
 * 誤りを含んだまま残しているので、自分のコードに写さないこと。
 */
public class LegacyMailbox {
    public static void main(String[] args) throws InterruptedException {
        final Mailbox box = new Mailbox();
        final int[] sum = {0};

        Thread producer = new Thread(new Runnable() {
            public void run() {
                try {
                    for (int i = 1; i <= 5; i++) {
                        box.put(i);
                    }
                } catch (InterruptedException e) {
                }
            }
        });
        Thread consumer = new Thread(new Runnable() {
            public void run() {
                try {
                    for (int i = 0; i < 5; i++) {
                        sum[0] += box.take();
                    }
                } catch (InterruptedException e) {
                }
            }
        });

        producer.start();
        consumer.start();
        producer.join();
        consumer.join();
        IO.println("受け取った値の合計: " + sum[0]);
    }

    // 値を1つだけ入れておける箱
    static class Mailbox {
        private Integer item;

        synchronized void put(int value) throws InterruptedException {
            while (item != null) {
                wait();
            }
            item = value;
            notifyAll();
        }

        synchronized int take() throws InterruptedException {
            while (item == null) {
                wait();
            }
            int value = item;
            item = null;
            notifyAll();
            return value;
        }
    }
}
