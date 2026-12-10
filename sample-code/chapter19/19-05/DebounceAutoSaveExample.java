import java.awt.BorderLayout;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JScrollPane;
import javax.swing.JTextArea;
import javax.swing.SwingUtilities;
import javax.swing.Timer;
import javax.swing.event.DocumentEvent;
import javax.swing.event.DocumentListener;

public class DebounceAutoSaveExample {
    // 入力が止まってから保存するまでの時間（ミリ秒）
    private static final int DELAY_MS = 1000;

    private final JFrame frame = new JFrame("自動保存（デバウンス）");
    private final JTextArea textArea = new JTextArea(10, 30);
    private final JLabel statusLabel = new JLabel("入力してください");
    private final Timer saveTimer = new Timer(DELAY_MS, e -> save());
    private int editCount = 0;
    private int saveCount = 0;

    public DebounceAutoSaveExample() {
        // 1回だけ動くタイマーにする（繰り返さない）
        saveTimer.setRepeats(false);

        textArea.getDocument()
                .addDocumentListener(new DocumentListener() {
            @Override
            public void insertUpdate(DocumentEvent e) {
                edited();
            }

            @Override
            public void removeUpdate(DocumentEvent e) {
                edited();
            }

            @Override
            public void changedUpdate(DocumentEvent e) {
            }
        });

        frame.add(new JScrollPane(textArea), BorderLayout.CENTER);
        frame.add(statusLabel, BorderLayout.SOUTH);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.pack();
        frame.setLocationRelativeTo(null);
    }

    private void edited() {
        editCount++;
        statusLabel.setText("入力中（変更 %d回）".formatted(editCount));
        // 待っている途中なら、待ち時間を最初からやり直す
        saveTimer.restart();
    }

    private void save() {
        saveCount++;
        statusLabel.setText("保存しました（%d文字。変更 %d回で保存 %d回）"
                .formatted(textArea.getText().length(),
                        editCount, saveCount));
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(
                () -> new DebounceAutoSaveExample().frame.setVisible(true));
    }
}
