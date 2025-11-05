import LottieView from 'lottie-react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <LottieView
          source={require('./src/assets/loading.json')}
          style={{ flex: 1 }}
          autoPlay
          loop
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
