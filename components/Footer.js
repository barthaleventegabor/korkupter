/*
* File: Footer.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Group: Szoft II-N
* Date: 2026-03-18
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Bartha Levente Gábor, II-N, 2026-03-18
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#cfb291',
    width: '100%',
  },
  text: {
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
  }
})