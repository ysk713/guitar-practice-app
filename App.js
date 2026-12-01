import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import guitarHtml from './src/guitarHtml';

// 練習画面は web/guitar-practice.html（Web版と同じ）を WebView で表示する。
// baseUrl を https にしておくと、ページが安全なコンテキストになりマイク（getUserMedia）が使える。
export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="light" />
        <WebView
          style={styles.web}
          originWhitelist={['*']}
          source={{ html: guitarHtml, baseUrl: 'https://localhost/' }}
          javaScriptEnabled
          domStorageEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          mediaCapturePermissionGrantType="grant"
          contentInsetAdjustmentBehavior="never"
          automaticallyAdjustContentInsets={false}
          bounces={false}
          setSupportMultipleWindows={false}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#3a2219' },
  web: { flex: 1, backgroundColor: '#3a2219' },
});
