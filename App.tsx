/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Alert, Pressable, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.pressable}
        accessibilityLabel='Demo pressable with no hitSlop'
        role='button'
        onPress={() => Alert.alert('Pressed!', 'No hitSlop pressable was pressed')}
      />

        <Pressable
        style={[styles.pressable, styles.pressableRed]}
        accessibilityLabel='Demo pressable with 100 units of hitSlop'
        role='button'
        hitSlop={100}
        onPress={() => Alert.alert('Pressed!', '100 units of hitSlop pressable was pressed')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pressable: {
    width: 24,
    height: 24,
    backgroundColor: 'blue',
    position: 'absolute',
    top: 100,
    left: 20,
  },
  pressableRed: {
    backgroundColor: 'red',
    top: 500,
  },
});

export default App;
