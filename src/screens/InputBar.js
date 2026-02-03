import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const InputBar = ({ label, value, placeholder, onChangeText, ...props }) => {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize:24,
    fontWeight:'bold'
  },
  input: {
    width:300,
    height:50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'grey',
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor:'lightyellow'
  },
});

export default InputBar;