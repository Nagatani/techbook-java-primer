public class PairExample {
    public static void main(String[] args) {
        // TにString、UにIntegerを当てはめる
        Pair<String, Integer> score =
                new Pair<String, Integer>("Alice", 85);
        String name = score.getFirst();
        int point = score.getSecond();
        IO.println(name + ": " + point + "点");
    }
}
