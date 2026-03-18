/*
* File: Input.js
* Author: Bartha Levente Gábor
* Copyright: 2026, Bartha Levente Gábor
* Group: Szoft II-N
* Date: 2026-03-18
* Github: https://github.com/barthaleventegabor/
* Licenc: MIT
*/

import { StyleSheet, Text, TextInput, View } from "react-native"

function Input({label, value, onChangeText}) {
    return(
        <View style={styles.container}>
            <Text style={styles.text}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        
    },
    input: {
        backgroundColor: 'white',
        borderColor: '#999DA0',
        borderWidth: 3,
        fontSize:24,
        margin: 15,
        borderRadius: 5,
    },
    text: {
        fontSize: 24,
        textAlign: 'center',
    },
})

export default Input
