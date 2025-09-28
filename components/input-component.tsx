import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const Input = ({
  title,
  placeholder,
  value,
  onChangeText
} : {
  title:string,
  placeholder : string,
  value : string,
  onChangeText:(value : string) => void
}) => {
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#b2bec3"
      />
    </View>
  )
}
export default Input;

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    padding:20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ced6e0',   
    borderRadius: 10,         
    paddingHorizontal: 15,  
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#2d3436',         
    shadowColor: '#000',      
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,             
  },
  title: {
  fontWeight: "600",  
  fontSize: 24,      
  color: "#212529",
  marginBottom: 10,
},
});
