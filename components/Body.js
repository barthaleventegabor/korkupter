/*
* File: Body.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Group: Szoft II-N
* Date: 2026-03-18
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { StyleSheet, Text, View, Image } from 'react-native'
import Input from './Input'
import React from 'react'
import CustomButton from './CustomButton'
import { calcVolume } from '../calculations/cylinder'
import { useState } from "react"

export default function Body() {
  const [radius, setRadius] = useState()
  const [height, setHeight] = useState()
  const [volume, setVolume] = useState()

  function startCalculation(){
    const volume = calcVolume(radius, height)
    setVolume(volume.toFixed(2))
  }

  return (
    <View style={styles.container}>
      <Input 
        label="Sugár"
        value={radius}
        onChangeText={radius => setRadius(radius)}
      />
      <Input 
        label="Magasság"
        value={height}
        onChangeText={height => setHeight(height)}
      />
      <CustomButton 
        title="Számítás"
        onPress={() => startCalculation()}
      />
      <Input 
        label="Térfogat"
        value={volume}
        editable={false}
      />

      <Image
        style={{width: 300, height: 200, alignSelf: 'center'}}
        source={require('../assets/kor_alapu_henger.png')}
      />



    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f5f5f5',
  },

})