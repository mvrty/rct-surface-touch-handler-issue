/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, useNavigation } from '@react-navigation/native';

export type MainStackParamList = {
  Home: undefined;
  SomeModal: undefined;
};

const MainStack = createNativeStackNavigator<MainStackParamList>();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <MainStack.Navigator
          screenOptions={{
            animation: 'none',
            headerShown: false,
            gestureEnabled: false,
            presentation: 'modal',
          }}
        >
          <MainStack.Screen name="Home" component={HomeScreen} />
          <MainStack.Screen
            name="SomeModal"
            component={SomeModal}
            options={{
              animation: 'default',
              presentation: 'formSheet',
              gestureEnabled: true,
              gestureDirection: 'vertical',
            }}
            // getId={({ params }) => params.checkoutId}
          />
        </MainStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

function HomeScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.navigate('SomeModal' as never)}>
        <Text>Open Modal</Text>
      </Pressable>
    </View>
  );
}

function SomeModal() {
  const navigation = useNavigation();
  return (
    <View style={styles.modalContainer}>
      <Pressable onPress={() => navigation.goBack()}>
        <Text>Close Modal</Text>
      </Pressable>
      <ScrollView
        style={styles.modalScrollView}
        contentContainerStyle={styles.modalScrollViewContainer}
      >
        <View style={styles.modalScrollViewContent} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
  modalContainer: {
    flex: 1,
  },
  modalScrollView: {
    minHeight: 500,
  },
  modalScrollViewContainer: {
    backgroundColor: 'blue',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 100,
  },
  modalScrollViewContent: {
    width: '100%',
    height: 2000,
    backgroundColor: 'red',
  },
});

export default App;
