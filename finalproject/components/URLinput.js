import React from 'react';
import { View, Text, Button, StyleSheet,TextInput} from "react-native";

export default function URLinput({label,value,onChangeText}){

  return(
    <View style={styles.row}>
      <Text style={styles.label}> URL: </Text>
      <TextInput
      style={styles.input}
      placeholder= {label}
      value={value}
      onChangeText={onChangeText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "80%",
    height: 45,
    borderColor: "purple",
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 18,
  },
  row: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",   
  width: "100%",
  marginTop: 100,
  paddingHorizontal: 20,
},

label: {
  fontSize: 20,
  marginRight: 10, 
  marginBottom: 20,
},
});