/*
* File: App.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Group: Szoft II-N
* Date: 2026-03-18
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <Header />
      <Body />
      <Footer />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
