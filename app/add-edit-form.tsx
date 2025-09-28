import ButtonComponent from '@/components/button-component';
import Input from '@/components/input-component';
import api from '@/utils/api';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const Form = () => {
  // data for carry route
  const param = useLocalSearchParams();
  const [name, setName] = useState( param?.name || "");
  const [email, setEmail] = useState(param?.email ||"");

  const onPress = async () => {
    try {
      if(param.id){
           const response = await api.put(`/user/${param.id}`, {
            name ,
            email,
            
           });
      }else{
         const response = await api.post("/user", { 
          name, 
          email
         });
      }
      router.navigate('/');

    } catch (error : unknown) {
      alert("Error message!");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>CRUD</Text>
        <Text style={styles.subTitle}>{param.type} User</Text>

        <View style={styles.formGroup}>
          <Input
            title="name"
            placeholder="Enter your name..."
            value={name as string}
            onChangeText={(value: string) => setName(value)}
          />
        </View>
        <View style={styles.formGroup}>
          <Input
            title="email"
            placeholder="Enter your email..."
            value={email as string}
            onChangeText={(value: string) => setEmail(value)}
          />
        </View>

        <View style={styles.buttonWrapper}>
          <ButtonComponent title="Save" onPress={onPress} />
        </View>
      </View>
    </ScrollView>
  );
};

export default Form;

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    backgroundColor: "#F8F9FA",
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#212529",
    textAlign: "center",
  },
  subTitle: {
    fontSize: 18,
    marginBottom: 20,
    color: "#495057",
    textAlign: "center",
  },
  formGroup: {
    marginBottom: 20,
    backgroundColor : 'rgba(158, 242, 249, 1)',
    borderRadius:30
  },
  buttonWrapper: {
    marginTop: 10,
  },
});
